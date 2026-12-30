HELA AI — Firebase starter files

Files
- index.html: existing public site, with Firestore knowledge lookup added to chat.
- admin.html: separate admin login and knowledge manager.
- firestore.rules: Firestore access rules template.

Setup
1. In Firebase Console > Authentication > Users, choose Add user and create the admin email/password. Do not add a public sign-up form.
2. Open Firestore Database > Rules. Paste firestore.rules, but replace PASTE_ADMIN_UID_HERE with the admin user's UID. You can see the UID in admin.html after logging in, or in Authentication > Users. Publish the rules.
3. Open admin.html on the hosted site (same folder as index.html), sign in with the admin account, and add knowledge.
4. Public visitors can read knowledge records; only the UID in the rules can create, update, or delete them.

Important
- Do not use test-mode rules in production.
- The Firebase web config/API key is designed to be present in browser code; Firestore Rules and Authentication protect the data. Never publish service-account private keys.
- The chat currently retrieves matching database entries using basic keyword matching. It is NOT yet a generative AI model. A secure server-side AI backend is a later step.
- Firebase Hosting or another static host must serve index.html and admin.html from the same deployed folder.

Logo image: keep hela-ai-logo.webp in the same GitHub repository folder as index.html.
