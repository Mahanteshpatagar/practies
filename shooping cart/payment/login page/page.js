const loginForm = document.getElementById('login-form');
const loginWrapper = document.getElementById('login-wrapper');
const successOverlay = document.getElementById('success-overlay');

loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    loginWrapper.classList.add('blurred');
    successOverlay.classList.add('active');

    setTimeout(() => {
        console.log("Redirecting to the user dashboard...");
       
    }, 2000);
});