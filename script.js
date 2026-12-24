document.addEventListener("DOMContentLoaded", function () {

  // Mobile menu button
  const menuToggle = document.getElementById("menuToggle");
  const courses = document.getElementById("courses");

  if (menuToggle && courses) {
    menuToggle.addEventListener("click", function () {
      courses.scrollIntoView({
        behavior: "smooth"
      });
    });
  }

  // Update copyright year
  const footer = document.querySelector("footer");

  if (footer) {
    footer.innerHTML =
      "© " + new Date().getFullYear() +
      " LinguaNova Academy. All Rights Reserved.";
  }

});
