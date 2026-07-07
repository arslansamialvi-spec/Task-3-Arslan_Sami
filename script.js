// Mobile Navigation

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");


menuBtn.addEventListener("click",()=>{

navLinks.classList.toggle("active");

});





// Dark Mode

const themeBtn=document.getElementById("themeBtn");


themeBtn.addEventListener("click",()=>{


document.body.classList.toggle("dark");


if(document.body.classList.contains("dark")){

themeBtn.innerHTML="☀️";

}

else{

themeBtn.innerHTML="🌙";

}


});






// Dynamic Content Update


const changeBtn=document.getElementById("changeBtn");
const description=document.getElementById("description");


changeBtn.addEventListener("click",()=>{


description.innerHTML=
"Excellent! Content has been updated dynamically using JavaScript DOM manipulation.";


changeBtn.innerHTML="Updated ✓";


});