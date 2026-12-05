import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {openDB} from '../src/db.mjs';
import {createApp} from '../src/server.mjs';

test('catalogue migration is idempotent and preserves existing activity',()=>{
 const dir=mkdtempSync(join(tmpdir(),'cq-migration-')),file=join(dir,'old.sqlite');
 try{
  let db=openDB(file,true);
  db.prepare('INSERT INTO saved(user_id,kind,key,payload) VALUES(?,?,?,?)').run(1,'wishlist','1','{"car_id":1}');
  const quote=db.prepare('SELECT * FROM quotes WHERE id=1').get();
  db.exec("DELETE FROM migrations; ALTER TABLE cars DROP COLUMN quote_enabled; CREATE TABLE reviews(id INTEGER PRIMARY KEY); INSERT INTO reviews VALUES(1)");
  db.close();db=openDB(file,true);
  assert.equal(db.prepare('SELECT count(*) n FROM cars').get().n,26);
  assert.equal(db.prepare('SELECT count(*) n FROM saved').get().n,1);
  assert.deepEqual(db.prepare('SELECT * FROM quotes WHERE id=1').get(),quote);
  assert.equal(db.prepare("SELECT count(*) n FROM sqlite_master WHERE name='reviews'").get().n,0);
  const count=db.prepare('SELECT count(*) n FROM inventory').get().n;db.close();db=openDB(file,true);
  assert.equal(db.prepare('SELECT count(*) n FROM inventory').get().n,count);db.close();
 }finally{rmSync(dir,{recursive:true,force:true});}
});

test('configured Google OAuth produces a protected authorization redirect and rejects invalid state',async t=>{
 const keys=['GOOGLE_CLIENT_ID','GOOGLE_CLIENT_SECRET','APP_URL'],before=Object.fromEntries(keys.map(k=>[k,process.env[k]]));
 Object.assign(process.env,{GOOGLE_CLIENT_ID:'local-test-client.apps.googleusercontent.com',GOOGLE_CLIENT_SECRET:'not-a-real-secret',APP_URL:'http://localhost:3000'});
 const server=createApp({dbPath:':memory:',demo:true});await new Promise(r=>server.listen(0,'127.0.0.1',r));
 t.after(async()=>{await new Promise(r=>server.close(r));for(const k of keys){if(before[k]===undefined)delete process.env[k];else process.env[k]=before[k];}});
 const base='http://127.0.0.1:'+server.address().port;
 const res=await fetch(base+'/api/auth/google',{redirect:'manual'});assert.equal(res.status,302);
 const dest=new URL(res.headers.get('location'));assert.equal(dest.origin,'https://accounts.google.com');assert.equal(dest.searchParams.get('redirect_uri'),'http://localhost:3000/api/auth/google/callback');assert.equal(dest.searchParams.get('code_challenge_method'),'S256');assert.ok(dest.searchParams.get('state'));assert.match(res.headers.get('set-cookie'),/cq_oauth=.*HttpOnly; SameSite=Lax/);
 const invalid=await fetch(base+'/api/auth/google/callback?state=invalid&code=invalid',{redirect:'manual'});assert.equal(invalid.status,302);assert.equal(invalid.headers.get('location'),'/#login?oauth=denied');
});

test('Google callback creates and reuses a verified customer account using simulated provider responses',async t=>{
 const keys=['GOOGLE_CLIENT_ID','GOOGLE_CLIENT_SECRET','APP_URL'],before=Object.fromEntries(keys.map(k=>[k,process.env[k]]));
 Object.assign(process.env,{GOOGLE_CLIENT_ID:'local-test-client.apps.googleusercontent.com',GOOGLE_CLIENT_SECRET:'not-a-real-secret',APP_URL:'http://localhost:3000'});
 const nativeFetch=globalThis.fetch;
 let profile={sub:'google-test-subject',email:'oauth-customer@example.test',email_verified:true,name:'Test Customer'};
 globalThis.fetch=async(input,opts)=>{const url=String(input);if(url==='https://oauth2.googleapis.com/token'){assert.equal(opts.body.get('grant_type'),'authorization_code');assert.ok(opts.body.get('code_verifier'));return Response.json({access_token:'mock-access-token'});}if(url==='https://openidconnect.googleapis.com/v1/userinfo'){assert.equal(opts.headers.Authorization,'Bearer mock-access-token');return Response.json(profile);}return nativeFetch(input,opts);};
 const server=createApp({dbPath:':memory:',demo:true});await new Promise(r=>server.listen(0,'127.0.0.1',r));t.after(async()=>{globalThis.fetch=nativeFetch;await new Promise(r=>server.close(r));for(const k of keys){if(before[k]===undefined)delete process.env[k];else process.env[k]=before[k];}});
 const base='http://127.0.0.1:'+server.address().port;
 async function signIn(){const start=await nativeFetch(base+'/api/auth/google',{redirect:'manual'});assert.equal(start.status,302);const state=new URL(start.headers.get('location')).searchParams.get('state');const cookie=start.headers.get('set-cookie').split(';')[0];return nativeFetch(base+'/api/auth/google/callback?code=mock-code&state='+state,{redirect:'manual',headers:{Cookie:cookie}});}
 let callback=await signIn();assert.equal(callback.headers.get('location'),'/#auth-return');let cookie=callback.headers.get('set-cookie').split(';')[0];const user=await (await nativeFetch(base+'/api/me',{headers:{Cookie:cookie}})).json();assert.equal(user.role,'customer');assert.equal(user.email,profile.email);
 const saved=await nativeFetch(base+'/api/saved',{method:'POST',headers:{Cookie:cookie,'Content-Type':'application/json'},body:JSON.stringify({kind:'wishlist',key:'1',payload:{car_id:1}})});assert.equal(saved.status,200);
 callback=await signIn();cookie=callback.headers.get('set-cookie').split(';')[0];assert.equal((await (await nativeFetch(base+'/api/me',{headers:{Cookie:cookie}})).json()).id,user.id);assert.equal((await (await nativeFetch(base+'/api/saved',{headers:{Cookie:cookie}})).json()).length,1);
 profile={...profile,sub:'other-sub',email:'buyer@carquote.demo'};callback=await signIn();assert.equal(callback.headers.get('location'),'/#login?oauth=account_exists');
 profile={...profile,sub:'unverified-sub',email:'unverified@example.test',email_verified:false};callback=await signIn();assert.equal(callback.headers.get('location'),'/#login?oauth=denied');
});

test('booking preference migration preserves an existing reservation and retires OTP challenges',()=>{
 const dir=mkdtempSync(join(tmpdir(),'cq-booking-migration-')),file=join(dir,'old.sqlite');
 try{let db=openDB(file,true);const slot=db.prepare('SELECT id FROM slots LIMIT 1').get().id;db.prepare('INSERT INTO bookings(slot_id,customer_id) VALUES(?,?)').run(slot,1);const original=db.prepare('SELECT id,slot_id,customer_id,status FROM bookings').get();db.exec('ALTER TABLE bookings DROP COLUMN variant; ALTER TABLE bookings DROP COLUMN color; ALTER TABLE bookings DROP COLUMN transmission; CREATE TABLE otp(phone TEXT PRIMARY KEY); INSERT INTO otp VALUES(\'+919999999999\')');db.close();db=openDB(file,true);assert.deepEqual(db.prepare('SELECT id,slot_id,customer_id,status FROM bookings').get(),original);assert.deepEqual({...db.prepare('SELECT variant,color,transmission FROM bookings').get()},{variant:'',color:'',transmission:''});assert.equal(db.prepare("SELECT count(*) n FROM sqlite_master WHERE name='otp'").get().n,0);db.close();}finally{rmSync(dir,{recursive:true,force:true});}
});

test('fresh unseeded database permits both account types and persists sessions across restart',async t=>{
 const dir=mkdtempSync(join(tmpdir(),'cq-restart-')),dbPath=join(dir,'local.sqlite');let server;
 t.after(async()=>{if(server?.listening)await new Promise(r=>server.close(r));rmSync(dir,{recursive:true,force:true});});
 async function start(){server=createApp({dbPath,demo:false});await new Promise(r=>server.listen(0,'127.0.0.1',r));return 'http://127.0.0.1:'+server.address().port;}
 let base=await start();const post=async(path,data,cookie='')=>fetch(base+path,{method:'POST',headers:{'Content-Type':'application/json',...(cookie?{Cookie:cookie}:{})},body:JSON.stringify(data)});
 let res=await post('/api/register',{name:'Local customer',email:'customer@example.test',role:'customer',password:'LocalPassword123!'});assert.equal(res.status,201);const cookie=res.headers.get('set-cookie').split(';')[0],customer=await res.json();
 res=await post('/api/register',{name:'Local dealer',email:'dealer@example.test',role:'dealer',password:'LocalPassword123!',city:'Hyderabad',brand:'Kia',address:'Local test address'});assert.equal(res.status,201);const dealer=await res.json();assert.equal(dealer.status,'active');
 res=await post('/api/saved',{kind:'wishlist',key:'1',payload:{car_id:1}},cookie);assert.equal(res.status,200);
 await new Promise(r=>server.close(r));base=await start();assert.equal((await (await fetch(base+'/api/me',{headers:{Cookie:cookie}})).json()).id,customer.id);assert.equal((await (await fetch(base+'/api/saved',{headers:{Cookie:cookie}})).json()).length,1);
});

test('media migration retires old models without losing historical activity',()=>{
 const dir=mkdtempSync(join(tmpdir(),'cq-media-migration-')),file=join(dir,'old.sqlite');
 try{
  let db=openDB(file,true);
  // Recreate the relevant v4.0 rows using the retired, stable catalogue IDs.
  const insert=db.prepare('INSERT INTO cars(id,slug,brand,model,body,fuel,variant,base,colors,photos,market,description) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)');
  insert.run(26,'hyundai-verna','Hyundai','Verna','Sedan','Petrol','SX reference',1500000,'["Grey"]','["verna-rear"]','Legacy exterior','Legacy model');
  insert.run(24,'tata-nexon-ev','Tata','Nexon EV Max','SUV','Electric','Max reference',1500000,'["Blue"]','["nexonev-blue"]','Legacy exterior','Legacy model');
  db.prepare('UPDATE cars SET photos=? WHERE id=27').run('["creta-black","creta-grey"]');
  db.prepare('INSERT INTO inventory(dealer_id,car_id,variant,color,transmission,stock,delivery) VALUES(5,26,?,?,?,1,14)').run('SX reference','Grey','Automatic');
  const r=Number(db.prepare('INSERT INTO requests(customer_id,car_id,city,variant,color,transmission) VALUES(1,26,?,?,?,?)').run('Hyderabad','SX reference','Grey','Automatic').lastInsertRowid);
  db.prepare('INSERT INTO recipients(request_id,dealer_id) VALUES(?,5)').run(r);
  const slot=Number(db.prepare('INSERT INTO slots(dealer_id,car_id,slot) VALUES(5,26,?)').run('2099-01-01T10:00').lastInsertRowid);
  db.prepare('INSERT INTO bookings(slot_id,customer_id) VALUES(?,1)').run(slot);
  db.prepare('INSERT INTO slots(dealer_id,car_id,slot) VALUES(5,26,?)').run('2099-01-02T10:00');
  db.prepare('INSERT INTO saved(user_id,kind,key,payload) VALUES(1,?,?,?)').run('wishlist','26','{"car_id":26}');
  db.prepare('DELETE FROM migrations WHERE name=?').run('licensed-media-v4.1');db.close();
  db=openDB(file,true);assert.equal(db.prepare('SELECT count(*) n FROM cars WHERE active=1').get().n,26);
  assert.equal(db.prepare('SELECT active FROM cars WHERE id=26').get().active,0);assert.equal(db.prepare('SELECT quote_enabled FROM cars WHERE id=24').get().quote_enabled,0);
  assert.equal(db.prepare('SELECT photos FROM cars WHERE id=27').get().photos,'["hyundai-creta"]');
  assert.equal(db.prepare('SELECT car_id FROM requests WHERE id=?').get(r).car_id,26);assert.equal(db.prepare('SELECT count(*) n FROM bookings WHERE slot_id=?').get(slot).n,1);assert.equal(db.prepare('SELECT count(*) n FROM slots WHERE car_id=26').get().n,1);assert.equal(db.prepare('SELECT count(*) n FROM saved WHERE key=?').get('26').n,1);assert.equal(db.prepare('SELECT count(*) n FROM inventory WHERE car_id=26').get().n,1);assert.deepEqual(db.prepare('PRAGMA foreign_key_check').all(),[]);db.close();
  db=openDB(file,true);assert.equal(db.prepare('SELECT count(*) n FROM cars WHERE active=1').get().n,26);db.close();
 }finally{rmSync(dir,{recursive:true,force:true});}
});
