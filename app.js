import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
    getDatabase,
    ref,
    push,
    onChildAdded
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyAwDJ541YOQLdWTI73O4CfJkCOfu4h8OAo",
    authDomain: "love-887e7.firebaseapp.com",
    databaseURL: "https://love-887e7-default-rtdb.firebaseio.com",
    projectId: "love-887e7",
    storageBucket: "love-887e7.appspot.com",
    messagingSenderId: "69912050394",
    appId: "1:69912050394:web:7e316e087327df8e9cc3e3"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const chatRef = ref(db, "chat");

const input = document.getElementById("message");
const button = document.getElementById("sendBtn");
const chatBox = document.getElementById("chatBox");

button.addEventListener("click", sendMessage);

input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        sendMessage();
    }
});

function sendMessage() {

    const text = input.value.trim();

    if (!text) return;

    push(chatRef, {
        text: text,
        time: Date.now()
    });

    input.value = "";
}

onChildAdded(chatRef, (snapshot) => {

    const data = snapshot.val();

    const div = document.createElement("div");

    div.className = "message me";

    div.textContent = data.text;

    chatBox.appendChild(div);

    chatBox.scrollTop = chatBox.scrollHeight;

});