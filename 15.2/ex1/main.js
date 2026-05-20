let chuoiInput = prompt("Nhập vào chuỗi ký tự cần đảo ngược (Ví dụ: csc261):");

let mangKyTu = chuoiInput.split('');

console.log("Mảng ký tự ban đầu là: ", JSON.stringify(mangKyTu));

mangKyTu.reverse();

let chuoiKetQua = mangKyTu.join('');

console.log("Kết quả sau khi đảo ngược và gộp chuỗi là: " + chuoiKetQua);