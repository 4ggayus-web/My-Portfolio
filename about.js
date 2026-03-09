/* SCROLL ANIMATION */

const elements = document.querySelectorAll(".skill, .intro, .availability");

function reveal(){

elements.forEach(el => {

const position = el.getBoundingClientRect().top;

const screenPosition = window.innerHeight / 1.2;

if(position < screenPosition){

el.style.opacity = "1";
el.style.transform = "translateY(0)";

}

});

}

elements.forEach(el => {

el.style.opacity = "0";
el.style.transform = "translateY(40px)";
el.style.transition = "all 0.6s ease";

});

window.addEventListener("scroll", reveal);



/* SOCIAL ICON HOVER */

document.querySelectorAll(".socials i").forEach(icon=>{

icon.addEventListener("mouseover",()=>{

icon.style.transform="scale(1.2)";

})

icon.addEventListener("mouseout",()=>{

icon.style.transform="scale(1)";

})

})