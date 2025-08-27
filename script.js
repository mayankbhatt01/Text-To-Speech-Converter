

document.addEventListener("DOMContentLoaded", function() {
    const speakButton = document.getElementById("speak-button");
    const textInput = document.getElementById("text-input");
    const logoutButton = document.getElementById("logout-button");

  
    function speak(text) {
        const msg = new SpeechSynthesisUtterance(text);
        window.speechSynthesis.speak(msg);
    }

    if (speakButton) {
        speakButton.addEventListener("click", () => {
            const text = textInput.value;
            if (text) {
                speak(text);
            }
        });
    }

  
    function saveUser(username, password) {
        localStorage.setItem(username, password);
    }

    function getUser(username) {
        return localStorage.getItem(username);
    }

    function login(username, password) {
        const storedPassword = getUser(username);
        if (storedPassword && storedPassword === password) {
            localStorage.setItem('loggedInUser', username);
            window.location.href = 'index.html';
        } else {
            alert('Invalid username or password');
        }
    }

    function signup(username, password) {
        if (getUser(username)) {
            alert('Username already exists');
        } else {
            saveUser(username, password);
            alert('Signup successful');
            window.location.href = 'login.html';
        }
    }

    function checkLogin() {
        if (!localStorage.getItem('loggedInUser')) {
            window.location.href = 'login.html';
        }
    }

    function logout() {
        localStorage.removeItem('loggedInUser');
        window.location.href = 'login.html';
    }

   
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('login-username').value;
            const password = document.getElementById('login-password').value;
            login(username, password);
        });
    }

    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('signup-username').value;
            const password = document.getElementById('signup-password').value;
            signup(username, password);
        });
    }

   
    if (logoutButton) {
        logoutButton.addEventListener('click', logout);
        checkLogin();
    }
});
