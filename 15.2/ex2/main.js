let chuoiInput = prompt("Nhập vào một chuỗi ký tự (ví dụ: csc261):");

let mangKyTu = chuoiInput.split('');
console.log("Mảng ký tự đã nhập là: ", JSON.stringify(mangKyTu));

let demKyTuSo = 0;

for (let i = 0; i < mangKyTu.length; i++) {
    let kyTu = mangKyTu[i];
    if (kyTu >= '0' && kyTu <= '9') {
        demKyTuSo++; 
    }
}
console.log(`Số lượng "ký tự số" có trong mảng là: ${demKyTuSo}`);