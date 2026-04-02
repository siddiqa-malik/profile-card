let input = document.getElementById("nameInput");
let button = document.getElementById("createButton");
let status = document.getElementById("status");
let profileCard = document.getElementById("profileCard");

button.addEventListener("click", function(){
    let userName = input.value;
    let nameHeading = document.createElement("h2");
    nameHeading.textContent = userName;
   
    profileCard.innerHTML = `<p>Welcome ${userName} to your profile!</p>
    <button> follow </button>`;
     profileCard.prepend(nameHeading);
    status.textContent = "Profile created successfully!";
});