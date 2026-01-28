// 1.từ khóa var
var userName = "Nguyễn Văn A";
console.log("Giá trị của userName: ", userName);

//Tiêu chí khai báo lại (có)
var userName = "Lê Văn C"
console.log("Giá trị khi khai báo lại là:", userName);

//Tiêu chí gán lại giá trị (có)
userName = "Đình Đức tú"
console.log("Tên sau khi gán lại là: ", userName);

//Phạm ci của biến (global - toàn cục)

//cơ chế hoisting - có thể sử dụng biến trước khi khai báo (có)
age = 10;
console.log("age" , age); //sử dụng
var age = 20;


// 2. Từ khóa let
let address = "Thanh xuân - HN"
console.log("Giá trị của biến address = ",address);

//2.1 khai báo lại (Không có khai báo lại)
//khai báo lại biến có nghĩa là dùng lại cái biến address và gán giá trị khác

//2.2 gán lại(có)
address = "Thái Bình City"
console.log("Giá trị của biến address khi được gán lại: ", address);


//2.3 Phạm vi của biến (block)


//2.4 cơ chế hoisting (có - tuy nhiên biến được lưu trữ bên trong TDZ)
// console.log("email: ", email);
// let email = "ákdhfk@gmail.com"


//3. Từ khóa const
const gender = "Nam";

//3.1 Khai báo lại (không)

//3.2 gán lại (không)

//3.3 Phạm vi của biến (block)
// {} : nằm trong dấu này sẽ là 1 block code

//3.4 cơ chế hoisting (có - tương tự như let TDZ: vùng nhớ tạm thời)

//--------------------------------------------------------------
//Các kiểu dữ liệu cơ bản trong Js
// 1.Number
// 2.String
// 3.boolean (True/false)
// 4. Null
// 5. Undefine: không xác định
// 6. NaN (Not a Number)


//Kiểu dữ liệu số
let firstNumber = 10;
let secondNumber = 30;

console.log(firstNumber + " + " + secondNumber + " = ", firstNumber + secondNumber);
console.log("10 - 20 = ", firstNumber - secondNumber);
console.log("10 * 20 = ", firstNumber * secondNumber);
console.log("10 / 20 = ", firstNumber / secondNumber);
console.log("10 % 20 = ", firstNumber % secondNumber);

console.log(firstNumber + " - " + secondNumber + " = ", firstNumber - secondNumber);
console.log(firstNumber + " * " + secondNumber + " = ", firstNumber * secondNumber);
console.log(firstNumber + " / " + secondNumber + " = ", firstNumber / secondNumber);
console.log(firstNumber + " % " + secondNumber + " = ", firstNumber % secondNumber);


//Kiểu dữ liệu chuỗi (string)
let positionName = "   Giám đốc   "
let deparmentName = "Phòng Marketing"

console.log("vị trí: " + positionName + " - " + " Phòng ban: " + deparmentName);
//output: vị trí : Giám đốc - Phòng ban: phòng Marketing


//Template String: ký hiệu ` `
console.log(`Vị trí: ${positionName.trim()} - Phòng ban: ${deparmentName.toLowerCase()}`);

//Lấy ra chiều dài của một chuỗi.
console.log("Chiều dài của chuỗi: ", deparmentName.length);

//3.Kiểu dữ liệu boolean (True/False)

//4.Kiểu dữ liệu Null (được sử dụng khi 1 biến được khai báo nhưng chưa xác định được giá trị của nó là gì)

//5.Undefine : được sử dụng khi một biến được khai báo nhưng chưa được gán giá trị
let email;
console.log(email);


//6. Kiểu dữ liệu NaN (Not a Number) miễn sau chuối không phải là số
// nếu là số thì vẫn lấy số / chuỗi(mang giá trị số) = 1 số
// console.log("result: ", 10 / "abc");

// // ---------------------------------------------------------------
// //Nhập xuất dữ liệu (lấy dữ liệu từ người dùng)
// let phoneNumber = prompt("vui lòng nhập só điện thoại");

// console.log("Phone: ",typeof phoneNumber);


// //xuất dữ liệu theo dạng hộp thoại
// alert("Xin chào các bạn");



//Lấy xác nhận người dùng
// let isConFirm = confirm("Bạn có muốn đăng xuất không?")
// console.log("isConfirm", isConFirm);


//chuyẻn đổi dữ liệu tường minh
let thirdNumber = 20;

//Chuyển đổi từ số -> chuỗi (có 2 cách)
console.log("Kiểu dữ liệu: ", String(thirdNumber));
console.log("Kiểu dữ liệu: ", thirdNumber.toString());



//Chuyển đổi từ chuỗi -> số (có 3 cách)
let numberString = "1234"
console.log("Kết quả sau khi chuyển đổi: ", Number(numberString));
console.log("Kết quả sau khi chuyển đổi: ", parseInt(numberString));
console.log("Kết quả sau khi chuyển đổi: ", +(numberString));



//Chuyển đổi giá trị từ 1 giá trị cụ thể thành kiểu Boolean
// truyền vào Boolean số => để trả về True or False
//True - 1 cái
console.log("Kết quả sau khi chuyển đổi: ", Boolean(1));
//False - 6 cái
console.log("Kết quả sau khi chuyển đổi: ", Boolean(0));
console.log("Kết quả sau khi chuyển đổi: ", Boolean(""));
console.log("Kết quả sau khi chuyển đổi: ", Boolean(null));
console.log("Kết quả sau khi chuyển đổi: ", Boolean(undefined));
console.log("Kết quả sau khi chuyển đổi: ", Boolean(NaN));
console.log("Kết quả sau khi chuyển đổi: ", Boolean(false));

//Đối tượng Math
console.log("PI: ", Math.PI);
console.log("Số random: ", Math.random()); //KHông bao giờ bằng 1
console.log("Làm tròn trên số : ", Math.ceil(2.2));
console.log("Làm tròn dưới số : ", Math.floor(2.7));
console.log("Làm tròn số:", Math.round(2.6));

console.log("5" + 2);








