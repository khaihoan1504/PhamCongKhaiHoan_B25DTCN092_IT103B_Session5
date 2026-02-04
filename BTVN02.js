let libraries = [];
let count = 0;
let number = +prompt("Hôm nay có bao nhiêu cuốn sách bị trả muộn?");
if (number > 0) {
  for (let i = 0; i < number; i++) {
    libraries.push(prompt(`Nhập tên cuốn sách bị trả muộn thứ ${i + 1}`));
  }
  console.log("Tổng số sách đã được trả", number);
  console.log("Danh sách sách đã trả:");
  for (let i = 0; i < number; i++) {
    console.log(`${i + 1}. ${libraries[i]}`);
    if (libraries[i].length > 20) count++;
  }
  console.log("Số lượng sách có tên dài hơn 20 ký tự: ", count);
} else {
  alert("Bạn nhập sai!");
}
