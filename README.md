# 🚗 BUBU CARWORLD — Website Setup Guide

## 📁 Files in This Package

| File | Purpose |
|------|---------|
| `index.html` | Main website (all sections) |
| `style.css` | All styles & animations |
| `script.js` | All JavaScript & Firebase calls |
| `firebase-config.js` | Firebase initialization |
| `status.html` | Standalone vehicle tracker page |
| `README.md` | This file |

---

## 🚀 STEP 1: Open the Website Locally

Just open `index.html` in any browser. The website works fully for visuals/animations.

**Note:** Firebase features (status check, enquiry form) require the Firebase setup below.

---

## 🔥 STEP 2: Set Up Firebase

### 2a. Create Firebase Project
1. Go to https://console.firebase.google.com
2. Click **"Add project"** → Name: `bubu-carworld` → Create
3. Skip Google Analytics → **Create project**

### 2b. Create Web App
1. Click the **⚙️ gear icon** → Project Settings
2. Scroll to **"Your apps"** → Click **`</>`** (Web icon)
3. App nickname: `bubu-carworld-web` → Click **Register app**
4. **Copy the `firebaseConfig` object shown** (you'll need it next)

### 2c. Update firebase-config.js
Open `firebase-config.js` and replace the placeholder values:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...",             // ← paste from Firebase
  authDomain: "bubu-carworld.firebaseapp.com",
  projectId: "bubu-carworld",
  storageBucket: "bubu-carworld.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

### 2d. Enable Firestore Database
1. In Firebase Console → Left menu → **Firestore Database**
2. Click **"Create database"**
3. Choose **"Start in test mode"** → Next → Select region → **Enable**

### 2e. Set Security Rules
1. In Firestore → click **"Rules"** tab
2. Replace everything with:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /vehicle_status/{docId} {
      allow read: if true;
      allow write: if false;
    }
    match /enquiries/{docId} {
      allow create: if true;
      allow read, update, delete: if false;
    }
  }
}
```
3. Click **Publish**

---

## 📋 STEP 3: Add a Test Vehicle Status

1. In Firestore → Click **"+ Start collection"** → Collection ID: `vehicle_status` → Next
2. Document ID: `BBC-TEST-001`
3. Add these fields:

| Field | Type | Value |
|-------|------|-------|
| referenceId | string | BBC-TEST-001 |
| customerName | string | Rahul Sharma |
| contactNumber | string | 9876543210 |
| vehicleModel | string | Maruti Swift |
| vehicleNumber | string | OD-02-AB-1234 |
| serviceType | string | Ceramic Coating |
| status | string | in_progress |
| statusMessage | string | Your car's ceramic coating is in progress. Base layer applied. |
| estimatedCompletion | string | Tomorrow by 6 PM |

4. Also add `steps` as an **array** field with 4 map items (or leave it — defaults are applied in code)

5. Click **Save**

Now test it: open `status.html` → enter `BBC-TEST-001` → click CHECK ✅

---

## 📊 STEP 4: View Customer Enquiries

When customers submit the enquiry form on `index.html`, their data is saved to:
- **Firestore → Collection: `enquiries`**

To view: Firebase Console → Firestore → `enquiries` collection

---

## 🌐 STEP 5: Host the Website

### Option A: Firebase Hosting (Free)
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
# Select your project, set public directory to "." (current folder)
firebase deploy
```

### Option B: Netlify (Free, Easiest)
1. Go to https://netlify.com → "Add new site" → "Deploy manually"
2. Drag & drop your entire project folder → Done! ✅

### Option C: GitHub Pages (Free)
1. Push files to a GitHub repo
2. Repo Settings → Pages → Deploy from branch → main

---

## 🖼️ Adding Your Own Images

Replace these placeholders with real photos:

| In Code | Replace With |
|---------|-------------|
| `about-img-placeholder` div | `<img src="your-shop.jpg" width="100%">` |
| Hero background | Add `background-image: url('hero-bg.jpg')` to `.hero-bg` in style.css |

Put your images in an `assets/` folder inside the project.

---

## 📱 WhatsApp Button

The WhatsApp float button opens:
```
https://wa.me/918249707032?text=Hi BUBU CARWORLD, I want to enquire about your services
```
Your number is already set. Just verify it works by clicking the button.

---

## 🎨 Customization Tips

- **Colors:** Edit CSS variables at the top of `style.css` (`:root { ... }`)
- **Services:** Edit the service cards in `index.html` (look for `<!-- SERVICES -->`)
- **Logo:** Replace the text logo with an `<img>` tag in the `.nav-logo` element
- **Social Media:** Update the footer social links with your actual profile URLs
- **Google Maps:** Replace the Maps iframe `src` with your actual shop coordinates

---

## 📞 Support

BUBU CARWORLD · Hemsurapada, Angul, Odisha 759122
Phone: 082497 07032 · Closes 9 PM