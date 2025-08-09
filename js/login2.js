// log in______________id
let pass =document.getElementById("password");
let img1 =document.getElementById("img1");
// let user =document.getElementById("username");
let email =document.getElementById("email");
let img2 =document.getElementById("img2");
let btn2 =document.getElementById("button2");
let btn1 =document.getElementById("btn1");
let login_form =document.getElementById("Login_form");
let inp1 = document.getElementById("user")
// NAV______________________id
let nav =document.getElementById("navigation");
let rnav =document.getElementById("rnav");
let lnav =document.getElementById("lnav");
// ad class for nav ____________________
nav.className="navigation";
rnav.className="rnav";
lnav.className="lnav";
// ad class for log in ____________________
pass.className="password";
img1.className="img1";
email.className="email";
img2.className="img2";
btn2.className="button2";
btn1.className="btn1";
login_form.className="login_form";
// ________________________________-
document.getElementById("button2").onclick = function() {
    let text = document.createElement("p")
    let userInput = document.getElementById("user").value;
    text.innerHTML = `hello ${userInput}`;  
    text.className=("new_text"); 
    document.body.appendChild(text);
};












