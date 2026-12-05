document.addEventListener("DOMContentLoaded", function () {

  const welcomeButton = document.getElementById("welcomeButton");
  const welcomeMessage = document.getElementById("welcomeMessage");
  const themeButton = document.getElementById("themeButton");

  if (welcomeButton && welcomeMessage) {
    welcomeButton.addEventListener("click", function () {
      welcomeMessage.textContent =
        "أهلاً بك في صفحة بحث التخزين السحابي، نتمنى لك زيارة ممتعة!";
    });
  }

  if (themeButton) {
    themeButton.addEventListener("click", function () {
      document.body.classList.toggle("alternate-theme");
    });
  }

});
