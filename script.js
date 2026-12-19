//1. Select HTML elements from the page
const contactForm = document.getElementByld("contactForm");
const messageBox = document.getElementByld("formMessage");
const resetBtn = document.querySelector(".btn-reset");

//2. Listen for when the user clicks "Send Message"
contactForm.addEventListener("submit", function(event){
    //Prevent the browser from reloading the page
    event.preventDefault();

    //Read and trim extra spaces from input values
    const fullname=document.getElementById("fullname").value.trim();
    const email=document.getElementById("email").value.trim();
    const phone=document.getElementById("phone").value.trim();
    const purposeSelect=document.getElementById("purpose");
    const purposeText=purposeSelect.options[purposeSelect.selectedIndex].text;
    const message=document.getElementById("message").value.trim();

    //Clear previous message styling
    messageBox.className="";

    //Check 1: Required fields must not be empty
    if(fullname===""||email===""||message===""){
        messageBox.textContent = "Please fill in your full name, email, and message.";
        messageBox.className = "msg-error";
        return;
    }

    //Check 2. Basic email format validation
    if(!email.includes("@")||!email.includes(".")){
        messageBox.textContent = "Please enter a valid email address (e.g., name@email.com).";
        messageBox.className = "msg-error";
        return;
    }

    //Chek 2.5: Phone number validation (optional field)
    const digitsOnly = phone.replace(/\D/g, "");
    const validPhoneChars = /^[0-9-]+$/;

    if (phone !== ""){
        if (!validPhoneChars.test(phone)|| digitsOnly.length < 9){
            messageBox.textContent = "Please enter a valid phone number (at least 9 digits; digits and hyphens only).";
            messageBox.className = "msg-error";
            return;
        }

    }
    //Check 3: Minimum message length
    if(message.length<10){
        messageBox.textContent = "Your message must be at least 10 characters long.";
        messageBox.className = "msg-error";
        return;
    }

    //Success: Show confirmation message and clear the form
    messageBox.textContent = 'Thank you, ${fullname}!Your"${purposeText}"message has been received.';
    messageBox.className = "msg-success";
    contactForm.reset();
});

//3. Clear the feedback message when clicking "Clear Form"
resetBtn.addEventListener("click",function(){
    messageBox.textContent = "";
    messageBox.className = "";
});

const messageInput = document.getElementById("message");
const charCount = document.getElementById("charCount");

messageInput.addEventListener("input", function (){
    charCount.textCount = '${messageInput.value.length} / 300 characters';
});