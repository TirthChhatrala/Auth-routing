# 🔐 Auth Routing Project (React + Redux)

This project demonstrates a complete **Authentication System** using **React**, **React Router**, and **Redux Toolkit**, including:

- User Registration  
- User Login  
- Protected Routes  
- Forgot Password (Email verification → Password reset)  
- Redux State Management  
- LocalStorage-based user persistence  
- Global CSS styling  
- Clean folder structure  

---

## 🚀 Features

### ✅ **1. User Registration**
- User enters: **Name, Email, Password**
- Data stored in **localStorage**
- Validates empty fields

---

### ✅ **2. User Login**
- User logs in using **Email + Password**
- Redux stores logged-in user
- Invalid credentials show alerts
- Redirects to **Dashboard**

---

### ✅ **3. Protected Dashboard**
- Only visible to logged-in users
- Uses custom `ProtectedRoute` component
- Redirects automatically to login if unauthenticated

---

### ✅ **4. Forgot Password**
- Step 1 → User enters registered email  
- Step 2 → If email matches, show:  
  - New Password  
  - Confirm Password  
- Password updates in localStorage

---

### ✅ **5. Clean & Simple UI**
- One single `global.css`
- Proper spacing in navbar
- Responsive and readable layout

---

## 📁 Folder Structure

```
src/
│
├── components/
│ ├── Navbar.js
│ └── ProtectedRoute.js
│
├── pages/
│ ├── Home.js
│ ├── Register.js
│ ├── Login.js
│ ├── ForgotPassword.js
│ └── Dashboard.js
│
├── redux/
│ ├── store.js
│ └── authSlice.js
│
├── App.js
├── index.js
└── global.css
```
## 🛠️ Installation & Setup

### 1️⃣ **Clone the project**
```bash
git clone https://github.com/your-username/auth-routing.git
```
## 2️⃣ Go to project folder
```bash
cd auth-routing
```
## 3️⃣ Install dependencies
```bash
npm install
```
## 4️⃣ Start development server
```bash
npm start
```
## 🧪 Test Credentials

You can register a new user with:

Name: Any Name
Email: user@example.com
Password: 1234


After registration → login with the same email & password.

## 🔐 Technologies Used

React JS

Redux Toolkit

React Router DOM

JavaScript

LocalStorage

CSS

## ⚙️ Authentication Logic Overview
🔸 Registration

Stores user in:

localStorage["registeredUser"]

🔸 Login

Stores logged session in:

localStorage["loggedUser"]

🔸 ProtectedRoute

Checks if loggedUser exists → otherwise redirects to login.

🔸 Forgot Password

Updates the password in registeredUser.


📜 License

This project is open-source and available under the MIT License.