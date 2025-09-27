function signup() {
    const email = document.getElementById("signup-email").value.trim();
    const password = document.getElementById("signup-password").value;
    const signupMsg = document.getElementById("signup-msg");
  
    if (!email || !password) {
      signupMsg.innerText = "❌ Please enter email and password.";
      return;
    }
  
    if (localStorage.getItem(email)) {
      signupMsg.innerText = "❌ Email already signed up.";
      return;
    }
  
   
    localStorage.setItem(email, password);
  
    // Clear message
    signupMsg.innerText = "";
  
    // Hide sign-up form
    document.getElementById("signup-box").classList.add("hidden");
  
    // Show login form
    document.getElementById("login-box").classList.remove("hidden");
  }
  
  function login() {
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;
    const loginMsg = document.getElementById("login-msg");
  
    const savedPassword = localStorage.getItem(email);
  
    if (!savedPassword) {
      loginMsg.innerText = "❌ Email not registered.";
    } else if (savedPassword !== password) {
      loginMsg.innerText = "❌ Incorrect password.";
    } else {
      loginMsg.innerText = "✅ Login successful!";
    }
  }
  