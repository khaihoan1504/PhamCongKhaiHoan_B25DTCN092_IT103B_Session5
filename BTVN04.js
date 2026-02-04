let booksId = [];
let booksName = [];
let bookStatus = [
  "Hỏng nhẹ",
  "Hỏng nặng",
  "Cần sửa gấp",
  "Đã sửa xong",
  "Loại bỏ",
];
let index = [];
let choice = 0;

let number = +prompt("Có bao nhiêu cuốn sách cần kiểm tra hôm nay?");
if (number > 0) {
  for (let i = 0; i < number; i++) {
    booksId.push(prompt(`Nhập ID sách thứ ${i + 1}`));
    booksName.push(prompt(`Nhập tên sách thứ ${i + 1}`));
    index.push(
      +prompt(`Nhập tình trạng sách sách thứ ${i + 1}
                            1 - Hỏng nhẹ
                            2 - Hỏng nặng
                            3 - Cần sửa gấp`),
    );
  }
  console.log("Danh sách hiện tại (", number, " cuốn)");
  for (let i = 0; i < number; i++) {
    console.log(
      ` 
        ${i + 1}. ${booksId[i]} - ${booksName[i]} - ${bookStatus[index[i] - 1]}
        `,
    );
  }
  do {
    choice = +prompt(
      `
        1: Sửa tình trạng một cuốn sách
        2: Loại bỏ (xóa) một cuốn sách khỏi danh sách
        0: Kết thúc và in báo cáo cuối
        `,
    );

    switch (choice) {
      case 1:
        let bookIdUpdate = prompt("Nhập mã sách cần sửa");
        let indexToUpdate = booksId.indexOf(bookIdUpdate);
        if (indexToUpdate !== -1) {
          index[indexToUpdate] = +prompt("Nhập tình trạng mới 1-5");
        } else {
          alert("Không có mã sách này");
        }
        break;
      case 2:
        let bookIdDel = prompt("Nhập mã sách cần xóa");
        let indexToDel = booksId.indexOf(bookIdDel);
        if (indexToDel !== -1) {
          booksId.splice(indexToDel, 1);
          booksName.splice(indexToDel, 1);
          index.splice(indexToDel, 1);
          alert("Đã xóa sách thành công!");
        } else {
          alert("Không tìm thấy mã sách để xóa!");
        }
        break;
      case 0:
        let countFixed = 0;
        let countDiscarded = 0;

        console.log("--- BÁO CÁO CUỐI CÙNG ---");
        for (let i = 0; i < index.length; i++) {
          if (index[i] === 4) countFixed++;
          if (index[i] === 5) countDiscarded++;
        }

        console.log(`Tổng số sách còn lại: ${booksId.length}`);
        console.log(`Số sách "Đã sửa xong": ${countFixed}`);
        console.log(`Số sách "Loại bỏ": ${countDiscarded}`);

        if (booksId.length > 0) {
          console.log("Danh sách chi tiết còn lại:");
          for (let i = 0; i < booksId.length; i++) {
            console.log(
              `- ${booksId[i]}: ${booksName[i]} (${bookStatus[index[i] - 1]})`,
            );
          }
        }
        break;

      default:
        alert("Lựa chọn không hợp lệ!");
        break;
    }
  } while (choice != 0);
} else {
  alert("Bạn nhập sai!");
}
