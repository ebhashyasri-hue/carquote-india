import {DatabaseSync} from 'node:sqlite';
import {randomBytes,scryptSync,timingSafeEqual} from 'node:crypto';
import {mkdirSync} from 'node:fs';
import {dirname} from 'node:path';
export const demoPassword='DemoDrive!2026';
export function hashPassword(p){const salt=randomBytes(16).toString('hex');return salt+':'+scryptSync(p,salt,64).toString('hex');}
export function checkPassword(p,h){try{const [s,v]=h.split(':');return timingSafeEqual(Buffer.from(v,'hex'),scryptSync(p,s,64));}catch{return false;}}
export const catalogue=[
 ['kia-seltos','Kia','Seltos','SUV','Petrol','X-Line reference',1600000,['Sand','Black','White'],["kia-seltos"], "India X-Line photo; specifications and trim may differ",'An expressive compact SUV.'],
 ['hyundai-ioniq-5','Hyundai','IONIQ 5','Crossover','Electric','Reference trim',4600000,['Blue','White','Grey'],["hyundai-ioniq-5"], "International Signature exterior",'A distinctive electric crossover.'],
 ['hyundai-ioniq-6-n','Hyundai','IONIQ 6 N','Sedan','Electric','N reference',6500000,['Black'],["hyundai-ioniq-6-n"], "Indian availability unverified",'Performance-oriented electric sedan.'],
 ['hyundai-ioniq-9','Hyundai','IONIQ 9','SUV','Electric','Reference trim',7500000,['Black'],["hyundai-ioniq-9"], "Indian availability unverified",'A spacious electric SUV.'],
 ['bmw-m4','BMW','M4','Coupé','Petrol','Reference trim',15300000,['Green','Black'],["bmw-m4"], "G82 Competition exterior; exact market unverified",'A performance coupé.'],
 ['audi-sq7','Audi','SQ7','SUV','Petrol','Reference trim',13000000,['Grey','Black'],["audi-sq7"], "2021 exterior; Indian availability unverified",'A premium performance SUV.'],
 ['toyota-land-cruiser','Toyota','Land Cruiser 300','SUV','Diesel','GR Sport reference',22500000,['Black','White'],["toyota-land-cruiser"], "Japanese AX exterior; Indian trim may differ",'A rugged full-size SUV.'],
 ["mahindra-scorpio-n", "Mahindra", "Scorpio-N", "SUV", "Diesel", "Z8 reference", 1900000, ["Blue", "White", "Black"], ["mahindra-scorpio-n"], "Z8L exterior; exact market may differ", "Three-row SUV with a commanding stance."],
 ["tata-punch", "Tata", "Punch", "SUV", "Petrol", "Creative reference", 800000, ["Tornado Blue", "Tropical Mist", "Atomic Orange", "Meteor Bronze", "Calypso Red"], ["tata-punch"], "2021 India Creative exterior", "Compact SUV with a practical cabin and distinctive styling."],
 ["honda-city", "Honda", "City", "Sedan", "Petrol", "VX reference", 1450000, ["White", "Red"], ["honda-city"], "2022 India ZX exterior", "A spacious sedan for daily drives."],
 ["honda-elevate", "Honda", "Elevate", "SUV", "Petrol", "ZX reference", 1550000, ["Red", "Sand"], ["honda-elevate"], "2023 India VX exterior", "A versatile urban SUV."],
 ["honda-amaze", "Honda", "Amaze", "Sedan", "Petrol", "VX reference", 900000, ["Black", "White"], ["honda-amaze"], "2024 India ZX exterior", "Compact sedan with an everyday focus."],
 ["honda-0-alpha", "Honda", "0 α", "SUV", "Electric", "Concept reference", 1, ["Silver"], ["honda-0-alpha"], "Prototype / availability not confirmed", "An electric vehicle design concept."],
 ["maruti-s-presso", "Maruti Suzuki", "S-Presso", "Hatchback", "Petrol", "VXi reference", 550000, ["Red"], ["maruti-s-presso"], "Indonesian 2024 exterior; Indian trim may differ", "A compact city car with an upright stance."],
 ["maruti-swift", "Maruti Suzuki", "Swift", "Hatchback", "Petrol", "ZXi reference", 850000, ["Blue", "Red"], ["maruti-swift"], "2024 European hybrid exterior; Indian trim may differ", "Compact hatchback with a sporty profile."],
 ["maruti-grand-vitara", "Maruti Suzuki", "Grand Vitara", "SUV", "Hybrid", "Strong hybrid reference", 1800000, ["Silver", "Blue"], ["maruti-grand-vitara"], "2022 India Alpha Smart Hybrid exterior; exact trim may differ", "A versatile crossover with hybrid options."],
 ["maruti-fronx", "Maruti Suzuki", "Fronx", "Crossover", "Petrol", "Zeta reference", 1000000, ["Blue", "Grey"], ["maruti-fronx"], "2023 India Delta+ exterior", "A compact crossover with a coupé-like profile."],
 ["mercedes-c-class", "Mercedes-Benz", "C-Class", "Sedan", "Petrol", "C 200 reference", 6300000, ["Black", "Silver"], ["mercedes-c-class"], "W206 German-market exterior; Indian trim may differ", "A refined luxury sedan."],
 ["mercedes-glc", "Mercedes-Benz", "GLC", "SUV", "Petrol", "GLC 300 reference", 7800000, ["Blue", "Silver"], ["mercedes-glc"], "GLC 300 exterior; exact market may differ", "A premium SUV with a balanced profile."],
 ["toyota-hilux", "Toyota", "Hilux", "Pickup", "Diesel", "High reference", 3500000, ["Grey", "Silver"], ["toyota-hilux"], "International 2021 exterior; Indian trim may differ", "A rugged double-cab pickup."],
 ["toyota-hilux-bev", "Toyota", "Hilux BEV", "Pickup", "Electric", "International reference", 1, ["Grey"], ["toyota-hilux-bev"], "Indian availability unverified", "Battery-electric pickup reference."],
 ["kia-carnival", "Kia", "Carnival", "MPV", "Diesel", "Limousine reference", 6300000, ["White", "Blue"], ["kia-carnival"], "KA4 international exterior; Indian trim may differ", "A spacious people carrier with sliding doors."],
 ["mahindra-thar-roxx", "Mahindra", "Thar Roxx", "SUV", "Diesel", "AX7L reference", 2000000, ["Red", "White"], ["mahindra-thar-roxx"], "India exterior", "Five-door SUV with off-road styling."],
 ["tata-nexon", "Tata", "Nexon", "SUV", "Petrol", "Creative reference", 1200000, ["Sand"], ["tata-nexon"], "2023 XZA+ India exterior; trim may differ", "A compact SUV for everyday journeys."],
 ["hyundai-creta", "Hyundai", "Creta", "SUV", "Petrol", "SX reference", 1500000, ["Black", "Grey"], ["hyundai-creta"], "2024 international exterior; Indian trim may differ", "A versatile mid-size SUV."],
 ["hyundai-creta-electric", "Hyundai", "Creta Electric", "SUV", "Electric", "Reference trim", 2000000, ["Blue"], ["hyundai-creta-electric"], "SU2 EV exterior", "An electric SUV with a distinctive front fascia."]
];
const catalogueIds={"kia-seltos":1,"hyundai-ioniq-5":2,"hyundai-ioniq-6-n":3,"hyundai-ioniq-9":4,"bmw-m4":5,"audi-sq7":6,"toyota-land-cruiser":7,"mahindra-scorpio-n":8,"tata-punch":9,"honda-city":10,"honda-elevate":11,"honda-amaze":12,"honda-0-alpha":13,"maruti-s-presso":14,"maruti-swift":15,"maruti-grand-vitara":16,"maruti-fronx":17,"mercedes-c-class":18,"mercedes-glc":19,"toyota-hilux":20,"toyota-hilux-bev":21,"kia-carnival":22,"mahindra-thar-roxx":23,"tata-nexon":25,"hyundai-creta":27,"hyundai-creta-electric":28};
export function openDB(path, demo=true){if(path!==':memory:')mkdirSync(dirname(path),{recursive:true});const db=new DatabaseSync(path);db.exec(`PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY,name TEXT NOT NULL,email TEXT UNIQUE COLLATE NOCASE,phone TEXT UNIQUE,password TEXT,google_sub TEXT UNIQUE,role TEXT NOT NULL CHECK(role IN ('customer','dealer')),status TEXT DEFAULT 'active' CHECK(status IN ('active','pending','suspended')),city TEXT DEFAULT '',brand TEXT DEFAULT '',address TEXT DEFAULT '',lat REAL,lon REAL,contact TEXT DEFAULT '',hours TEXT DEFAULT '',created TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS cars(id INTEGER PRIMARY KEY,slug TEXT UNIQUE,brand TEXT,model TEXT,body TEXT,fuel TEXT,variant TEXT,base INTEGER CHECK(base>0),colors TEXT,photos TEXT,market TEXT,description TEXT,active INTEGER DEFAULT 1);
CREATE TABLE IF NOT EXISTS inventory(id INTEGER PRIMARY KEY,dealer_id INTEGER REFERENCES users(id),car_id INTEGER REFERENCES cars(id),variant TEXT,color TEXT,transmission TEXT,stock INTEGER CHECK(stock>=0),delivery INTEGER CHECK(delivery>=0),UNIQUE(dealer_id,car_id,variant,color,transmission));
CREATE TABLE IF NOT EXISTS saved(user_id INTEGER REFERENCES users(id),kind TEXT,key TEXT,payload TEXT,updated TEXT DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(user_id,kind,key));
CREATE TABLE IF NOT EXISTS requests(id INTEGER PRIMARY KEY,customer_id INTEGER REFERENCES users(id),car_id INTEGER REFERENCES cars(id),city TEXT,variant TEXT,color TEXT,transmission TEXT,status TEXT DEFAULT 'open',accepted_quote_id INTEGER,created TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS recipients(request_id INTEGER REFERENCES requests(id),dealer_id INTEGER REFERENCES users(id),status TEXT DEFAULT 'pending', decline_note TEXT DEFAULT '', PRIMARY KEY(request_id,dealer_id));
CREATE TABLE IF NOT EXISTS quotes(id INTEGER PRIMARY KEY,request_id INTEGER REFERENCES requests(id),dealer_id INTEGER REFERENCES users(id),exshow INTEGER,registration INTEGER,insurance INTEGER,accessories INTEGER,other INTEGER,discount INTEGER,delivery INTEGER,expiry TEXT,note TEXT,status TEXT DEFAULT 'open',revision INTEGER DEFAULT 1,updated TEXT DEFAULT CURRENT_TIMESTAMP,UNIQUE(request_id,dealer_id));
CREATE TABLE IF NOT EXISTS quote_history(id INTEGER PRIMARY KEY,quote_id INTEGER REFERENCES quotes(id),revision INTEGER,snapshot TEXT,created TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS messages(id INTEGER PRIMARY KEY,quote_id INTEGER REFERENCES quotes(id),sender_id INTEGER REFERENCES users(id),body TEXT,created TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS counters(id INTEGER PRIMARY KEY,quote_id INTEGER REFERENCES quotes(id),amount INTEGER,note TEXT,status TEXT DEFAULT 'pending',created TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS slots(id INTEGER PRIMARY KEY,dealer_id INTEGER REFERENCES users(id),car_id INTEGER REFERENCES cars(id),slot TEXT,active INTEGER DEFAULT 1,UNIQUE(dealer_id,slot));
CREATE TABLE IF NOT EXISTS bookings(id INTEGER PRIMARY KEY,slot_id INTEGER REFERENCES slots(id),customer_id INTEGER REFERENCES users(id),status TEXT DEFAULT 'confirmed',created TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE UNIQUE INDEX IF NOT EXISTS one_active_slot ON bookings(slot_id) WHERE status IN ('confirmed','completed');
CREATE TABLE IF NOT EXISTS notifications(id INTEGER PRIMARY KEY,user_id INTEGER REFERENCES users(id),body TEXT,link TEXT,seen INTEGER DEFAULT 0,created TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS outbox(id INTEGER PRIMARY KEY,user_id INTEGER REFERENCES users(id),subject TEXT,body TEXT,status TEXT DEFAULT 'pending',created TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS oauth(state TEXT PRIMARY KEY,verifier TEXT,expires INTEGER);
CREATE TABLE IF NOT EXISTS resets(token TEXT PRIMARY KEY,user_id INTEGER REFERENCES users(id),expires INTEGER);
CREATE TABLE IF NOT EXISTS reports(id INTEGER PRIMARY KEY,user_id INTEGER REFERENCES users(id),body TEXT,status TEXT DEFAULT 'open',created TEXT DEFAULT CURRENT_TIMESTAMP);`);
db.exec('CREATE TABLE IF NOT EXISTS migrations(name TEXT PRIMARY KEY)');
// Upgrade existing databases without dropping customer or dealer activity.
if(!db.prepare('PRAGMA table_info(requests)').all().some(c=>c.name==='note'))db.exec("ALTER TABLE requests ADD COLUMN note TEXT DEFAULT ''");
for(const [name,def] of [['status',"'pending'"],['decline_note',"''"]])if(!db.prepare('PRAGMA table_info(recipients)').all().some(c=>c.name===name))db.exec(`ALTER TABLE recipients ADD COLUMN ${name} TEXT DEFAULT ${def}`);
if(!db.prepare("SELECT 1 FROM migrations WHERE name='two-role-v4'").get()){
 db.exec('PRAGMA foreign_keys=OFF; BEGIN IMMEDIATE');try{
  const schema=db.prepare("SELECT sql FROM sqlite_master WHERE type='table' AND name='users'").get().sql;
  if(schema.includes("'admin'")){
   for(const table of ['sessions','saved','notifications','outbox','resets','reports'])db.exec(`DELETE FROM ${table} WHERE user_id IN (SELECT id FROM users WHERE role='admin')`);
   db.exec(schema.replace(/CREATE TABLE(?: IF NOT EXISTS)? users/i,'CREATE TABLE users_v4').replace("'customer','dealer','admin'","'customer','dealer'"));
   db.exec("INSERT INTO users_v4 SELECT * FROM users WHERE role IN ('customer','dealer'); DROP TABLE users; ALTER TABLE users_v4 RENAME TO users");
  }
  db.exec("UPDATE users SET status='active' WHERE role='dealer' AND status='pending'; UPDATE quotes SET note='' WHERE note='Illustrative offer.'");
  if(db.prepare('PRAGMA foreign_key_check').all().length)throw Error('Legacy database has inconsistent references; retain backup.');
  db.exec("INSERT INTO migrations VALUES('two-role-v4'); COMMIT");
 }catch(e){db.exec('ROLLBACK');throw e;}finally{db.exec('PRAGMA foreign_keys=ON');}
}
if(!db.prepare('PRAGMA table_info(cars)').all().some(c=>c.name==='quote_enabled'))db.exec('ALTER TABLE cars ADD COLUMN quote_enabled INTEGER DEFAULT 1');
db.exec('DROP TABLE IF EXISTS reviews; DROP TABLE IF EXISTS otp; CREATE TABLE IF NOT EXISTS migrations(name TEXT PRIMARY KEY)');
for(const field of ['variant','color','transmission'])if(!db.prepare('PRAGMA table_info(bookings)').all().some(c=>c.name===field))db.exec(`ALTER TABLE bookings ADD COLUMN ${field} TEXT DEFAULT ''`);
if(!db.prepare("SELECT 1 FROM migrations WHERE name='catalogue-v3'").get()){const empty=!db.prepare('SELECT id FROM cars LIMIT 1').get();const ins=db.prepare('INSERT OR IGNORE INTO cars(slug,brand,model,body,fuel,variant,base,colors,photos,market,description) VALUES(?,?,?,?,?,?,?,?,?,?,?)');const stable=db.prepare('INSERT INTO cars(id,slug,brand,model,body,fuel,variant,base,colors,photos,market,description) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)');for(const a of catalogue){const args=[...a.slice(0,7),JSON.stringify(a[7]),JSON.stringify(a[8]),...a.slice(9)];if(empty)stable.run(catalogueIds[a[0]],...args);else ins.run(...args);}
 for(const slug of ['hyundai-ioniq-6-n','hyundai-ioniq-9','audi-sq7','honda-0-alpha','toyota-hilux-bev'])db.prepare('UPDATE cars SET quote_enabled=0 WHERE slug=?').run(slug);
 db.prepare("INSERT INTO migrations VALUES('catalogue-v3')").run();}
// Media-only release: keep legacy IDs and references; retired models are not available for new transactions.
if(!db.prepare("SELECT 1 FROM migrations WHERE name='licensed-media-v4.1'").get()){
 db.exec('BEGIN IMMEDIATE');try{
  const update=db.prepare('UPDATE cars SET photos=?,market=? WHERE slug=?');
  for(const a of catalogue)update.run(JSON.stringify(a[8]),a[9],a[0]);
  db.exec("UPDATE cars SET active=0,quote_enabled=0,photos='[]' WHERE slug IN ('hyundai-verna','tata-nexon-ev'); DELETE FROM slots WHERE car_id IN (SELECT id FROM cars WHERE slug IN ('hyundai-verna','tata-nexon-ev')) AND NOT EXISTS(SELECT 1 FROM bookings WHERE slot_id=slots.id)");
  if(db.prepare('PRAGMA foreign_key_check').all().length)throw Error('Catalogue migration failed foreign-key check; retain backup.');
  db.prepare("INSERT INTO migrations VALUES('licensed-media-v4.1')").run();db.exec('COMMIT');
 }catch(e){db.exec('ROLLBACK');throw e;}
}
if(!db.prepare('SELECT id FROM users LIMIT 1').get()){
 if(!demo)return db;
 const hash=hashPassword(demoPassword), insert=db.prepare('INSERT INTO users(name,email,password,role,status,city,brand,address,lat,lon,contact,hours) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)');
 insert.run('Aarav Mehta','buyer@carquote.demo',hash,'customer','active','Hyderabad','','',null,null,'','');
 const ds=[['Deccan Kia Studio','deccan','Hyderabad','Kia',17.44,78.39],['Metro Kia House','metro','Hyderabad','Kia',17.46,78.43],['Lakeview Kia','lakeview','Bengaluru','Kia',12.97,77.59],['Hyundai Horizon','horizon','Hyderabad','Hyundai',17.42,78.44],['Hyundai Central','central','Mumbai','Hyundai',19.08,72.88],['Bavarian Motor Studio','bavaria','Hyderabad','BMW',17.45,78.41],['Four Rings Studio','rings','Delhi','Audi',28.61,77.21],['Toyota Trail House','trail','Hyderabad','Toyota',17.48,78.44],['Toyota Coast','coast','Chennai','Toyota',13.08,80.27]];
 for(const [name,mail,city,brand,lat,lon] of ds){const uid=Number(insert.run(name,mail+'@carquote.demo',hash,'dealer','active',city,brand,'Showroom district, '+city,lat,lon,'','10:00–18:00 IST').lastInsertRowid);for(const c of db.prepare('SELECT * FROM cars WHERE brand=? AND active=1 AND quote_enabled=1').all(brand)){for(const color of JSON.parse(c.colors)){db.prepare('INSERT INTO inventory(dealer_id,car_id,variant,color,transmission,stock,delivery) VALUES(?,?,?,?,?,?,?)').run(uid,c.id,c.variant,color,'Automatic',3,14);}for(let d=1;d<=4;d++){let date=new Date(Date.now()+d*86400000+19800000).toISOString().slice(0,10);db.prepare('INSERT OR IGNORE INTO slots(dealer_id,car_id,slot) VALUES(?,?,?)').run(uid,c.id,date+'T'+String(10+c.id%7).padStart(2,'0')+':00');}}}
 const req=Number(db.prepare("INSERT INTO requests(customer_id,car_id,city,variant,color,transmission) VALUES(1,1,'Hyderabad','X-Line reference','Sand','Automatic')").run().lastInsertRowid);
 for(const dealer of [2,3]){db.prepare('INSERT INTO recipients(request_id,dealer_id) VALUES(?,?)').run(req,dealer);db.prepare('INSERT INTO quotes(request_id,dealer_id,exshow,registration,insurance,accessories,other,discount,delivery,expiry,note) VALUES(?,?,?,?,?,?,?,?,?,?,?)').run(req,dealer,1600000,190000,dealer===2?55000:49000,10000,5000,dealer===2?42000:52000,7+dealer,new Date(Date.now()+7*86400000).toISOString().slice(0,10),'');}
 }
 if(demo&&!db.prepare("SELECT 1 FROM migrations WHERE name='demo-expansion-v3'").get()){
  const ds=[['Mahindra Ridge Motors','ridge','Hyderabad','Mahindra','Gachibowli',17.44,78.35],['Mahindra Summit Motors','summit','Bengaluru','Mahindra','Whitefield',12.97,77.75],['Tata City Motors','tatacity','Hyderabad','Tata','Kondapur',17.46,78.36],['Tata Urban Motors','tataurban','Hyderabad','Tata','Begumpet',17.44,78.47],['Tata Coastal Motors','tatacoast','Chennai','Tata','Guindy',13.01,80.22],['Honda Avenue Motors','hondaavenue','Hyderabad','Honda','Madhapur',17.45,78.39],['Honda Park Motors','hondapark','Mumbai','Honda','Andheri',19.12,72.85],['Maruti Metro Motors','marutimetro','Hyderabad','Maruti Suzuki','Kukatpally',17.49,78.40],['Maruti Lake Motors','marutilake','Bengaluru','Maruti Suzuki','Jayanagar',12.93,77.58],['Mercedes Star Studio','star','Hyderabad','Mercedes-Benz','Jubilee Hills',17.43,78.40],['Mercedes City Studio','starcity','Mumbai','Mercedes-Benz','Bandra',19.05,72.83]];
  const h=hashPassword(demoPassword),ins=db.prepare("INSERT OR IGNORE INTO users(name,email,password,role,status,city,brand,address,lat,lon,hours) VALUES(?,?,?,'dealer','active',?,?,?,?,?,?)");
  db.exec('BEGIN IMMEDIATE');try{
   for(const [name,mail,city,brand,area,lat,lon] of ds)ins.run(name,mail+'@carquote.demo',h,city,brand,area+', '+city,lat,lon,'10:00–18:00 IST');
   const areas={'deccan':'Jubilee Hills','metro':'Secunderabad','lakeview':'Indiranagar','horizon':'Banjara Hills','central':'Bandra','bavaria':'Madhapur','rings':'Central Delhi','trail':'Gachibowli','coast':'Guindy'};
   for(const [mail,area] of Object.entries(areas))db.prepare("UPDATE users SET address=?||', '||city WHERE email=? AND address LIKE '%showroom%'").run(area,mail+'@carquote.demo');
   for(const d of db.prepare("SELECT * FROM users WHERE role='dealer' AND email LIKE '%@carquote.demo'").all()){
    for(const c of db.prepare('SELECT * FROM cars WHERE brand=? AND active=1 AND quote_enabled=1').all(d.brand)){
     if(db.prepare('SELECT 1 FROM inventory WHERE dealer_id=? AND car_id=?').get(d.id,c.id))continue;
     for(const color of JSON.parse(c.colors))db.prepare('INSERT OR IGNORE INTO inventory(dealer_id,car_id,variant,color,transmission,stock,delivery) VALUES(?,?,?,?,?,?,?)').run(d.id,c.id,c.variant,color,'Automatic',2+(c.id%3),7+(c.id%4)*3);
     for(let day=1;day<=4;day++){const date=new Date(Date.now()+day*86400000+19800000).toISOString().slice(0,10);db.prepare('INSERT OR IGNORE INTO slots(dealer_id,car_id,slot) VALUES(?,?,?)').run(d.id,c.id,date+'T'+String(9+c.id%9).padStart(2,'0')+':30');}
    }
   }
   db.prepare("INSERT INTO migrations VALUES('demo-expansion-v3')").run();db.exec('COMMIT');
  }catch(e){db.exec('ROLLBACK');throw e;}
 }
 db.exec("UPDATE recipients SET status='offered' WHERE status='pending' AND EXISTS(SELECT 1 FROM quotes q WHERE q.request_id=recipients.request_id AND q.dealer_id=recipients.dealer_id)");
 return db;}
