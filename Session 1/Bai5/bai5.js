
// Buoc 1
let bookName = prompt("Nhap ten sach");

console.log("Ten cuon sach: ",bookName);


let year = prompt("Nhap nam xuat ban cua cuon sach");

console.log("Nam xuat ban: ", year);

//Buoc 2 xu ly

year = Number(year);

let yearToday = new Date().getFullYear();

let bookAge = yearToday - year;

console.log("Tuoi cua cuon sach do la: ", bookAge);


//Buoc 3: In

console.log(`
    --------Hien thi theo mau-------
    Ten Sach: ${bookName}
    Nam xuat ban: ${year}
    Tuoi cua sach: ${bookAge} nam`
);
