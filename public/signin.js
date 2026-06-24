 // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
  import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyCFQLNL4zxdQQMof7KvLmTz0q-gs_aqZ9Y",
    authDomain: "first-project-3af24.firebaseapp.com",
    projectId: "first-project-3af24",
    storageBucket: "first-project-3af24.firebasestorage.app",
    messagingSenderId: "281362367089",
    appId: "1:281362367089:web:07cd0d3636b33dd5f251d0"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);

  document.getElementById("signin").addEventListener("click", ()=>{
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let userInfo = {email, password}

    console.log(userInfo);
    
    signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;

    console.log(user);

    location.href = "dashboard.html"
    
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;

    console.log(error);
    
  });
  })