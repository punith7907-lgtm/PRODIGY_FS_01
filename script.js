const API = "http://localhost:3000";
let isLogin = true;

// Toast Notification System
function showToast(title, message, type = "info") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;

    let iconSvg = "";
    if (type === "success") {
        iconSvg = `<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;
    } else if (type === "error") {
        iconSvg = `<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`;
    } else if (type === "warning") {
        iconSvg = `<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`;
    } else {
        iconSvg = `<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;
    }

    toast.innerHTML = `
        <div class="toast-icon">${iconSvg}</div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-msg">${message}</div>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
    `;

    container.appendChild(toast);

    // Auto dismiss after 3 seconds
    setTimeout(() => {
        if (toast.parentNode) {
            toast.style.animation = "toastOut 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards";
            setTimeout(() => {
                if (toast.parentNode) toast.remove();
            }, 300);
        }
    }, 3000);
}

// Password Visibility Toggle
function togglePasswordVisibility() {
    const passInput = document.getElementById("pass");
    const toggleBtn = document.getElementById("toggle-password-btn");
    
    if (!passInput) return;

    if (passInput.type === "password") {
        passInput.type = "text";
        toggleBtn.innerHTML = `<svg id="eye-icon" viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`;
    } else {
        passInput.type = "password";
        toggleBtn.innerHTML = `<svg id="eye-icon" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
    }
}

// Password Strength Checker Logic
function analyzePasswordStrength(password) {
    let score = 0;
    if (!password) return { score: 0, label: "empty", color: "transparent" };

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    let label = "weak";
    let color = "var(--error-color)";
    let width = "25%";

    switch(score) {
        case 1:
            label = "weak";
            color = "var(--error-color)";
            width = "25%";
            break;
        case 2:
            label = "fair";
            color = "var(--warning-color)";
            width = "50%";
            break;
        case 3:
            label = "strong";
            color = "var(--primary-color)";
            width = "75%";
            break;
        case 4:
            label = "excellent";
            color = "var(--success-color)";
            width = "100%";
            break;
    }

    return { score, label, color, width };
}

const passField = document.getElementById("pass");
if (passField) {
    passField.addEventListener("input", (e) => {
        if (isLogin) return; // Only analyze strength during registration

        const strength = analyzePasswordStrength(e.target.value);
        const container = document.getElementById("strength-container");
        const bar = document.getElementById("strength-bar");
        const label = document.getElementById("strength-label");

        if (e.target.value.length > 0) {
            container.style.display = "block";
            bar.style.width = strength.width;
            bar.style.backgroundColor = strength.color;
            label.innerText = strength.label;
            label.style.color = strength.color;
        } else {
            container.style.display = "none";
        }
    });
}

// Toggle between Login & Register Forms
function toggleForm() {
    isLogin = !isLogin;
    
    const card = document.getElementById("auth-card");
    const title = document.getElementById("title");
    const subtitle = document.getElementById("subtitle");
    const btnText = document.getElementById("btn-text");
    const toggleText = document.getElementById("toggleText");
    const toggleLink = document.getElementById("toggleLink");
    const strengthContainer = document.getElementById("strength-container");
    const passInput = document.getElementById("pass");
    const userInput = document.getElementById("user");
    const authIcon = document.getElementById("auth-icon");

    // Clear inputs and hiding password
    userInput.value = "";
    passInput.value = "";
    if (passInput.type === "text") {
        togglePasswordVisibility();
    }

    // Add card flip effect or quick transition
    card.style.opacity = "0.5";
    card.style.transform = "translateY(10px)";

    setTimeout(() => {
        if (isLogin) {
            title.innerText = "Welcome Back";
            subtitle.innerText = "Log in to manage your secure dashboard";
            btnText.innerText = "Log In";
            toggleText.innerText = "Don't have an account?";
            toggleLink.innerText = "Register";
            strengthContainer.style.display = "none";
            
            // Shield Lock Icon
            authIcon.innerHTML = `
                <svg viewBox="0 0 24 24" width="32" height="32" stroke="#6366f1" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  <rect x="9" y="11" width="6" height="5" rx="1"></rect>
                  <path d="M12 11V9a2 2 0 0 0-4 0v2"></path>
                </svg>
            `;
        } else {
            title.innerText = "Create Account";
            subtitle.innerText = "Sign up for a secure authentication account";
            btnText.innerText = "Register";
            toggleText.innerText = "Already have an account?";
            toggleLink.innerText = "Log In";
            
            // Shield Star Icon
            authIcon.innerHTML = `
                <svg viewBox="0 0 24 24" width="32" height="32" stroke="#ec4899" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  <polygon points="12 11 13.5 13 16 13 14 14.5 15 17 12 15.5 9 17 10 14.5 8 13 10.5 13 12 11"></polygon>
                </svg>
            `;
        }
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
    }, 200);
}

// Submit Form (Register/Login)
async function submitForm() {
    const username = document.getElementById("user").value.trim();
    const pass = document.getElementById("pass").value;
    const submitBtn = document.getElementById("submitBtn");
    const spinner = document.getElementById("spinner");
    const btnText = document.getElementById("btn-text");

    if (!username || !pass) {
        showToast("Missing Fields", "Please enter both username and password.", "warning");
        return;
    }

    if (!isLogin && pass.length < 6) {
        showToast("Weak Password", "Password must be at least 6 characters.", "warning");
        return;
    }

    const endpoint = isLogin ? "/login" : "/register";
    
    // Set loading state
    submitBtn.disabled = true;
    spinner.style.display = "block";
    btnText.style.opacity = "0.7";

    try {
        const res = await fetch(API + endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password: pass })
        });
        
        const data = await res.json();
        
        if (!res.ok) {
            showToast("Error", data.message || "An authentication error occurred.", "error");
            submitBtn.disabled = false;
            spinner.style.display = "none";
            btnText.style.opacity = "1";
            return;
        }

        if (isLogin) {
            showToast("Login Successful", "Redirecting to your dashboard...", "success");
            localStorage.setItem("token", data.token);
            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 800);
        } else {
            showToast("Success", "Account created successfully! Please log in.", "success");
            toggleForm();
            submitBtn.disabled = false;
            spinner.style.display = "none";
            btnText.style.opacity = "1";
        }
    } catch (error) {
        console.warn("Server connection failed, switching to local simulation...", error);
        handleLocalSimulation(username, pass, endpoint, submitBtn, spinner, btnText);
    }
}

// Helper for robust UTF-8 safe base64 encoding
function safeBtoa(str) {
    try {
        return btoa(encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, function(match, p1) {
            return String.fromCharCode(parseInt(p1, 16));
        }));
    } catch (e) {
        return btoa(str);
    }
}

// Local simulation fallback database logic
function handleLocalSimulation(username, pass, endpoint, submitBtn, spinner, btnText) {
    // Pre-populate default users if mock_users is empty
    let mockUsers = JSON.parse(localStorage.getItem("mock_users"));
    if (!mockUsers || !Array.isArray(mockUsers) || mockUsers.length === 0) {
        mockUsers = [
            { username: "admin", password: "admin123", role: "admin" },
            { username: "user", password: "user123", role: "user" }
        ];
        localStorage.setItem("mock_users", JSON.stringify(mockUsers));
    }

    if (endpoint === "/register") {
        const exists = mockUsers.find(u => u.username.toLowerCase() === username.toLowerCase());
        if (exists) {
            showToast("Error", "User already exists (Simulated Mode)", "error");
            resetLoadingState(submitBtn, spinner, btnText);
            return;
        }

        mockUsers.push({ username, password: pass, role: "user" });
        localStorage.setItem("mock_users", JSON.stringify(mockUsers));
        
        showToast("Success (Local Mode)", "Account created locally! Please log in.", "success");
        toggleForm();
        resetLoadingState(submitBtn, spinner, btnText);
    } else if (endpoint === "/login") {
        const user = mockUsers.find(u => u.username.toLowerCase() === username.toLowerCase() && u.password === pass);
        if (!user) {
            showToast("Error", "Invalid credentials (Simulated Mode)", "error");
            resetLoadingState(submitBtn, spinner, btnText);
            return;
        }

        const mockToken = generateMockJWT(user.username, user.role || "user");
        localStorage.setItem("token", mockToken);

        showToast("Login Successful", `Welcome ${user.username} (Local Mode)`, "success");
        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 800);
    }
}

function resetLoadingState(submitBtn, spinner, btnText) {
    submitBtn.disabled = false;
    spinner.style.display = "none";
    btnText.style.opacity = "1";
}

function generateMockJWT(username, role) {
    const header = safeBtoa(JSON.stringify({ alg: "HS256", typ: "JWT" })).replace(/=+$/, "");
    const payload = safeBtoa(JSON.stringify({ username, role, exp: Math.floor(Date.now() / 1000) + 3600 })).replace(/=+$/, "");
    const signature = "mocksignature";
    return `${header}.${payload}.${signature}`;
}

// Dark/Light Theme Switching
function toggleTheme() {
    const body = document.body;
    body.classList.toggle("light-mode");
    const isLight = body.classList.contains("light-mode");
    localStorage.setItem("theme", isLight ? "light" : "dark");
}

function initTheme() {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
    } else {
        document.body.classList.remove("light-mode");
    }
}

// Initialize theme on load
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
});
