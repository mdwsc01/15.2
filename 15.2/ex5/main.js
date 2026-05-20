let chuoiInput = prompt("Nhập vào một chuỗi có chứa dấu gạch ngang (-) (Ví dụ: hoc-lap-trinh):");

let mangKyTu = chuoiInput.split('');
console.log("Mảng ký tự ban đầu là: ", JSON.stringify(mangKyTu));

for (let i = 0; i < mangKyTu.length; i++) {
    if (mangKyTu[i] === '-') {
        mangKyTu[i] = '_';
    }
}

let chuoiKetQua = mangKyTu.join('');

console.log("Mảng ký tự sau khi thay thế là: ", JSON.stringify(mangKyTu));
console.log("Chuỗi kết quả cuối cùng là: " + chuoiKetQua);