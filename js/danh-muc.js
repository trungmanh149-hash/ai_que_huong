let hopDanhMuc = document.getElementById("danhMuc");
let nutDanhMuc = document.getElementById("nutDanhMuc");
let cacMucDanhMuc = document.querySelectorAll("#bangDanhMuc a");

nutDanhMuc.addEventListener("click", function () {
  hopDanhMuc.classList.toggle("mo");
});

for (let i = 0; i < cacMucDanhMuc.length; i++) {
  cacMucDanhMuc[i].addEventListener("click", function () {
    hopDanhMuc.classList.remove("mo");
  });
}
