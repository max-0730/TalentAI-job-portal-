<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/c14be466-96f2-463c-bb0e-01c31db7ac6f

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`


## Firebase Authentication setup

The previous localStorage-based login, seeded passwords, and simulated Google account picker have been removed. TalentAI now uses Firebase Authentication for email/password accounts and real Google OAuth. Email/password accounts must verify their email before they can sign in.

1. Create a project at https://console.firebase.google.com/ and add a **Web app**.
2. In **Authentication → Sign-in method**, enable **Email/Password** and **Google**.
3. In **Authentication → Settings → Authorized domains**, add your development and production hostnames.
4. Copy `.env.example` to `.env.local` and fill in the `VITE_FIREBASE_*` values from **Project settings → Your apps**.
5. Run `npm install` and `npm run dev`.

Firebase web config values identify the project and are intended for client-side use; do not put Firebase service-account private keys in a Vite environment variable. Configure Firebase Authentication's password policy and email-enumeration protection in the Firebase Console before deployment. For server APIs or private database records, enforce Firebase ID-token verification and Firebase Security Rules on the server/data service; a client-side sign-in check alone is not a server authorization boundary.
