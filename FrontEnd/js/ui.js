function loadSidebar(){

fetch("sidebar.html")
.then(res => res.text())
.then(data => {

document.getElementById("sidebarContainer").innerHTML = data

initializeProfile()

})

}

function initializeProfile(){

let currentUser = JSON.parse(localStorage.getItem("currentUser"))

if(!currentUser) return

let name = currentUser.name || currentUser.email.split("@")[0]
let letter = name.charAt(0).toUpperCase()

document.getElementById("avatarLetter").innerText = letter
document.getElementById("profileName").innerText = name
document.getElementById("profileEmail").innerText = currentUser.email

}

function toggleProfileMenu(){
document.getElementById("profilePopup").classList.toggle("showProfile")
}

function logout(){
localStorage.removeItem("currentUser")
window.location.href = "login.html"
}

