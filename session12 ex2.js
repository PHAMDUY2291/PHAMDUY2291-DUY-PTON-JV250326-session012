// Bài 1: Đổi độ C sang F
function bai1() {
  let c = Number(prompt("Nhập độ C:"));
  let f = (c * 9 / 5) + 32;
  alert(`${c}°C = ${f}°F`);
}

// Bài 2: Đổi mét sang feet
function bai2() {
  let m = Number(prompt("Nhập số mét:"));
  let ft = m * 3.2808;
  alert(`${m} mét = ${ft.toFixed(2)} feet`);
}

// Bài 3: Diện tích hình vuông
function bai3() {
  let a = Number(prompt("Nhập cạnh hình vuông:"));
  if (a > 0) {
    let s = a * a;
    alert(`Diện tích hình vuông là: ${s}`);
  } else {
    alert("Cạnh phải lớn hơn 0");
  }
}

// Bài 4: Diện tích hình chữ nhật
function bai4() {
  let a = Number(prompt("Nhập chiều dài:"));
  let b = Number(prompt("Nhập chiều rộng:"));

  if (a > 0 && b > 0) {
    let s = a * b;
    alert(`Diện tích hình chữ nhật là: ${s}`);
  } else {
    alert("Chiều dài và chiều rộng phải lớn hơn 0");
  }
}

// Bài 5: Diện tích tam giác vuông
function bai5() {
  let a = Number(prompt("Nhập cạnh góc vuông a:"));
  let b = Number(prompt("Nhập cạnh góc vuông b:"));

  if (a > 0 && b > 0) {
    let s = (a * b) / 2;
    alert(`Diện tích tam giác vuông là: ${s}`);
  } else {
    alert("Hai cạnh phải lớn hơn 0");
  }
}

// Bài 6: Giải phương trình bậc 1 (ax + b = 0)
function bai6() {
  let a = Number(prompt("Nhập a:"));
  let b = Number(prompt("Nhập b:"));

  if (a === 0 && b === 0) {
    alert("Phương trình vô số nghiệm");
  } else if (a === 0 && b !== 0) {
    alert("Phương trình vô nghiệm");
  } else {
    let x = -b / a;
    alert(`Nghiệm của phương trình là x = ${x}`);
  }
}

// Bài 7: Giải phương trình bậc 2 (ax² + bx + c = 0)
function bai7() {
  let a = Number(prompt("Nhập a:"));
  let b = Number(prompt("Nhập b:"));
  let c = Number(prompt("Nhập c:"));

  if (a === 0) {
    if (b === 0 && c === 0) alert("Phương trình vô số nghiệm");
    else if (b === 0 && c !== 0) alert("Phương trình vô nghiệm");
    else alert(`Phương trình có nghiệm x = ${-c / b}`);
  } else {
    let delta = b * b - 4 * a * c;

    if (delta < 0) {
      alert("Phương trình vô nghiệm");
    } else if (delta === 0) {
      let x = -b / (2 * a);
      alert(`Phương trình có nghiệm kép x1 = x2 = ${x}`);
    } else {
      let x1 = (-b + Math.sqrt(delta)) / (2 * a);
      let x2 = (-b - Math.sqrt(delta)) / (2 * a);
      alert(`Phương trình có 2 nghiệm phân biệt:\n x1 = ${x1}\n x2 = ${x2}`);
    }
  }
}

// Bài 8: Kiểm tra tuổi hợp lệ
function bai8() {
  let age = Number(prompt("Nhập tuổi:"));

  switch (true) {
    case (age > 0 && age < 120):
      alert("Đây là tuổi hợp lệ của một người.");
      break;
    default:
      alert("Tuổi không hợp lệ! (phải lớn hơn 0 và nhỏ hơn 120)");
  }
}
