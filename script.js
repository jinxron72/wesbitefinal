
/*
    Student Name: LeRon Jenkins
    File Name: script.js
    Date: 12/6/2026
*/

// Hamburger menu function
function hamburger() {
    var navlinks = document.getElementById("nav-links");
    var menuicon = document.getElementById("icon");

    if (navlinks.style.display === "block") {
        navlinks.style.display = "none";
        menuicon.style.color = "#24424f";
    } else {
        navlinks.style.display = "block";
        menuicon.style.color = "#fbf3f6";
    }
}
