let bookName = prompt("Nhap ten sach");

let stt = prompt("Nhap so thu tu cua sach trong thu vien");

console.log("Ten sach: ", bookName);
console.log("STT: ", stt);


console.log("Ten Sach sau khi duoc chuan hoa: ", bookName.trim().toUpperCase());

let bookId = `LIB- ${bookName.trim().toUpperCase()} - ${stt}`;

console.log(`
    -------Hien thi theo mau------
    Ten sach goc: ${bookName}
    Mã sách sau khi chuẩn hóa: ${bookId}    
`);



