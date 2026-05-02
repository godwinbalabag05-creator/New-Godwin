/* ========================= */
/* AUTO CREATE ADMIN ACCOUNT */
/* ========================= */

(function createDefaultAdmin(){

let users = JSON.parse(localStorage.getItem("users")) || []

let adminExists = users.some(user => user.role === "admin")

if(!adminExists){

users.push({
name: "Administrator",
email: "admin@gmail.com",
password: "admin123",
role: "admin"
})

localStorage.setItem("users", JSON.stringify(users))

}

})()

/* ========================= */
/* LOGIN FUNCTION */
/* ========================= */

function login(){

let email = document.getElementById("email").value
let password = document.getElementById("password").value

let users = JSON.parse(localStorage.getItem("users")) || []

let foundUser = null

for(let i = 0; i < users.length; i++){

if(users[i].email === email && users[i].password === password){

foundUser = users[i]
break

}

}

/* ========================= */
/* LOGIN SUCCESS */
/* ========================= */

if(foundUser){

// SAVE CURRENT USER (VERY IMPORTANT)
localStorage.setItem("currentUser", JSON.stringify(foundUser))

// REDIRECT BASED ON ROLE
if(foundUser.role === "admin"){

window.location.href = "admin-dashboard.html"

}else{

window.location.href = "customer-dashboard.html"

}

}

/* ========================= */
/* LOGIN ERROR */
/* ========================= */

else{

document.getElementById("message").innerText = "Invalid email or password"

}

}