# Campus Event Manager

A web-based campus event registration and management platform developed for **MSIT (Meghnad Saha Institute of Technology)** in association with **Google Developer Group on Campus (GDGC)**.

Campus Event Manager simplifies student registration, digital event pass generation, and attendee check-in through a centralized platform.

## Live Demo

**Website:** https://campus-event-manger.web.app

## Features

### Student Features

- Google Authentication for secure sign-in.
- Student registration with academic details.
- Duplicate roll number prevention.
- Automatic digital event pass generation.
- Access to previously generated event passes.
- Registration and check-in status visibility.

### Organizer Features

- Organizer-only dashboard.
- View registered student records.
- Search attendees by name or roll number.
- Mark attendees as Checked In.
- Real-time status updates through Firebase Firestore.

## Tech Stack

| Technology | Purpose |
| --- | --- |
| React | Frontend development |
| Vite | Development and build tool |
| CSS | User interface styling |
| Firebase Authentication | Google Sign-In |
| Cloud Firestore | Database |
| Firebase Hosting | Deployment |

## How It Works

1. Students sign in using their Google accounts.
2. Students complete the registration form.
3. The system validates registration details and prevents duplicate roll numbers.
4. A digital event pass is generated.
5. Organizers access the protected dashboard.
6. Organizers search for registered attendees and mark them as checked in.
7. Updated attendance status is reflected in the application.

## Getting Started

### Prerequisites

- Node.js and npm
- Firebase project
- Google Authentication enabled in Firebase
- Cloud Firestore database configured

### Installation

Clone the repository:

``` bash
git clone https://github.com/aashishakaclashing-hash/campus-event-manager.git
```

Navigate to the project directory:

``` bash
cd campus-event-manager
```

Install dependencies:

``` bash
npm install
```

Configure Firebase using your project's Firebase Web configuration in the Firebase service file.

Start the development server:

``` bash
npm run dev
```

Build the project for production:

``` bash
npm run build
```

Deploy to Firebase Hosting:

``` bash
firebase deploy --only hosting
```

## Security

- Firebase Authentication is used for user authentication.
- Firestore Security Rules control access to protected data.
- Organizer access is restricted to authorized organizer accounts.
- Firebase client configuration is not a substitute for proper database security rules.

## Repository

GitHub: https://github.com/aashishakaclashing-hash/campus-event-manager

## Future Improvements

- QR-code-based event pass verification.
- Enhanced attendance analytics.
- Event management and scheduling features.
- Improved organizer reporting tools.

---

**Developed as a campus event management project for MSIT x GDGC.**
