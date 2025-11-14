// Hàm kiểm tra số nguyên tố
function laSoNguyenTo(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// Hàm hiển thị 20 số nguyên tố đầu tiên
function hienThiNguyenTo() {
  let count = 0;
  let num = 2;
  let ketQua = "";

  while (count < 20) {
    if (laSoNguyenTo(num)) {
      ketQua += num + " ";
      count++;
    }
    num++;
  }

  document.getElementById("ketqua").innerText = "20 số nguyên tố đầu tiên là:\n" + ketQua;
}
