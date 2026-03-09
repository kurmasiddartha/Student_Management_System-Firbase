<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyCpjMYVMjM_-TF6O05HN86c8ZmdljlTb2o",
    authDomain: "student-management-syste-a2c75.firebaseapp.com",
    projectId: "student-management-syste-a2c75",
    storageBucket: "student-management-syste-a2c75.firebasestorage.app",
    messagingSenderId: "779868869659",
    appId: "1:779868869659:web:260cd6eb41f8bf3f3e94be",
    measurementId: "G-4W76SC4V1K"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>