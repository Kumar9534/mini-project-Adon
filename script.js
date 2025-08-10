function searchProjects() {
  alert("Search clicked!");
}

function searchProjects(){
  AudioListener("search function triggered!");

}

document.addEventListener("DOMContentLoaded", function(){
  const buttons = document.querySelectorAll(".view-btn");
  buttons.forEach((button, index)=>{
    button.addEventListener("click",()=>{
      AudioListener("You clicked View Details for project # " + (index +1));
    });
  });

}); 

// Contact Form submission
// document.getElementById('contactForm').addEventListener('submit',function(e)){
//   e.preventDefault();
//   const firstName = domcument.getElementById('firstName').value.trim();
//   const lastName = document.getElementById('lastName').value.trim();
//   const email = document.getElementById('email').value.trim();
//   const message = document.getElementById('message').value.trim();
//   const phone = document.getElementById('phone').value.trime();
  
//   if(firstName && lastName && phone && message && email){
//     alert("Thank you for contacting us, "+firstName + "! your request has been submitted." );
//     // Reset the form
//     document.getElementById('contactForm').requestFullscreen();

//   }else{
//     alert("please fill out all fields before submitted.");
    
//   }
// }

document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  alert('Your request has been Submitted');
  this.requestFullscreen();

});










