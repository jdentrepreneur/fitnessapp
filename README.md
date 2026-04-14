# FitForge — Fitness App

A full-stack fitness app built with React, Firebase, Framer Motion, Tailwind CSS, and Capacitor for Android.

---

## Features

- 🔐 **Firebase Auth** — Email/password signup & login
- 👥 **Role-based tiers** — Beginner (green), Intermediate (blue), Advanced (orange)
- 💪 **Workout Library** — Filterable by level & category, with workout logging
- 🍽️ **Nutrition Tracking** — Personalized meal plans + daily calorie/macro logging
- 📊 **Dashboard Analytics** — Streak counter, progress ring, weekly bar chart
- 🔥 **Streak Milestones** — Confetti burst on 3/7/14/30 day streaks
- 🛡️ **Admin Panel** — Member management, workout CRUD, diet plan CRUD
- 📱 **Android Ready** — Capacitor integration for Android Studio

---

## Quick Start

### 1. Clone & Install

```bash
git clone <repo-url>
cd fitness-app
npm install
```

### 2. Configure Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Authentication** → Email/Password
4. Create a **Firestore Database** (start in test mode for development)
5. Copy `.env.example` → `.env` and fill in your Firebase config:

```bash
cp .env.example .env
```

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 3. Firestore Security Rules (Recommended)

In Firebase Console → Firestore → Rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
      allow read: if get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    match /workouts/{id} {
      allow read: if request.auth != null;
      allow write: if get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    match /workout_logs/{id} {
      allow read, write: if request.auth != null && request.resource.data.userId == request.auth.uid;
    }
    match /diet_plans/{id} {
      allow read: if request.auth != null;
      allow write: if get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    match /meal_logs/{id} {
      allow read, write: if request.auth != null && request.resource.data.userId == request.auth.uid;
    }
  }
}
```

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### 5. Seed Admin User

After registering your first user, go to Firebase Console → Firestore → `users` collection, find your user doc, and manually set `role: "admin"` to access the `/admin` route.

### 6. Seed Sample Workouts

In the Admin panel → Workouts tab, add some sample workouts to get started.

---

## Android Studio Integration (Capacitor)

### Prerequisites

- Android Studio installed
- Java JDK 17+
- `ANDROID_HOME` environment variable set

### Build Steps

```bash
# 1. Build the web app
npm run build

# 2. Add Android platform (first time only)
npx cap add android

# 3. Sync web build to Android project
npx cap sync

# 4. Open in Android Studio
npx cap open android
```

### In Android Studio

1. Let Gradle sync complete
2. Select a device/emulator (API level 22+)
3. Click **Run ▶** to build and deploy

### Live Reload During Development (Optional)

Update `capacitor.config.ts` to point to your local dev server:

```typescript
server: {
  url: 'http://YOUR_LOCAL_IP:5173',
  cleartext: true,
}
```

Then run `npx cap sync` and build to Android.

---

## Project Structure

```
src/
├── components/
│   ├── admin/       # MemberTable, WorkoutEditor, DietPlanEditor
│   ├── diet/        # MealCard, MealLogger, MacroSummary
│   ├── layout/      # Sidebar, Navbar, PageWrapper, ProtectedRoute
│   ├── ui/          # Button, Modal, Badge, ProgressRing, StatCard, etc.
│   └── workout/     # WorkoutCard, WorkoutModal, WorkoutCalendar, ExerciseList
├── hooks/           # useAuth, useWorkouts, useDiet, useUserStats
├── pages/           # Landing, Login, Register, Dashboard, Workouts, Diet, Profile, Admin
├── services/        # firebase.js, authService, workoutService, dietService, userService
├── store/           # Redux Toolkit (authSlice, workoutSlice, dietSlice)
└── theme/           # levelConfig.js
```

## Firestore Schema

```
users/{uid}
  name, email, level, goal, age, weight, height,
  streak, lastWorkoutDate, totalSessions, role, createdAt

workouts/{wid}
  title, level, category, difficulty, duration,
  exercises: [{name, sets, reps, duration}], videoUrl, createdAt

workout_logs/{lid}
  userId, workoutId, completedSets, durationMin, date

diet_plans/{pid}
  level, goal, calories, macros: {protein, carbs, fats},
  meals: [{name, time, foods: [{name, cals, protein, carbs, fats}]}]

meal_logs/{mlid}
  userId, date, meals: [{name, cals}],
  totalCalories, protein, carbs, fats
```

---

## Tech Stack

| Layer | Tech |
|---|---|
| Framework | Vite + React 18 |
| UI Styling | Tailwind CSS v3 |
| Animations | Framer Motion |
| State | Redux Toolkit |
| Backend | Firebase Auth + Firestore |
| Forms | React Hook Form |
| Charts | Recharts |
| Icons | Lucide React |
| Android | Capacitor |
