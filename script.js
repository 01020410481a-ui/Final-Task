const welcomeButton = document.getElementById("welcomeButton");
const welcomeMessage = document.getElementById("welcomeMessage");

welcomeButton.addEventListener("click", function () {
  welcomeMessage.textContent =
    "أهلاً بك في صفحة بحث التخزين السحابي، نتمنى لك زيارة ممتعة!";
});

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("alternate-theme");

  if (document.body.classList.contains("alternate-theme")) {
    themeButton.textContent = "إرجاع اللون الأصلي";
  } else {
    themeButton.textContent = "تغيير لون الصفحة";
  }
});
const themeButton = document.getElementById("themeButton");
