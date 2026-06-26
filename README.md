# Shayan Jawaid — Cinematic Portfolio

A production-ready one-page filmmaker portfolio with a fully functional admin panel.  
Built with **React 18 + Vite + Firebase + Framer Motion**.

---

## 🎬 Features

- **Public Portfolio** — Cinematic dark design, scroll animations, masonry project grid
- **Admin Panel** — Full CRUD for Profile, Projects, Categories, Services, Socials
- **Firebase Backend** — Firestore (data), Storage (images), Auth (admin login)
- **EmailJS Contact Form** — No server needed, free tier works
- **Vercel Deployment** — Free hosting, instant deploys from GitHub

---

## 🚀 Setup Checklist

### 1. Firebase Setup

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. **Create a new project** (e.g. `shayan-portfolio`)
3. **Enable Firestore**  
   - Firestore Database → Create database → Start in **production mode**
4. **Enable Storage**  
   - Storage → Get started
5. **Enable Authentication**  
   - Authentication → Get started → Email/Password → Enable
6. **Get your config keys**  
   - Project Settings → Your Apps → Add Web App → Copy the config object

### 2. Create First Admin User

In Firebase Console:
- Authentication → Users → Add user
- Email: `admin@shayan.com`
- Password: `YourSecurePassword123!`

### 3. Apply Security Rules

In Firebase Console → Firestore → Rules, paste the contents of `firestore.rules`.  
In Firebase Console → Storage → Rules, paste the contents of `storage.rules`.

### 4. Populate Initial Data (Seed)

After adding Firebase keys to `.env`, run:
```bash
npm run seed
```
This creates placeholder profile, categories, services, and settings in Firestore.

> **Or** log into the admin panel at `/admin` and fill in everything manually.

---

### 5. EmailJS Setup

1. Go to [emailjs.com](https://www.emailjs.com) and create a free account
2. **Create a Service** (Gmail or any email)
3. **Create a Template** — Use these template variables:
   - `{{from_name}}` — Sender's name
   - `{{from_email}}` — Sender's email  
   - `{{project_type}}` — Project type
   - `{{message}}` — Message body
4. Copy **Service ID**, **Template ID**, and **Public Key** to `.env`

---

### 6. Environment Variables

Copy `.env.example` to `.env` and fill in all values:

```bash
cp .env.example .env
```

```env
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123:web:abc

VITE_EMAILJS_SERVICE_ID=service_abc123
VITE_EMAILJS_TEMPLATE_ID=template_xyz789
VITE_EMAILJS_PUBLIC_KEY=user_abc123
```

---

## 💻 Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)  
Admin panel: [http://localhost:5173/admin](http://localhost:5173/admin)

---

## ☁️ Vercel Deployment

### Option A — Via GitHub (recommended)

1. Push code to a GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/shayan-portfolio.git
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo

3. **Add Environment Variables** in Vercel dashboard:
   - Settings → Environment Variables → add all your `.env` keys

4. Deploy! Vercel auto-deploys on every push to `main`.

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel --prod
```

Follow the prompts and add env vars when asked.

> **Important:** Also add your Vercel domain to Firebase Auth's authorized domains:  
> Firebase Console → Authentication → Settings → Authorized domains → Add domain

---

## 📁 Project Structure

```
shayan-portfolio/
├── src/
│   ├── components/        # Public portfolio sections
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Portfolio.jsx
│   │   ├── Services.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   │
│   ├── admin/             # Admin panel pages
│   │   ├── AdminLogin.jsx
│   │   ├── AdminLayout.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── ProfileManager.jsx
│   │   ├── ProjectsManager.jsx
│   │   ├── CategoriesManager.jsx
│   │   ├── ServicesManager.jsx
│   │   ├── SocialsManager.jsx
│   │   └── Settings.jsx
│   │
│   ├── firebase/          # Firebase helpers
│   │   ├── config.js
│   │   ├── auth.js
│   │   ├── firestore.js
│   │   └── storage.js
│   │
│   ├── hooks/             # React hooks
│   ├── context/           # Auth context
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env                   # Your keys (never commit!)
├── .env.example           # Template
├── firestore.rules        # Firestore security rules
├── storage.rules          # Storage security rules
├── vercel.json            # Vercel SPA routing
└── README.md
```

---

## 🔧 Admin Panel Usage

| Section | What you can edit |
|---|---|
| **Profile** | Name, tagline, bio, photo, hero subtitle, stats |
| **Projects** | Add/edit/delete projects, thumbnails, video links, visibility |
| **Categories** | Add/delete filter categories for portfolio |
| **Services** | Add/edit/delete services with icons and tags |
| **Socials** | All social links, showreel link, contact headline |
| **Settings** | Change admin email and password |

---

## 🎨 Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite |
| Routing | React Router v6 |
| Animations | Framer Motion |
| Notifications | React Hot Toast |
| File Upload | React Dropzone |
| Icons | React Icons |
| Database | Firebase Firestore |
| Storage | Firebase Storage |
| Auth | Firebase Authentication |
| Email | EmailJS |
| Hosting | Vercel |

---

## 📝 License

All rights reserved © Shayan Jawaid
