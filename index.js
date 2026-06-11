import { db } from "./firebase.js";

import {
    doc,
    setDoc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

console.log(db);
const create=document.getElementById("create")
create.addEventListener("click", async () => {
    try {
        let roomCode;
        let exists = true;
         while (exists) {
            roomCode = Math.random()
                .toString(36)
                .substring(2, 8)
                .toUpperCase();
            const roomRef = doc(db, "rooms", roomCode);
            const roomSnap = await getDoc(roomRef);
            exists = roomSnap.exists();
        }
        await setDoc(doc(db, "rooms", roomCode), {
            createdAt: Date.now()
        });
       window.location.href =`room.html?room=${roomCode}&role=creator`;

    } catch (err) {
        console.error(err);
        alert("Failed to create room");
    }
});

const join=document.getElementById("join")
join.addEventListener("click", async () => {
    try {
        const roomCode = document
            .getElementById("join1")
            .value
            .trim()
            .toUpperCase();

        if (!roomCode) {
            alert("Enter Room Code");
            return;
        }

        const roomRef = doc(db, "rooms", roomCode);
        const roomSnap = await getDoc(roomRef);

        if (!roomSnap.exists()) {
            alert("Room Not Found");
            return;
        }

    window.location.href =`room.html?room=${roomCode}&role=joiner`;

    } catch (err) {
        console.error(err);
        alert("Error joining room");
    }
});