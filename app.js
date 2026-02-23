function handleSignup(event) {
    event.preventDefault(); // Prevent the form from submitting the traditional way

    const fname = document.getElementById('fname').value;
    const lname = document.getElementById('lname').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Get existing users from localStorage, or initialize an empty array
    const users = JSON.parse(localStorage.getItem('users')) || [];

    // Check if user with the same email already exists
    const userExists = users.some(user => user.email === email);

    if (userExists) {
        displayMessage('An account with this email already exists.', 'error', 'signup-form');
        return;
    }

    // Add the new user
    users.push({ fname, lname, email, password });

    // Save the updated users array back to localStorage
    localStorage.setItem('users', JSON.stringify(users));

    // Display the styled success message as requested
    displayMessage('Thank you for signing up! Please use our login page to access your account.', 'success', 'signup-form');

    // Reset the form
    event.target.reset();
}

function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const users = JSON.parse(localStorage.getItem('users')) || [];
    // "fetch data from admin.html" is simulated by reading from localStorage
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        displayMessage(`Login successful! Welcome back, ${user.fname}.`, 'success', 'login-form');
        event.target.reset();
    } else {
        displayMessage('Invalid email or password.', 'error', 'login-form');
    }
}

function handleAdminLogin(event) {
    event.preventDefault();

    const adminId = document.getElementById('adminId').value;
    const password = document.getElementById('password').value;

    // Hardcoded admin credentials(Sasi gadi Regno: 99240040599, Password: Sasi@40599)
    if (adminId === '99240040599' && password === 'Sasi@40599') {
        // Use sessionStorage to keep the user logged in for the session
        sessionStorage.setItem('isAdminLoggedIn', 'true');
        window.location.href = 'admin.html';
    } else {
        displayMessage('Invalid Admin ID or Password.', 'error', 'admin-login-form');
    }
}

function populateUserTable() {
    // Check if the admin is logged in via sessionStorage
    if (sessionStorage.getItem('isAdminLoggedIn') !== 'true') {
        alert('Access Denied. Please log in as an admin first.');
        window.location.href = 'admin-login.html'; // Redirect to the new admin login page
        return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const tableBody = document.querySelector('#users-table tbody');

    tableBody.innerHTML = ''; // Clear existing table data

    if (users.length === 0) {
        const row = tableBody.insertRow();
        const cell = row.insertCell();
        cell.colSpan = 4; // Updated to span all columns including the new 'Actions'
        cell.textContent = 'No users have signed up yet.';
        cell.style.textAlign = 'center';
        return;
    }

    users.forEach(user => {
        const row = tableBody.insertRow();
        row.insertCell().textContent = user.fname;
        row.insertCell().textContent = user.lname;
        row.insertCell().textContent = user.email;
    });
}

function displayMessage(message, type, formId) {
    const messageContainer = document.getElementById(`${formId}-message`);
    if (messageContainer) {
        messageContainer.innerHTML = `<div class="message ${type}">${message}</div>`;
    }
}

//  Event Listeners 
// This logic determines which page is loaded and attaches the correct event handlers.
if (document.getElementById('signup-form')) {
    document.getElementById('signup-form').addEventListener('submit', handleSignup);
} else if (document.getElementById('login-form')) {
    document.getElementById('login-form').addEventListener('submit', handleLogin);
} else if (document.getElementById('admin-login-form')) {
    document.getElementById('admin-login-form').addEventListener('submit', handleAdminLogin);
} else if (document.getElementById('users-table')) {
    document.addEventListener('DOMContentLoaded', populateUserTable);
}