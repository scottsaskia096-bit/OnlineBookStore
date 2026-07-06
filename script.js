document.getElementById("contactForm").addEventListener("submit", function(event){

event.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;

if(name === "" || email === ""){

alert("Please complete all required fields.");

}

else{

alert("Thank you! Your message has been sent.");

document.getElementById("contactForm").reset();

}

});