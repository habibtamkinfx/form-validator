# 🧾 Form Validation (Vanilla JavaScript)

A clean **Form Validation project** built with **Vanilla JavaScript** using real-time validation and structured validation functions.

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

This project uses **function-based validation system**:

Each input is validated using dedicated functions:

- `checkRequired()` → checks empty fields
- `checkLength()` → checks min & max length
- `checkEmail()` → validates email format
- `checkPasswordMatch()` → compares passwords
- `validateField()` → handles real-time validation

---

## ⚙️ How It Works

### 🔹 1. Real-time validation

Each input listens to `input` event:

```id="rt1"
input.addEventListener('input', function () {
  validateField(input);
});
```

👉 When user types → validation runs instantly

---

### 🔹 2. Submit validation flow

```id="rt2"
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
6. If all valid → show success

---

### 🔹 3. UI Feedback System

- `showError()` → adds `.error` class + message
- `showSuccess()` → adds `.success` class

```id="rt3"
formGroup.className = 'form-group error';
formGroup.className = 'form-group success';
```

---

## 📁 Project Structure

```id="rt4"
project/
│
├── index.html
├── style.css
└── script.js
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
- Real-time UX

---

## ⚙️ Run Locally

```id="rt5"
git clone https://github.com/habibtamkinfx/form-validation.git
cd form-validation
open index.html
```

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

- ⭐ Star the repo
- 🍴 Fork it
- 🛠️ Improve it

---
