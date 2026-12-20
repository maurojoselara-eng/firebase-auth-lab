import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_PROJECT_ID.firebaseapp.com",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "TU_SENDER_ID",
  appId: "TU_APP_ID",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const loginForm = document.querySelector("#form-login");
const registroForm = document.querySelector("#form-registro");
const logoutButton = document.querySelector("#btn-logout");
const isDashboard = window.location.pathname.endsWith("/dashboard.html");

function showMessage(id, message) {
  const element = document.getElementById(id);
  if (element) element.textContent = message;
}

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    showMessage("mensaje-login", "");

    const email = document.querySelector("#email-login").value.trim();
    const password = document.querySelector("#password-login").value;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      window.location.assign("dashboard.html");
    } catch (error) {
      showMessage("mensaje-login", `No se pudo iniciar sesión: ${error.message}`);
    }
  });
}

if (registroForm) {
  registroForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    showMessage("mensaje-registro", "");

    const email = document.querySelector("#email-registro").value.trim();
    const password = document.querySelector("#password-registro").value;

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      window.location.assign("dashboard.html");
    } catch (error) {
      showMessage("mensaje-registro", `No se pudo crear la cuenta: ${error.message}`);
    }
  });
}

if (isDashboard) {
  const userInfo = document.querySelector("#usuario-info");

  onAuthStateChanged(auth, (user) => {
    if (user) {
      userInfo.textContent = `Bienvenido: ${user.email}`;
    } else {
      window.location.replace("index.html");
    }
  });

  logoutButton.addEventListener("click", async () => {
    logoutButton.disabled = true;
    showMessage("mensaje-dashboard", "");

    try {
      await signOut(auth);
      window.location.replace("index.html");
    } catch (error) {
      logoutButton.disabled = false;
      showMessage("mensaje-dashboard", `No se pudo cerrar sesión: ${error.message}`);
    }
  });
}
