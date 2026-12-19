# DriveTube — Google Drive Video Vault (v2)

Separated `index.html`, `admin.html`, `styles.css`, `firebase-config.js`, and `firestore.rules` for clean GitHub/Firebase Hosting deployment.

## Security Note on Firebase API Key
Firebase web `apiKey` is designed to be public in frontend apps. Real security is enforced by **Firebase Authentication** and **Firestore Security Rules** (`firestore.rules`).

## Setup
1. Open `firebase-config.js` and paste your Firebase project config and your admin email inside `ADMIN_EMAILS`.
2. In Firebase Console:
   - Enable **Authentication → Email/Password** and create your admin account.
   - Create **Firestore Database** and paste the rules from `firestore.rules`.
3. Open `index.html` for users and `admin.html` for the admin dashboard.
