/* MOBILE MENU */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

navLinks.classList.toggle("show");

});


/* SMOOTH SCROLL */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href"))
.scrollIntoView({
behavior: "smooth"
});

});

});


/* TYPING EFFECT */

const text = "Web Developer";
let i = 0;

function typing(){

if(i < text.length){

document.getElementById("typing").innerHTML += text.charAt(i);

i++;

setTimeout(typing,100);

}

}

typing();


/* BUTTON CLICK EFFECT */

const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {

btn.addEventListener("click", () => {

btn.style.transform = "scale(0.9)";

setTimeout(() => {

btn.style.transform = "scale(1)";

},150);

});

});