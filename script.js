var labels = document.querySelectorAll(".menu-box em");
for (var i = 0; i < labels.length; i++) {
  var level = labels[i].textContent.trim().toLowerCase();
  if (level == "mild" || level == "medium" || level == "spicy") {
    labels[i].className = "spice spice-" + level;
  }
}

var topButton = document.createElement("button");
topButton.className = "back-to-top";
topButton.textContent = "Back to top";
topButton.onclick = function () {
  window.scrollTo(0, 0);
};
document.body.appendChild(topButton);

window.onscroll = function () {
  topButton.classList.toggle("show", window.scrollY > 500);
};

var nav = document.querySelector("header nav");
var menuButton = document.createElement("button");
menuButton.className = "menu-toggle";
menuButton.textContent = "Menu";
nav.parentNode.insertBefore(menuButton, nav);

menuButton.onclick = function () {
  nav.classList.toggle("open");
};
nav.onclick = function () {
  nav.classList.remove("open");
};

var form = document.querySelector(".contact-form");
var message = document.getElementById("form-message");

form.onsubmit = function (event) {
  event.preventDefault();

  var name = document.getElementById("name").value.trim();
  var items = document.getElementById("items").value.trim();
  var quantity = Number(document.getElementById("quantity").value);
  var method = document.getElementById("method").value;

  if (name === "" || items === "" || quantity < 1 || method === "") {
    message.className = "form-message error";
    message.textContent = "Please fill in your name, items, quantity, and contact method.";
  } else {
    message.className = "form-message success";
    message.textContent = "Thank you, " + name + "! Your inquiry was received (demo only).";
    form.reset();
  }
};