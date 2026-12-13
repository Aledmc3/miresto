// ============================================================
//  CONFIGURACIÓN GLOBAL
// ============================================================

window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyA604UCiGxuusNw0HmkdanZfyQoIOytjFs",
  authDomain: "miresto-da7d2.firebaseapp.com",
  databaseURL: "https://miresto-da7d2-default-rtdb.firebaseio.com",
  projectId: "miresto-da7d2",
  storageBucket: "miresto-da7d2.firebasestorage.app",
  messagingSenderId: "540414423137",
  appId: "1:540414423137:web:78d9719d500a751f383a20",
  measurementId: "G-PVE7J54T79"
};

// OPCIONAL: subida de fotos a Cloudinary (recomendado, gratis).
// Si lo dejás vacío, las fotos se comprimen y se guardan como base64.
// Si lo configurás, se suben a Cloudinary y queda una URL corta y rápida.
window.CLOUDINARY = {
  cloudName: "",       // ej: "dxyz123"
  uploadPreset: ""     // ej: "mi_resto"
};

window.LOCAL_DEFAULT = "demo";