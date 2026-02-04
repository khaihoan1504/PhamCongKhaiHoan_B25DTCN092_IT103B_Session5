let booksId = [];
let booksName = [];
let inventoryQuantity = [];
let number = +prompt("Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay?");
let count = 0;
if (number > 0) {
  for (let i = 0; i < number; i++) {
    booksId.push(prompt(`Nhập mã sách thứ ${i + 1}`));
    booksName.push(prompt(`Nhập tên sách thứ ${i + 1}`));
    inventoryQuantity.push(
      +prompt(`Nhập số lượng tồn kho hiện tại của sách thứ ${i + 1}`),
    );
  }
  console.log(`Danh sách sách cần xem xét bổ sung (${number} loại)`);

  for (let i = 0; i < number; i++) {
    console.log(
      `
        ${i + 1} - Mã: ${booksId[i]} - Tên: ${booksName[i]} - Còn: ${inventoryQuantity[i]}
        `,
    );
    if (inventoryQuantity <= 5) count++;
  }
  console.log("Số sách có tồn kho <= 5 bản: ", count, " loại");
  console.log("Các mã sách đã hết hàng (0 bản): ");

  for (let i = 0; i < number; i++) {
    if (inventoryQuantity[i] === 0) {
      console.log(booksId[i]);
    }
  }
} else {
  alert("Bạn nhập sai!");
}
