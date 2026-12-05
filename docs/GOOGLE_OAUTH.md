# Google sign-in configuration

The customer portal supports Google OAuth independently of Firebase. A Google Cloud OAuth web client must be created by the application owner; the client secret is never included in the source repository. The provider console labels may change.

1. Open https://console.cloud.google.com/ and create or select a project.
2. In Google Auth Platform (or APIs & Services / OAuth consent screen), configure the app name, support email, developer contact and audience. For an external app in testing, add the Google accounts allowed to test it.
3. Create an OAuth client of type **Web application**. Set the authorized redirect URI to exactly `http://localhost:3000/api/auth/google/callback`. If the console asks for an authorized JavaScript origin, use `http://localhost:3000`.
4. Copy `.env.example` to `.env` in the same directory as `package.json`. On PowerShell: `Copy-Item .env.example .env`.
5. Edit the following values locally; replace the placeholders with the issued credentials:

```dotenv
APP_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-client-secret
```

6. Stop and restart the server, then open `http://localhost:3000/#login` (not the IP-address origin). Continue with Google should appear with the Google logo. It is hidden until configured. Sign in with an authorized test account. The callback creates or retrieves a customer account and resumes its pending action.

Use a different email if a password account with that email already exists; account linking is not supported. Do not bypass identity verification. OAuth failures return to the sign-in page with a concise error message.

For production, use the actual HTTPS application origin in `APP_URL` and register the matching callback in Google Cloud. Configure provider verification and consent as applicable. Never put OAuth secrets in frontend files, screenshots, commits or public issue reports. The local `.env` is ignored by Git.

Phone-number sign-in is not part of this release. Transactional email and password recovery use optional Resend credentials; see `.env.example`.

If using an existing downloaded OAuth JSON, open it locally and copy only `web.client_id` and `web.client_secret` into `.env`. Keep the JSON outside the repository. If a secret has been exposed, rotate it and deactivate the old secret. Never use test placeholder credentials for a real login.
