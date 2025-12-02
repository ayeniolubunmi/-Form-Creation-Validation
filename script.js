document.addEventListener("DOMContentLoaded", function(){
    const form = document.getElementById("registration-form");
    const formFeedBack = document.getElementById("form-feedback");

    form.addEventListener("submit", function(e){
        e.preventDefault();
        const userName = document.getElementById("username").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        let isValid = true;
        let message = [];

        if(userName < 3){
            isValid = false;
            message.push("Username must be at least 3 characters long");
        }
        if((email.includes("@") || (!email.includes(".")))){
            isValid = false;
            message.push("Please enter the correct email address");
        }
        if(password < 8){
            isValid = false;
            message.push("Password must be at least 8 characters long")
        }
    })

    formFeedBack.style.display="block";

    if (isValid){
        formFeedBack.textContent = "Registration successful";
        formFeedBack.style.color = "#28a745";
    }else{
        formFeedBack.innerHTML = messages.join("<br>");
        formFeedBack.style.color = "#dc3545";
    }

})