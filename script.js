const formEl = document.getElementById('registration-form');
const usernameEl = document.getElementById('username');
const emailEl = document.getElementById('email');
const passwordEl = document.getElementById('password');
const confirmPasswordEl = document.getElementById('confirmPassword');

[usernameEl, emailEl, passwordEl, confirmPasswordEl].forEach((input) => {
  input.addEventListener('input', function () {
    validateField(input);
  });
});

formEl.addEventListener('submit', function (e) {
  e.preventDefault();
  const isRequiredValid = checkRequired([
    usernameEl,
    emailEl,
    passwordEl,
    confirmPasswordEl,
  ]);
  let isFormValid = isRequiredValid;

  if (isRequiredValid) {
    const isUsernameValid = checkLength(usernameEl, 3, 15);
    const isEmailValid = checkEmail(emailEl);
    const isPasswordValid = checkLength(passwordEl, 6, 25);
    const isPasswordMatch = checkPasswordMatch(passwordEl, confirmPasswordEl);

    isFormValid =
      isUsernameValid && isEmailValid && isPasswordValid && isPasswordMatch;
  }
  if (isFormValid) {
    alert('Registration Successfull');
    formEl.reset();
    document.querySelectorAll('.form-group').forEach((group) => {
      group.className = 'form-group';
    });
  }
});

function checkPasswordMatch(input1, input2) {
  if (input1.value !== input2.value) {
    showError(input2, 'Passwords do not match');
    return false;
  } else {
    showSuccess(input2);
    return true;
  }
}

function checkEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailRegex.test(email.value.trim())) {
    showSuccess(email);
    return true;
  } else {
    showError(email, 'Email is not valid');
    return false;
  }
}

function checkLength(input, min, max) {
  if (input.value.length < min) {
    showError(
      input,
      `${formatFieldName(input)} must be at least ${min} characters.`,
    );
    return false;
  } else if (input.value.length > max) {
    showError(
      input,
      `${formatFieldName(input)} must be less than ${max} characters.`,
    );
    return false;
  } else {
    showSuccess(input);
    return true;
  }
}

function checkRequired(inputArray) {
  let isValid = true;
  inputArray.forEach((input) => {
    if (input.value.trim() === '') {
      showError(input, `${formatFieldName(input)} is required`);
      isValid = false;
    } else {
      showSuccess(input);
    }
  });
  return isValid;
}

function formatFieldName(input) {
  return input.id.charAt(0).toUpperCase() + input.id.slice(1);
}

function showError(input, message) {
  const formGroup = input.parentElement;
  formGroup.className = 'form-group error';
  const small = formGroup.querySelector('small');
  small.innerText = message;
}

function showSuccess(input) {
  const formGroup = input.parentElement;
  formGroup.className = 'form-group success';
}

function validateField(input) {
  const id = input.id;
  const value = input.value.trim();

  if (value === '') {
    showError(input, `${formatFieldName(input)} is required`);
    return false;
  }

  if (id === 'username') {
    return checkLength(input, 3, 15);
  }

  if (id === 'email') {
    return checkEmail(input);
  }

  if (id === 'password') {
    return checkLength(input, 6, 25);
  }

  if (id === 'confirmPassword') {
    return checkPasswordMatch(passwordEl, confirmPasswordEl);
  }

  return true;
}
