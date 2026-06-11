import { db } from "./firebase.js";

import {
    doc,
    getDoc,
    updateDoc,
    onSnapshot,
    collection,
    addDoc
}
from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";


const progressBar=document.getElementById( "progressBar");
const params=new URLSearchParams(window.location.search);
const roomCode=params.get("room");
const role=params.get("role");
const roomHeading=document.getElementById("roomid");
const status=document.getElementById("status");
const sendBtn =document.getElementById("sendBtn");
sendBtn.disabled = true;
const fileInput = document.getElementById("fileInput");
fileInput.addEventListener(
    "change",
    () => {

        if (fileInput.files.length > 0) {
            sendBtn.disabled = false;
        }

    }
);
const roomRef = doc(db, "rooms", roomCode);

const roomSnap = await getDoc(roomRef);

if (!roomSnap.exists()) {
    alert("Room does not exist");
    window.location.href = "index.html";
}
roomHeading.textContent = `Room: ${roomCode}`;
if (role === "creator") {
    status.textContent = "You created the room";
}
else if (role === "joiner") {
    status.textContent = "You joined the room";
}
const peerConnection = new RTCPeerConnection({
    iceServers: [
        {
            urls: "stun:stun.l.google.com:19302"
        }
    ]
});
let dataChannel;

if (role === "creator") {

    dataChannel =
        peerConnection.createDataChannel(
            "fileTransfer"
        );

    setupDataChannel();

}
else {

    peerConnection.ondatachannel =
        (event) => {

            dataChannel =
                event.channel;

            setupDataChannel();

        };

}
if (role === "creator") {

    const offer =
        await peerConnection.createOffer();

    await peerConnection.setLocalDescription(
        offer
    );

    await updateDoc(roomRef, {
        offer: {
            type: offer.type,
            sdp: offer.sdp
        }
    });

}

if (role==="creator") {

    onSnapshot(
        roomRef,
        async (snapshot) => {
        const data =snapshot.data();
            if (
                data?.answer &&
                !peerConnection
                .currentRemoteDescription
            ) {

                await peerConnection
                .setRemoteDescription(
                    data.answer
                );

            }

        }
    );

}
if (role==="joiner") {

    onSnapshot(
        roomRef,
        async (snapshot) => {
            const data = snapshot.data();

            if (
                data?.offer &&
                !peerConnection.currentRemoteDescription
            ) {

                await peerConnection
                    .setRemoteDescription(
                        data.offer
                    );

                const answer =
                    await peerConnection
                    .createAnswer();

                await peerConnection
                    .setLocalDescription(
                        answer
                    );

                await updateDoc(roomRef, {
                    answer: {
                        type: answer.type,
                        sdp: answer.sdp
                    }
                });

            }

        }
    );

}
const creatorCandidates =
    collection(
        db,
        "rooms",
        roomCode,
        "creatorCandidates"
    );

const joinerCandidates =
    collection(
        db,
        "rooms",
        roomCode,
        "joinerCandidates"
    );

peerConnection.addEventListener(
    "icecandidate",
    async (event) => {

        if (!event.candidate) return;

        if (role === "creator") {

            await addDoc(
                creatorCandidates,
                event.candidate.toJSON()
            );

        } else {

            await addDoc(
                joinerCandidates,
                event.candidate.toJSON()
            );

        }

    }
);
function setupDataChannel() {

dataChannel.addEventListener(
    "open",
    () => {

        status.textContent =
            "Connected";

        sendBtn.disabled = false;

    }
);
    dataChannel.addEventListener(
        "close",
        () => {


        }
    );

    dataChannel.addEventListener(
        "message",
        handleIncomingFile
    );

}
onSnapshot(
    creatorCandidates,
    (snapshot) => {
        snapshot.docChanges().forEach(
            async (change) => {

                if (
                    change.type === "added" &&
                    role === "joiner"
                ) {

                    try {

                        await peerConnection.addIceCandidate(
                            change.doc.data()
                        );

                    }
                    catch (err) {

                        console.error(
                            "ICE Error:",
                            err
                        );

                    }

                }

            }
        );
    }
);

onSnapshot(
    joinerCandidates,
    (snapshot) => {
        snapshot.docChanges().forEach(
            async (change) => {

                if (
                    change.type === "added" &&
                    role === "creator"
                ) {

                 try {

    await peerConnection.addIceCandidate(
        change.doc.data()
    );

}
catch (err) {

    console.error(
        "ICE Error:",
        err
    );

}
                }

            }
        );
    }
);


sendBtn.addEventListener(
    "click",
    () => {
        if (
    !dataChannel ||
    dataChannel.readyState !== "open"
) {

    alert(
        "Peer is not connected yet"
    );

    return;

}

        const file =
            fileInput.files[0];

        if (!file) return;

        const reader =
            new FileReader();

reader.onload = () => {

    const buffer = reader.result;
    let sentBytes = 0;

    dataChannel.send(
        JSON.stringify({
            type: "fileInfo",
            name: file.name,
            size: file.size
        })
    );

    const chunkSize = 16000;

    let offset = 0;

function sendChunk() {

    while (
        dataChannel.bufferedAmount <
        65536 &&
        offset < buffer.byteLength
    ) {

        dataChannel.send(
            buffer.slice(
                offset,
                offset + chunkSize
            )
        );

        const currentChunkSize =
    Math.min(chunkSize,buffer.byteLength-offset);

offset += currentChunkSize;

sentBytes += currentChunkSize;

progressBar.value =
    Math.floor(
        (sentBytes /
        buffer.byteLength) * 100
    );

    }

    if (
        offset < buffer.byteLength
    ) {

        setTimeout(
            sendChunk,
            10
        );

    }
    else {

        dataChannel.send(
            JSON.stringify({
                type: "fileEnd"
            })
        );

alert(
    "File sent successfully!"
);

    }

}

sendChunk();


};
        console.log(
    "Sending file:",
    file.name,
    file.size
);

        reader.readAsArrayBuffer(
            file
        );

    }
);
let incomingFileInfo = null;
let incomingChunks = [];
let receivedBytes = 0;
function handleIncomingFile(event) {

    if (typeof event.data === "string") {

        try {

            const msg = JSON.parse(
                event.data
            );

            if (
                msg.type === "fileInfo"
            ) {

                incomingFileInfo =
                    msg;

                incomingChunks = [];

                return;

            }

            if (
                msg.type === "fileEnd"
            ) {

                const blob =
                    new Blob(
                        incomingChunks
                    );

                const url=URL.createObjectURL( blob);
                const a=document.createElement("a");
                a.href = url;
                a.download =incomingFileInfo.name;
                document.body.appendChild(a);
                a.click();
                a.remove();

                URL.revokeObjectURL(
                    url
                );

      alert("File received successfully!");

                return;

            }

        }
        catch {}

        return;

    }

incomingChunks.push(
    event.data
);

receivedBytes+=event.data.byteLength;
progressBar.value=Math.floor((receivedBytes/incomingFileInfo.size)*100);

}