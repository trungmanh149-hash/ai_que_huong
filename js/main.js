let nutMenu = document.getElementById("nutMenu");
let menuChinh = document.getElementById("menuChinh");

nutMenu.addEventListener("click", function () {
  menuChinh.classList.toggle("mo");
});

let nutLenDau = document.getElementById("nutLenDau");

if (nutLenDau !== null) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 600) {
      nutLenDau.classList.add("hien");
    } else {
      nutLenDau.classList.remove("hien");
    }
  });

  nutLenDau.addEventListener("click", function () {
    window.scrollTo(0, 0);
  });
}
