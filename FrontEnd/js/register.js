function register(){

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let password=document.getElementById("password").value;

if(name==""||email==""||password==""){
  document.getElementById("message").innerText="Please fill all fields";
  return;
}

let users=JSON.parse(localStorage.getItem("users"))||[];

let user={
  name:name,
  email:email,
  password:password,
  role:"customer"
};  

users.push(user);

localStorage.setItem("users",JSON.stringify(users));

document.getElementById("message").innerText="Account created successfully";

setTimeout(()=>{
  window.location.href="login.html";
},1500);

}