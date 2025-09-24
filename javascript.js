// Bài 1

let Myage = 17;  
console.log("Tôi năm nay " + Myage + " tuổi.");

// Bài 2

const PI = 3.14159;
let r = 5;
let area = PI * r * r;
console.log("Diện tích hình tròn: " + area);

// Bài 3

let a = 7;
let b = 3;
console.log("Tổng: " + (a + b));
console.log("Hiệu: " + (a - b));
console.log("Tích: " + (a * b));
console.log("Thương: " + (a / b));
console.log("Số dư: " + (a % b));

// Bài 4

let name = "";
let defaultName = "Quý khách";
let displayName = name || defaultName;
console.log("Xin chào " + displayName);

// Bài 5

let age = 20;
let hasLicense = true;
if (age >= 18 && hasLicense) { console.log("Đủ điều kiện");} else { console.log("Không đủ điều kiện");}

// Bài 6

let username = "admin";
let password = "123456";
let isValid = (username !== "admin") && (password !== "654321");
console.log(isValid);

// Bài 7

let salePrice = 100000;
let discountRate = 0.2; 
let price = salePrice / (1 - discountRate);
console.log("Giá gốc: " + price);

// Bài 8

console.log("a = " + a + ", b = " + b);
