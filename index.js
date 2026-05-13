
function showRegister(){
    document.getElementById("loginForm").classList.add("hidden");
    document.getElementById("registerForm").classList.remove("hidden");
}

function showLogin(){
    document.getElementById("registerForm").classList.add("hidden");
    document.getElementById("loginForm").classList.remove("hidden");
}


function register(){
    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;

    if(name=="" || email=="" || password==""){
        alert("Please fill all fields!");
        return;
    }

    localStorage.setItem("email", email);
    localStorage.setItem("password", password);

    alert("Registration Successful!");
    showLogin();
}


function login(){
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let storedEmail = localStorage.getItem("email");
    let storedPassword = localStorage.getItem("password");

    if(email === storedEmail && password === storedPassword){
        alert("Login Successful ✅");
    } else {
        alert("Invalid Email or Password ❌");
    }
}
