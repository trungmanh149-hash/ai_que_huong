let vungTinNhan = document.getElementById("vungTinNhan");
let formHoi = document.getElementById("formHoi");
let oCauHoi = document.getElementById("oCauHoi");
let cacNutGoiY = document.querySelectorAll(".nut-goi-y");

let CAU_CHUA_HIEU = "Xin lỗi, mình chưa hiểu câu hỏi này. Bạn hãy hỏi rõ tên làng nghề hoặc chủ đề, ví dụ:\n• Lịch sử làng đúc đồng Tống Xá\n• Quy trình sơn mài Cát Đằng\n• Sản phẩm của làng mộc La Xuyên\n• Xã Ý Yên có diện tích bao nhiêu?";

function chuanHoa(cau) {
  cau = cau.toLowerCase();
  cau = cau.normalize("NFD");
  cau = cau.replace(/[̀-ͯ]/g, "");
  cau = cau.replace(/đ/g, "d");
  cau = cau.replace(/[^a-z0-9 ]/g, " ");
  cau = cau.replace(/ +/g, " ");
  return " " + cau.trim() + " ";
}

function coTuKhoa(cau, danhSachTu) {
  for (let i = 0; i < danhSachTu.length; i++) {
    if (cau.includes(" " + danhSachTu[i] + " ")) {
      return true;
    }
  }
  return false;
}

function demTuKhoa(cau, danhSachTu) {
  let dem = 0;
  for (let i = 0; i < danhSachTu.length; i++) {
    if (cau.includes(" " + danhSachTu[i] + " ")) {
      dem = dem + 1;
    }
  }
  return dem;
}

function chamDiem(muc, cau) {
  let diem = 0;
  if (muc.chuThe.length > 0) {
    if (coTuKhoa(cau, muc.chuThe) === false) {
      return 0;
    }
    diem = 10;
  }
  diem = diem + 3 * demTuKhoa(cau, muc.yHoi);
  return diem;
}

function timCauTraLoi(cauHoi) {
  let cau = chuanHoa(cauHoi);
  let mucTotNhat = null;
  let diemCaoNhat = 0;

  for (let i = 0; i < KHO_DU_LIEU.length; i++) {
    let diem = chamDiem(KHO_DU_LIEU[i], cau);
    if (diem > diemCaoNhat) {
      diemCaoNhat = diem;
      mucTotNhat = KHO_DU_LIEU[i];
    }
  }

  if (mucTotNhat === null) {
    return CAU_CHUA_HIEU;
  }
  return mucTotNhat.traLoi;
}

function themTinNhan(noiDung, nguoiGui) {
  let tin = document.createElement("div");
  tin.className = "tin tin--" + nguoiGui;
  tin.textContent = noiDung;
  vungTinNhan.appendChild(tin);
  vungTinNhan.scrollTop = vungTinNhan.scrollHeight;
}

function hoiTroLi(cauHoi) {
  cauHoi = cauHoi.trim();
  if (cauHoi === "") {
    return;
  }
  themTinNhan(cauHoi, "nguoi-dung");
  themTinNhan(timCauTraLoi(cauHoi), "tro-li");
  oCauHoi.value = "";
  oCauHoi.focus();
}

formHoi.addEventListener("submit", function (suKien) {
  suKien.preventDefault();
  hoiTroLi(oCauHoi.value);
});

for (let i = 0; i < cacNutGoiY.length; i++) {
  cacNutGoiY[i].addEventListener("click", function () {
    hoiTroLi(cacNutGoiY[i].textContent);
  });
}
