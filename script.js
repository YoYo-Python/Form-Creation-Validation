document.addEventListener("DOMContentLoaded", (event) => {
    console.log("DOM fully loaded and parsed");
    const form = document.getElementById("registration-form");
    const feedbackDiv = document.getElementById("form-feedback");
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        let username = document.getElementById("username").value.trim();

        let email = document.getElementById("email").value.trim();

        let password = document.getElementById("password").value.trim();

        let isValid = true;

        let messages = [];

        if (username.length < 3){
            isValid = false;
            messages.push("Username is too short")
        }

        if (email.includes('@') && email.includes('.')) {
            console.log('Email appears to be valid (contains @ and .)');
            // Proceed with further validation or actions
        } else {
            console.log('Email is missing @ or .');
            isValid = false;
            messages.push('Email is not valid')
        }

        if (password.length < 8){
            isValid = false;
            messages.push("Password is too short");
        }

        feedbackDiv.style.display = "block";
        if (isValid) {
            // Correct syntax for setting style and text content
            feedbackDiv.style.color = "#28a745";
            feedbackDiv.textContent = "Registration successful!";
            // Optionally, clear the form or redirect the user
            // form.reset();
        } else {
            // Correct syntax for setting style
            feedbackDiv.style.color = "#dc3545";
            const feedbackMessage = messages.join('<br>');
            feedbackDiv.innerHTML = feedbackMessage;
        }
    })});