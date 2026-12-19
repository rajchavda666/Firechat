import { auth, db } from "./firebase.js";

import {
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

import {
    collection,
    addDoc,
    query,
    orderBy,
    onSnapshot,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

// =================================
// FIRECHAT CONFIGURATION
// =================================

// બંને users ના registered emails અહીં મૂકો.
const allowedEmails = [
    "fireshreyas6@gmail.com",
    "rajchavda3540@gmail.com"
];

// =================================
// LOGIN SYSTEM
// =================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const errorMessage = document.getElementById("errorMessage");

        try {
            if (!allowedEmails.includes(email.toLowerCase())) {
                throw new Error("This account is not allowed.");
            }

            await signInWithEmailAndPassword(auth, email, password);

            window.location.href = "chat.html";

        } catch (error) {
            errorMessage.textContent = error.message;
        }
    });
}

// =================================
// AUTHENTICATION CHECK
// =================================

onAuthStateChanged(auth, (user) => {

    const isChatPage = document.getElementById("messagesArea");
    const isProfilePage = document.getElementById("profileName");

    if (user) {

        if (!allowedEmails.includes(user.email.toLowerCase())) {
            signOut(auth);
            return;
        }

        if (isChatPage) {
            loadMessages();
        }

        if (isProfilePage) {
            document.getElementById("profileName").textContent =
                user.displayName || user.email;

            document.getElementById("profileEmail").textContent =
                user.email;

            document.getElementById("displayName").textContent =
                user.displayName || user.email;

            document.getElementById("displayEmail").textContent =
                user.email;
        }

    } else {

        if (isChatPage || isProfilePage) {
            window.location.href = "index.html";
        }
    }
});

// =================================
// LOGOUT SYSTEM
// =================================

async function logout() {
    try {
        await signOut(auth);
        window.location.href = "index.html";
    } catch (error) {
        alert("Logout failed: " + error.message);
    }
}

const logoutBtn = document.getElementById("logoutBtn");
const profileLogoutBtn = document.getElementById("profileLogoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", logout);
}

if (profileLogoutBtn) {
    profileLogoutBtn.addEventListener("click", logout);
}

// =================================
// SEND MESSAGE
// =================================

const messageForm = document.getElementById("messageForm");

if (messageForm) {

    messageForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const user = auth.currentUser;
        const input = document.getElementById("messageInput");

        const message = input.value.trim();

        if (!user || !message) return;

        if (!allowedEmails.includes(user.email.toLowerCase())) {
            alert("Not authorized.");
            return;
        }

        try {
            await addDoc(collection(db, "messages"), {
                text: message,
                sender: user.uid,
                senderEmail: user.email,
                createdAt: serverTimestamp()
            });

            input.value = "";

        } catch (error) {
            alert("Message failed: " + error.message);
        }
    });
}

// =================================
// RECEIVE REAL-TIME MESSAGES
// =================================

function loadMessages() {

    const messagesArea = document.getElementById("messagesArea");

    const messagesQuery = query(
        collection(db, "messages"),
        orderBy("createdAt", "asc")
    );

    onSnapshot(messagesQuery, (snapshot) => {

        messagesArea.innerHTML = "";

        snapshot.forEach((doc) => {

            const data = doc.data();

            const messageDiv = document.createElement("div");

            const currentUser = auth.currentUser;

            messageDiv.className =
                data.sender === currentUser.uid
                    ? "message sent"
                    : "message received";

            const text = document.createElement("div");
            text.textContent = data.text;

            const time = document.createElement("small");

            time.textContent = data.createdAt
                ? data.createdAt.toDate().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit"
                })
                : "Sending...";

            messageDiv.appendChild(text);
            messageDiv.appendChild(time);

            messagesArea.appendChild(messageDiv);
        });

        messagesArea.scrollTop = messagesArea.scrollHeight;

    }, (error) => {
        console.error("Chat error:", error);
    });
}