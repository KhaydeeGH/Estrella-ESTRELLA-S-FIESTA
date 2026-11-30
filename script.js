var labels = document.querySelectorAll(".menu-box em");
for (var i = 0; i < labels.length; i++) {
  var level = labels[i].textContent.trim().toLowerCase();
    if (level == "mild" || level == "medium" || level == "spicy") {
    labels[i].className = "spice spice-" + level;
    }
}