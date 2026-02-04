let libraries = [];
let number = +prompt("Bạn muốn trả bao nhiêu cuốn sách?");
if (number > 0) {
  for (let i = 0; i < number; i++) {
    libraries.push(prompt(`Nhập tên sách thứ ${i + 1}`));
  }
  console.log("Tổng số sách đã được trả", number);
  console.log("Danh sách sách đã trả:");
  for (let i = 0; i < number; i++) {
    console.log(`${i + 1}. ${libraries[i]}`);
  }
} else {
  alert("Bạn nhập sai!");
}
