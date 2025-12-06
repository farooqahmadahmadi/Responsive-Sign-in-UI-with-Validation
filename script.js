// script.js — client-side validation and dynamic behaviors for the login form
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('loginForm');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const submitBtn = document.getElementById('submitBtn');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  const formMessage = document.getElementById('formMessage');
  const toggle = document.getElementById('togglePassword');

  // Simple email regexp — good for demo (not RFC-perfect)
  const emailRE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showError(input, el, message) {
    input.setAttribute('aria-invalid', 'true');
    el.textContent = message;
  }

  function clearError(input, el) {
    input.removeAttribute('aria-invalid');
    el.textContent = '';
  }

  function validateEmail() {
    const v = email.value.trim();
    if (!v) {
      showError(email, emailError, 'Email is required');
      return false;
    }
    if (!emailRE.test(v)) {
      showError(email, emailError, 'Enter a valid email address');
      return false;
    }
    clearError(email, emailError);
    return true;
  }

  function validatePassword() {
    const v = password.value;
    if (!v) {
      showError(password, passwordError, 'Password is required');
      return false;
    }
    if (v.length < 6) {
      showError(password, passwordError, 'Password must be at least 6 characters');
      return false;
    }
    clearError(password, passwordError);
    return true;
  }

  // Live validation
  email.addEventListener('input', validateEmail);
  password.addEventListener('input', validatePassword);

  // Toggle password visibility
  toggle.addEventListener('click', function () {
    const showing = password.type === 'text';
    password.type = showing ? 'password' : 'text';
    toggle.setAttribute('aria-pressed', (!showing).toString());
    toggle.textContent = showing ? 'Show' : 'Hide';
    // keep focus on the input for convenience
    password.focus();
  });

  // Form submit handling — simulate network action and show accessible messages
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    formMessage.className = 'form-message';
    const okEmail = validateEmail();
    const okPassword = validatePassword();
    if (!okEmail || !okPassword) {
      // show a short error state on the form
      formMessage.classList.add('error');
      formMessage.textContent = 'Please fix the highlighted fields.';
      // small shake effect
      form.classList.remove('shake');
      // reflow to restart animation
      void form.offsetWidth;
      form.classList.add('shake');
      return;
    }

    // All good — simulate submit
    submitBtn.disabled = true;
    submitBtn.textContent = 'Signing in...';
    formMessage.classList.add('success');
    formMessage.textContent = 'Signing in — please wait.';

    // Simulate async request
    setTimeout(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Sign in';
      formMessage.classList.remove('success');
      formMessage.textContent = '';

      // For demo, show a success banner and clear sensitive fields
      formMessage.classList.add('success');
      formMessage.textContent = 'Welcome back — you have been signed in (demo).';
      password.value = '';
      clearError(password, passwordError);
      // keep email to mimic remember-me behavior
    }, 900);
  });
});
