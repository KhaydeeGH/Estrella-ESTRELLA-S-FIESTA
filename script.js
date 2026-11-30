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