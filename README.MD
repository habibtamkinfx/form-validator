# 🧾 Form Validation (Vanilla JavaScript)

![Status](https://img.shields.io/badge/status-active-success)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-yellow)
![License](https://img.shields.io/badge/license-MIT-blue)

A simple and interactive form validation project built using **Vanilla JavaScript**.
It includes real-time validation, user-friendly error messages, and clean UI feedback for a better user experience.

---

## 🌐 Live Demo

👉 Coming Soon...

---

## 📸 Preview

![App Preview](./assets/preview.png)

---

## 🚀 Features

- ⚡ Real-time validation (on input typing)
- 📌 Required field validation
- 👤 Username validation (3–15 characters)
- 📧 Email validation using Regex
- 🔐 Password validation (6–25 characters)
- 🔁 Confirm password matching
- 🎨 UI feedback (error & success states)

---

## 🧠 Validation Logic

The validation system is built using reusable functions:

- `checkRequired()` → Validates empty fields
- `checkLength()` → Ensures min/max character limits
- `checkEmail()` → Validates email format using Regex
- `checkPasswordMatch()` → Ensures passwords match
- `validateField()` → Handles real-time validation logic

---

## ⚙️ How It Works

### 🔹 1. Real-time validation

Each input listens to the `input` event:

```js
input.addEventListener('input', function () {
  validateField(input);
});
```

👉 When the user types, validation runs instantly.

---

### 🔹 2. Submit validation flow

```js
form.addEventListener('submit', function (e) {
  e.preventDefault();
});
```

Validation steps:

1. Check required fields
2. Validate username length
3. Validate email format
4. Validate password length
5. Check password match
6. If all valid → show success message

---

### 🔹 3. UI Feedback System

- `showError()` → Adds `.error` class and shows message
- `showSuccess()` → Adds `.success` class

```js
formGroup.className = 'form-group error';
formGroup.className = 'form-group success';
```

---

## 📁 Project Structure

```bash
project/
│
├── index.html
├── style.css
├── script.js
└── assets/
    └── preview.png
```

---

## 🛠️ Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES6)

---

## 📈 Key Concepts

- DOM Manipulation
- Event Handling (`input`, `submit`)
- Form Validation Logic
- Clean Function-based Structure
- Real-time User Experience (UX)

---

## ⚙️ Run Locally

```bash
git clone https://github.com/habibtamkinfx/form-validation.git
cd form-validation
```

👉 Open `index.html` in your browser

---

## 🔮 Future Improvements

- ⛔ Disable submit button until form is valid
- 👁️ Show validation only after user interaction (touched)
- 🔒 Password strength indicator
- ⚛️ Convert to React

---

## 👨‍💻 Author

**Habibullah Tamkin**

---

## ⭐ Support

If you like this project:

- ⭐ Star the repository
- 🍴 Fork it
- 🛠️ Improve it

---
