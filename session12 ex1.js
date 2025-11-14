// Bài 1: Kiểm tra chia hết
function bai1() {
    let a = Number(prompt("Nhập số a:"));
    let b = Number(prompt("Nhập số b:"));

    if (b === 0) {
        alert("Không thể chia cho 0!");
    } else if (a % b === 0) {
        alert(`${a} chia hết cho ${b}`);
    } else {
        alert(`${a} không chia hết cho ${b}`);
    }
}

// Bài 2: Kiểm tra đủ điều kiện vào lớp 10
function bai2() {
    let tuoi = Number(prompt("Nhập tuổi học sinh:"));

    if (tuoi >= 15) {
        alert("Đủ điều kiện vào học lớp 10");
    } else {
        alert("Không đủ điều kiện vào học lớp 10");
    }
}

// Bài 3: Kiểm tra số âm hay dương
function bai3() {
    let n = Number(prompt("Nhập một số nguyên bất kỳ:"));

    if (n > 0) {
        alert(`${n} là số dương`);
    } else if (n < 0) {
        alert(`${n} là số âm`);
    } else {
        alert("Đây là số 0");
    }
}

// Bài 4: Tìm số lớn nhất trong 3 số
function bai4() {
    let a = Number(prompt("Nhập số thứ nhất:"));
    let b = Number(prompt("Nhập số thứ hai:"));
    let c = Number(prompt("Nhập số thứ ba:"));

    let max = a;
    if (b > max) max = b;
    if (c > max) max = c;

    alert(`Số lớn nhất là: ${max}`);
}

// Bài 5: Xếp hạng học lực
function bai5() {
    let kiemtra = Number(prompt("Nhập điểm kiểm tra:"));
    let giuaky = Number(prompt("Nhập điểm giữa kỳ:"));
    let cuoiky = Number(prompt("Nhập điểm cuối kỳ:"));

    let tb = (kiemtra + giuaky * 2 + cuoiky * 3) / 6;

    if (tb >= 9) {
        alert(`Điểm trung bình ${tb.toFixed(2)} - Học lực: Xuất sắc`);
    } else if (tb >= 8) {
        alert(`Điểm trung bình ${tb.toFixed(2)} - Học lực: Giỏi`);
    } else if (tb >= 6.5) {
        alert(`Điểm trung bình ${tb.toFixed(2)} - Học lực: Khá`);
    } else if (tb >= 5) {
        alert(`Điểm trung bình ${tb.toFixed(2)} - Học lực: Trung bình`);
    } else {
        alert(`Điểm trung bình ${tb.toFixed(2)} - Học lực: Yếu`);
    }
}
