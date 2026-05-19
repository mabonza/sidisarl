# SIDI SARL — Setup Guide

## 1. Install dependencies

```bash
cd SIDI
npm install
```

## 2. Configure Firebase

1. Go to [Firebase Console](https://console.firebase.google.com) and create a project (or use an existing one).
2. Enable these services:
   - **Authentication** → Sign-in method → Email/Password (enable it)
   - **Firestore Database** → Create database → Start in production mode
   - **Storage** → Get started

3. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

4. In Firebase Console → Project Settings → Your apps → Add web app.
   Copy the config values into your `.env` file:
   ```
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   ```

## 3. Create your admin account

In Firebase Console → Authentication → Users → Add user.
Use that email/password to log into `/admin/login`.

## 4. Deploy Firestore rules

```bash
npm install -g firebase-tools
firebase login
firebase init firestore   # select your project, point to firestore.rules
firebase deploy --only firestore:rules
```

## 5. Deploy Storage rules

```bash
firebase init storage     # point to storage.rules
firebase deploy --only storage
```

## 6. Run the development server

```bash
npm run dev
```

Open http://localhost:5173

## 7. Build for production

```bash
npm run build
```

Deploy the `dist/` folder to Firebase Hosting, Netlify, Vercel, or any static host.

### Firebase Hosting (optional)
```bash
firebase init hosting     # set public directory to "dist", configure as SPA
firebase deploy --only hosting
```

## Routes

| Path | Description |
|------|-------------|
| `/` | Home page |
| `/services` | Services list |
| `/careers` | Public job listings |
| `/careers/:jobId` | Job details |
| `/careers/:jobId/apply` | Application form |
| `/contact` | Contact form |
| `/admin/login` | Admin login |
| `/admin/careers` | Manage jobs |
| `/admin/applications` | Review applications |

## Email notifications

See `src/services/notificationService.js` for instructions on wiring up
Firebase Cloud Functions or EmailJS to send emails when someone applies.

## Firestore collections

| Collection | Purpose |
|-----------|---------|
| `jobs` | Job postings |
| `applications` | Submitted applications |

## Storage paths

| Path | Contents |
|------|---------|
| `applications/{jobId}/{timestamp}-{fileName}` | Uploaded CVs |
