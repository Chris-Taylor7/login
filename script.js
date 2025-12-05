// SELECTORS
const form = document.getElementById('login-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const inputIcon = document.querySelector('.input_icon');
const passwordStrength = document.getElementById('password-strength');
const submitBtn = document.getElementById('submit-btn');

// IMAGES
const checkIcon = 'assets/check.png';
const uncheckIcon = 'assets/uncheck.png';

// STATE TRACKING
let isEmailValid = false;
let isPasswordValid = false;

// ------------------------------------
// PASSWORD LOGIC
// ------------------------------------

const rules = [
    { className: 'rule-case', pattern: /([a-z].*[A-Z])|([A-Z].*[a-z])/ },
    { className: 'rule-number', pattern: /\d/ },
    { className: 'rule-special', pattern: /[^a-zA-Z0-9]/ },
    { className: 'rule-length', pattern: /^.{8,}$/ }
];

// Toggle Visibility
inputIcon.addEventListener('click', (e) => {
    e.preventDefault();
    const isPassword = passwordInput.getAttribute('type') === 'password';
    passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
    inputIcon.setAttribute('src', isPassword ? 'assets/eye_off.png' : 'assets/eye.png');
});

// Password Input Listener
passwordInput.addEventListener('input', function () {
    checkStrength(passwordInput.value);
    validateForm(); // check if we can enable button
});

function checkStrength(password) {
    let strength = 0;

    rules.forEach(rule => {
        const li = document.querySelector(`.${rule.className}`);
        const img = li.querySelector('img');
        
        if (rule.pattern.test(password)) {
            img.src = checkIcon;
            strength++;
        } else {
            img.src = uncheckIcon;
        }
    });

    updateProgressBar(strength);
    
    // Only valid if all 4 rules are met
    isPasswordValid = (strength === 4);
}

function updateProgressBar(strength) {
    const total = rules.length;
    const percentage = (strength / total) * 100;

    passwordStrength.style.width = `${percentage}%`;
    passwordStrength.className = 'progress-bar';

    if (strength < 3) {
        passwordStrength.classList.add('progress-bar-danger');
    } else if (strength === 3) {
        passwordStrength.classList.add('progress-bar-warning');
    } else if (strength === 4) {
        passwordStrength.classList.add('progress-bar-success');
    }
}

// ------------------------------------
// EMAIL LOGIC
// ------------------------------------

// Simple Email Regex
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

emailInput.addEventListener('input', function () {
    const email = emailInput.value;
    
    if (email.match(emailPattern)) {
        isEmailValid = true;
        emailInput.classList.remove('input-error');
    } else {
        isEmailValid = false;
        // Optional: Only show red border if not empty
        if(email.length > 0) {
            emailInput.classList.add('input-error');
        } else {
            emailInput.classList.remove('input-error');
        }
    }
    validateForm();
});

// ------------------------------------
// FORM SUBMISSION
// ------------------------------------

function validateForm() {
    // Enable button only if both are valid
    if (isEmailValid && isPasswordValid) {
        submitBtn.removeAttribute('disabled');
    } else {
        submitBtn.setAttribute('disabled', 'true');
    }
}

form.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent page refresh
    
    if (isEmailValid && isPasswordValid) {
        alert("Login Successful! (Redirecting...)");
        // Here you would normally send data to your server
        // form.submit();
    }
});