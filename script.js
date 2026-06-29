const form = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const togglePassword = document.getElementById('togglePassword');
const loginBtn = document.getElementById('loginBtn');
const btnLoader = document.getElementById('btnLoader');

// ── Toggle password visibility ──
togglePassword.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    togglePassword.querySelector('i').className = isPassword
        ? 'fa-solid fa-eye-slash'
        : 'fa-solid fa-eye';
});

// ── Validate email ──
function validateEmail(value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value) {
        return 'Email is required.';
    } else if (!emailRegex.test(value)) {
        return 'Please enter a valid email address.';
    }
    return '';
}

// ── Validate password ──
function validatePassword(value) {
    if (!value) {
        return 'Password is required.';
    } else if (value.length < 6) {
        return 'Password must be at least 6 characters.';
    }
    return '';
}

// ── Show / clear field error ──
function showError(input, errorEl, message) {
    errorEl.textContent = message;
    input.classList.toggle('input-error', !!message);
    input.classList.toggle('input-success', !message && input.value);
}

// ── Live validation on blur ──
emailInput.addEventListener('blur', () => {
    showError(emailInput, emailError, validateEmail(emailInput.value.trim()));
});

passwordInput.addEventListener('blur', () => {
    showError(passwordInput, passwordError, validatePassword(passwordInput.value));
});

// ── Clear error on input ──
emailInput.addEventListener('input', () => {
    if (emailError.textContent) {
        showError(emailInput, emailError, validateEmail(emailInput.value.trim()));
    }
});

passwordInput.addEventListener('input', () => {
    if (passwordError.textContent) {
        showError(passwordInput, passwordError, validatePassword(passwordInput.value));
    }
});

// ── Form submit ──
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const emailMsg = validateEmail(emailInput.value.trim());
    const passwordMsg = validatePassword(passwordInput.value);

    showError(emailInput, emailError, emailMsg);
    showError(passwordInput, passwordError, passwordMsg);

    if (emailMsg || passwordMsg) return;

    // Show loading state
    loginBtn.disabled = true;
    loginBtn.querySelector('.btn-text').textContent = 'Signing in...';
    btnLoader.style.display = 'inline-block';

    // Simulate API call (replace with your real fetch/axios call)
    setTimeout(() => {
        loginBtn.disabled = false;
        loginBtn.querySelector('.btn-text').textContent = 'Sign In';
        btnLoader.style.display = 'none';

        // On success — redirect or show message
        alert(`Welcome! Logged in as ${emailInput.value.trim()}`);

        // Save email if remember me is checked
        if (document.getElementById('remember').checked) {
            localStorage.setItem('rememberedEmail', emailInput.value.trim());
        } else {
            
        }

    }, 1800);
});



// ── Social login buttons ──
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const provider = btn.classList.contains('google') ? 'Google' : 'GitHub';
        alert(`${provider} login coming soon!`);
    });
});
document.querySelector('.btn-popup').addEventListener('click', () => {
    document.querySelector('.wrapper').scrollIntoView({ behavior: 'smooth' });
});