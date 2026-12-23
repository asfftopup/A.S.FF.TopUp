try {
      const { initializeApp } = await import("https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js");
      const { getAnalytics } = await import("https://www.gstatic.com/firebasejs/11.0.2/firebase-analytics.js");

      const firebaseConfig = {
        apiKey: "AIzaSyCE-FEVFOaGRaDHSk-Wz9v5q3D5Ma6weFA",
        authDomain: "as-ff-topup.firebaseapp.com",
        projectId: "as-ff-topup",
        storageBucket: "as-ff-topup.firebasestorage.app",
        messagingSenderId: "22387329816",
        appId: "1:22387329816:web:0a61675d74cade0d7fac6d",
        measurementId: "G-RXBG2THFP6"
      };

      const app = initializeApp(firebaseConfig);
      if (window.location.protocol !== "file:") {
        getAnalytics(app);
      }
    } catch (e) {
      console.warn("Firebase optional analytics skipped:", e);
    }
