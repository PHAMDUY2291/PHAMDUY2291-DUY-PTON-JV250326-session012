// Hàm hỗ trợ để in ra trang web
function print(text) {
    document.getElementById("output").textContent = text;
}

// BÀI 1 
function bai1() {
    let result = "";
    for (let i = 1; i <= 100; i++) {
        result += i + " ";
        if (i === 99) {
            alert("Đã hoàn thành đến 99!");
        }
    }
    print(result);
}

//  BÀI 2 
function bai2() {
    let temp = Number(prompt("Nhập nhiệt độ hiện tại:"));

    if (temp > 100) {
        print("Nhiệt độ quá cao! Vui lòng giảm nhiệt độ.");
    } else if (temp < 20) {
        print("Nhiệt độ quá thấp! Vui lòng tăng nhiệt độ.");
    } else {
        print("Nhiệt độ bình thường.");
    }
}

//  BÀI 3
function bai3() {
    let a = 0, b = 1;
    let result = "20 số Fibonacci đầu tiên:\n" + a + " " + b + " ";

    for (let i = 3; i <= 20; i++) {
        let next = a + b;
        result += next + " ";
        a = b;
        b = next;
    }

    print(result);
}

//  BÀI 4 
function bai4() {
    let a = 0, b = 1;
    while (true) {
        let next = a + b;
        a = b;
        b = next;

        if (a % 5 === 0 && a !== 0) {
            print("Số Fibonacci đầu tiên chia hết cho 5 là: " + a);
            break;
        }
    }
}

//  BÀI 5 
function bai5() {
    let a = 0, b = 1;
    let sum = a + b;

    for (let i = 3; i <= 20; i++) {
        let next = a + b;
        sum += next;
        a = b;
        b = next;
    }

    print("Tổng 20 số Fibonacci đầu tiên = " + sum);
}

//  BÀI 6 
function bai6() {
    let count = 0;
    let sum = 0;
    let num = 1;

    while (count < 30) {
        if (num % 7 === 0) {
            sum += num;
            count++;
        }
        num++;
    }

    print("Tổng 30 số tự nhiên đầu tiên chia hết cho 7 = " + sum);
}

// BÀI 7 
function bai7() {
    let result = "";

    for (let i = 1; i <= 100; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            result += "FizzBuzz ";
        } else if (i % 3 === 0) {
            result += "Fizz ";
        } else if (i % 5 === 0) {
            result += "Buzz ";
        } else {
            result += i + " ";
        }
    }

    print(result);
}
