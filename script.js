// PASSWORD CHECK

function checkPassword(){

  let password = document.getElementById("password").value;
  let message = document.getElementById("message");

  if(password === "28032026"){

    message.innerHTML = "Access Granted ❤️";

    setTimeout(() => {
      window.location.href = "love.html";
    },1000);

  }else{

    message.innerHTML = "Wrong Password 💔";

  }

}

/* ================= HEART CURSOR ================= */

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove",(e)=>{

  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";

});

/* ================= POPUP ================= */

function showPopup(){

  document.getElementById("popup").style.display = "flex";

}

function closePopup(){

  document.getElementById("popup").style.display = "none";

}