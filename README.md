📝 Offline-First Notes App (React Native)

A production-style offline-first Notes application built with React Native CLI, Redux Toolkit, and SQLite, with automatic background syncing to a Node.js backend when internet connectivity is restored.

This project focuses on real-world mobile app architecture, not just UI.

🚀 Features
✅ Create, edit, and delete notes fully offline
📦 Local persistence using SQLite
🔄 Automatic sync when internet reconnects
🟡 Visual “Pending” indicator for unsynced changes
🗂 Notes categorized into All / Office / Home
⭐ Bookmark (favorite) notes
🔍 Search notes with debounce for performance
🧠 Conflict-safe syncing using versioning
⚡ Optimized FlatList rendering for smooth performance

//
🛠 Tech Stack
Frontend:-
React Native CLI
TypeScript
Redux Toolkit
SQLite
NetInfo (network detection)
React Navigation
Animated API

Backend:-
Node.js
Express
SQLite
REST API

Hosted on Render

🧩 Architecture Overview
Offline-First Design

All note operations (create / update / delete / bookmark) are handled locally first

Each change marks a note as isDirty

Dirty notes are synced in batches when the device comes online

Sync Flow
1. User edits notes offline
2. Changes are stored locally in SQLite
3. Notes are marked as Pending
4. When internet reconnects
    -App detects network via NetInfo
    -Sync request is sent to backend
    -Backend resolves updates
    -App clears pending state


🔁 Sync Behavior

1. Sync is triggered: On app launch

When network reconnects
Only dirty notes are synced
UI automatically updates after successful sync

No manual refresh required

🌐 Backend API

The backend is deployed and live: "https://react-native-backend-qhp4.onrender.com"
Example endpoints:
#GET /notes
#POST /notes/sync

Backend is deployed separately and acts as the source of truth after sync.

🧠 Key Learnings

#Designing offline-first mobile apps
#Handling local persistence with SQLite
#Managing complex state using Redux Toolkit
#Syncing data safely between local DB and backend
#React Native performance optimizations
#Real deployment using Render



📌 Notes

-This project is not deployed as a web app because React Native apps are distributed via APK/App Store

-The focus is on architecture, offline support, and sync logic

-Backend URL is public and safe to commit


👩‍💻 Author

Built by Debasmita Bhowmick
Frontend Developer (React / React Native)

📄 License

This project is for learning and portfolio purposes.
