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

var navLinks = document.querySelectorAll("header nav a");
window.onscroll = function () {
    topButton.classList.toggle("show", window.scrollY > 500);
    var current = navLinks[0];
    for (var j = 0; j < navLinks.length; j++) {
        var section = document.getElementById(navLinks[j].getAttribute("href").slice(1));
        navLinks[j].classList.remove("active");
        if (section && window.scrollY >= section.offsetTop - 150) {
            current = navLinks[j];
        }   
    }
     current.classList.add("active");
};
  