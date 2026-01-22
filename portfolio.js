const openNavbr = document.querySelector("#opennavbr");
const navbr = document.querySelector("#navbr");
const closeNavbr = document.querySelector("#closenavbr");
openNavbr.addEventListener("click", () => navbr.classList.add("active"));
closeNavbr.addEventListener("click", () => navbr.classList.remove("active"));


//------------------to be able to track which page users are on by using a hover effect on the navbar-----------------

const navbar = document.getElementById('navbr');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.page-section');

function handleNavbarStyle(){

    const scrollPosition = window.scrollY;
    
    if(scrollPosition > 50){
        navbar.classList.add('scrolled');
    }else{
        navbar.classList.remove('scrolled');
    }

}

function handleActiveLink(){

    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const link = document.querySelector(`.nav-link[href="#${section.id}"]`);

        if(sectionTop <= 300 && sectionTop >= 0){
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            link.classList.add('active');
        }

    });
}

window.addEventListener('scroll', () => {
    handleNavbarStyle();
    handleActiveLink();
});


//---------------------------------------Text animation effect for the typing effects-----------------------------

const textArray = ["Website Developer", "Graphics Designer", "Digital Marketer"];
const typingElement = document.querySelector('#typing-text');
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 150; // Speed in milliseconds for typing
let deletingSpeed = 75; // Speed in milliseconds for deleting
let pauseTime = 1500; // Pause after a word is typed

function type() {
    const currentWord = textArray[wordIndex];

    if (isDeleting) {
        
        typingElement.textContent = currentWord.substring(0, charIndex - 1); // subtract one character at a time
        charIndex--;
    } else {
        // TYPE text
        typingElement.textContent = currentWord.substring(0, charIndex + 1); // add one character at a time
        charIndex++;
    }

    let speed = isDeleting ? deletingSpeed : typingSpeed; // using tenary operator

    
    if (!isDeleting && charIndex === currentWord.length) {
        speed = pauseTime; 
        isDeleting = true; 
    } 
    
    else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex++; 

        if (wordIndex === textArray.length) {
            wordIndex = 0;
        }
        speed = typingSpeed; // Start typing the new word
    }

    // Call the function again after a timeout to continue the animation
    setTimeout(type, speed);
}

document.addEventListener("DOMContentLoaded", function() {
    if (textArray.length > 0) {
        type();
    }
});

// -------------------hire button scroll---------------------
const hireBtn = document.getElementById("hire");

hireBtn.addEventListener("click", goToContact);

function goToContact(){

    window.location.hash = '#contact';
}


const contactForm = document.getElementById('form-contact');
const firstNameInput = document.getElementById('first-name');
const lastNameInput = document.getElementById('last-name')
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

// 2. Select the error message elements (the <small> tags)
const firstNameError = document.getElementById('firstnameError');
const lastNameError = document.getElementById('lastnameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');

// 3. Add the main event listener to the FORM itself
contactForm.addEventListener('submit', function(event) {
    event.preventDefault(); 
    
    // Start the validation process
    validateForm();
});

function validateForm(){
    let isValid = true;

    //--------------------------------------------first Name----------------------------

    if(firstNameInput.value.trim().length < 3){
        firstNameInput.setCustomValidity('name must be atleast 3 characters long');
        firstNameError.textContent = 'name must be atleast 3 characters long';
        firstNameError.style.color = '#ff0000ff';
        isValid = false;
    }else{
        firstNameInput.setCustomValidity('');
        firstNameError.textContent = '';
    }

    //---------------------------------------for lastname--------------------------

    if(lastNameInput.value.trim().length < 3){
        lastNameInput.setCustomValidity('name must be atleast 3 characters long');
        lastNameError.textContent = 'name must be atleast 3 characters long';
        lastNameError.style.color = '#ff0000ff';
        isValid = false;
    }else{
        lastNameInput.setCustomValidity('');
        lastNameError.textContent = '';
    }

    //----------------------------------for Email--------------------------------

    if(!emailInput.value.includes('@') || emailInput.value.trim().length < 5){
        emailInput.setCustomValidity('must contain @ symbol');
        emailError.textContent = 'must contain @ symbol';
        emailError.style.color = '#ff0000ff';
        isValid = false; 
    }else{
        emailInput.setCustomValidity('');
        emailError.textContent = '';
    }

    //-----------------------------------------------for message----------------------------

    if(messageInput.value.trim().length < 10){
        messageInput.setCustomValidity('message must be atleast 10 characters long');
        messageError.textContent = 'message must be atleast 10 characters long';
        messageError.style.color = '#ff0000ff';
        isValid = false;
    }else{
        messageInput.setCustomValidity('');
        messageError.textContent = '';
    }

    if(isValid){
        console.log('form is valid and ready to submit');
        alert('thank u for ur message');
        contactForm.reset();
    }
}