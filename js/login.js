// NAV GEt
let nav =document.getElementById("navigation");
let rnav =document.getElementById("rnav");
let lnav =document.getElementById("lnav");
// FORM get
let register =document.getElementById("register_form");
let btn =document.getElementById("btn_1");
let user =document.getElementById("username");
let email =document.getElementById("email");
let pass =document.getElementById("password");
let content =document.getElementById("content");
let btn2 =document.getElementById("button_2");

// get class for NAV
nav.className="navigation";
rnav.className="rnav";
lnav.className="lnav";
// get class for FORM 
btn2.className="button_2";
content.className= "content";
pass.className="password";
email.className="email";
user.className="username";
btn.className="btn_1";
register.className="register_form";
// /__________________________________
document.getElementById("button_2").onclick = function() {
    let text = document.createElement("p")
    let user = document.getElementById("username").value;
    text.innerHTML = `hello ${user}`;  
    text.className=("new_text2"); 
    document.body.appendChild(text);
};
