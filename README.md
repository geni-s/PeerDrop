# PeerDrop

Fast and secure peer-to-peer file sharing using WebRTC and Firebase.

## Live Demo

🚀 Try PeerDrop: https://peerdr0p.netlify.app

## Overview

PeerDrop is a browser-based file sharing application that enables direct peer-to-peer file transfers without uploading files to a central server. The application uses WebRTC DataChannels for file transfer and Firebase Firestore for signaling.

Files are transferred directly between users, providing better privacy, lower latency, and reduced server costs.

## Features

* Peer-to-peer file transfer using WebRTC
* No file storage on servers
* Room-based connection system
* Real-time connection establishment
* Progress tracking during file transfer
* Chunked file transmission for large files
* Modern glassmorphism user interface
* Cross-device compatibility
* Firebase-based signaling
* Automatic file download on receipt

## Technologies Used

### Frontend

* HTML5
* CSS3
* JavaScript (ES6 Modules)

### Backend Services

* Firebase Firestore

### Networking

* WebRTC DataChannels
* STUN Server (Google STUN)

## How It Works

1. User creates a room.
2. Room code is generated and shared.
3. Another user joins using the room code.
4. Firebase exchanges WebRTC signaling information.
5. Direct peer-to-peer connection is established.
6. Files are split into chunks.
7. Chunks are transferred through WebRTC DataChannels.
8. Receiver reconstructs and downloads the file.

## Project Structure

```text
PeerDrop/
│
├── index.html
├── room.html
│
├── css/
│   ├── style.css
│   └── room.css
│
├── js/
│   ├── firebase.js
│   ├── index.js
│   └── room.js
│
└── README.md
```

## Setup Instructions

### 1. Clone Repository

```bash
git clone <repository-url>
cd PeerDrop
```

### 2. Create Firebase Project

1. Open Firebase Console
2. Create a new project
3. Enable Firestore Database
4. Obtain Firebase configuration credentials

### 3. Configure Firebase

Update `firebase.js`:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "XXXX",
  appId: "XXXX"
};
```

### 4. Deploy

Deploy using:

* Netlify
* Firebase Hosting
* GitHub Pages
* Vercel

## Usage

### Create Room

1. Open PeerDrop
2. Click Create Room
3. Share the generated room code

### Join Room

1. Open PeerDrop
2. Enter room code
3. Click Join Room

### Transfer File

1. Select file
2. Click Send File
3. Receiver automatically downloads the file

## Advantages

* Direct peer-to-peer transfer
* No file upload to server
* Better privacy
* Reduced bandwidth costs
* Fast transfer speeds
* Works entirely in browser

## Limitations

* Requires both users to be online
* Depends on browser WebRTC support
* Large files may consume significant memory
* Connection quality depends on network conditions


```
```
