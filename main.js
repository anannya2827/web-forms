document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Stop raw submission to complete verification sweep
    clearErrors();

    let isValid = true;

    // 1. Full Name Check
    const nameInput = document.getElementById('fullName');
    const nameError = document.getElementById('nameError');
    if (!nameInput.value.trim()) {
        showError(nameInput, nameError, "Full Name box cannot be left blank.");
        isValid = false;
    } else if (nameInput.value.trim().length < 3) {
        showError(nameInput, nameError, "Name must contain at least 3 characters.");
        isValid = false;
    }

    // 2. Email Box Verification
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim()) {
        showError(emailInput, emailError, "Email address input is required.");
        isValid = false;
    } else if (!emailRegex.test(emailInput.value.trim())) {
        showError(emailInput, emailError, "Please insert a valid formatting email structure.");
        isValid = false;
    }

    // 3. Phone Number Box verification
    const phoneInput = document.getElementById('phone');
    const phoneError = document.getElementById('phoneError');
    const phoneRegex = /^[0-9]{10,12}$/;
    if (!phoneInput.value.trim()) {
        showError(phoneInput, phoneError, "Phone number box must be filled.");
        isValid = false;
    } else if (!phoneRegex.test(phoneInput.value.trim())) {
        showError(phoneInput, phoneError, "Must contain between 10 to 12 simple digits.");
        isValid = false;
    }

    // 4. Date of Birth Box Check
    const dobInput = document.getElementById('dob');
    const dobError = document.getElementById('dobError');
    if (!dobInput.value) {
        showError(dobInput, dobError, "Please specify your selection date of birth.");
        isValid = false;
    }

    // 5. Experience/Skill Input Box Field check
    const expInput = document.getElementById('experience');
    const expError = document.getElementById('expError');
    const expVal = parseInt(expInput.value, 10);
    if (!expInput.value) {
        showError(expInput, expError, "Skill level index box cannot be empty.");
        isValid = false;
    } else if (isNaN(expVal) || expVal < 1 || expVal > 10) {
        showError(expInput, expError, "Must be a scale value range from 1 to 10.");
        isValid = false;
    }

    // 6. Security Password Box Verification
    const passwordInput = document.getElementById('password');
    const passwordError = document.getElementById('passwordError');
    if (!passwordInput.value) {
        showError(passwordInput, passwordError, "Password security box must be filled.");
        isValid = false;
    } else if (passwordInput.value.length < 8) {
        showError(passwordInput, passwordError, "Password parameters require minimum 8 characters.");
        isValid = false;
    }

    // 7. Conditions Checkbox Wrapper Check
    const termsInput = document.getElementById('terms');
    const termsError = document.getElementById('termsError');
    const customCheckEl = document.querySelector('.custom-checkbox');
    if (!termsInput.checked) {
        showError(customCheckEl, termsError, "You must check agreement to progress.");
        isValid = false;
    }

    // Output sequence if everything checks out perfectly
    if (isValid) {
        const successBox = document.getElementById('successMessage');
        successBox.classList.remove('hidden');
        
        // Wipe all inputs clean for subsequent fresh actions
        document.getElementById('registrationForm').reset();
        document.getElementById('hoursVal').value = "10"; 
        
        // Automatically hide notification bar after 4 seconds
        setTimeout(() => {
            successBox.classList.add('hidden');
        }, 4000);
    }
});

function showError(inputElement, errorElement, message) {
    inputElement.classList.add('invalid');
    errorElement.textContent = message;
}

function clearErrors() {
    document.querySelectorAll('.error-text').forEach(msg => msg.textContent = '');
    document.querySelectorAll('input, .custom-checkbox').forEach(el => el.classList.remove('invalid'));
}