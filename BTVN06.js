let readerCardIds = [];
let readerNames = [];
let borrowedBookCodes = [];
let overdueDays = [];

let countPeople = +prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?");
if (isNaN(countPeople) || countPeople <= 0) {
  alert("Vui lòng nhập số nguyên dương!!!");
  console.log("Vui lòng nhập số nguyên dương!!!");
} else {
  for (let i = 1; i <= countPeople; i++) {
    // nhập mã thẻ
    let ID;
    while (true) {
      ID = prompt("Nhập mã sách thứ " + " " + i);
      if (ID === "") {
        alert("Mã sách không được để trống!!!");
        continue;
      }

      let flag = false; // giả sử chưa trùng với id nào
      // so sánh xem có trùng với id nào không
      for (let j = 0; j < readerCardIds.length; j++) {
        if (readerCardIds[j] === ID) {
          flag = true; // bị trùng với id trong mảng
          break;
        }
      }
      if (flag) {
        alert(`Mã sách ${ID} đã tồn tại vui lòng nhập mã khác!!!!`);
      } else {
        alert(`Tạo mã sách ${ID} thành công.`);
        break;
      }
    }

    // nhập tên
    let name;
    while (true) {
      name = prompt("Nhập tên người đọc thứ " + " " + i);
      if (name === "") {
        alert("Vui lòng không được để trống!!!");
        continue;
      } else {
        break;
      }
    }

    // mã sách
    let idBook = prompt(
      `mảng lưu chuỗi các mã sách đang mượn thứ ${i}, cách nhau bởi dấu phẩy`,
    );

    // ngày quá hạn
    let day;
    while (true) {
      day = +prompt("Nhập số ngày quá hạn thứ " + " " + i);
      if (isNaN(day) || day < 0) {
        alert("Vui lòng nhập số >= 0");
        continue;
      } else {
        alert("Nhập thành công");
        break;
      }
    }

    // lưu
    readerCardIds.push(ID);
    readerNames.push(name);
    borrowedBookCodes.push(idBook);
    overdueDays.push(day);
  }

  console.log(`Danh sách bạn đọc quá hạn (${countPeople} người):`);
  for (let k = 0; k < readerCardIds.length; k++) {
    console.log(
      `${k + 1}. Mã thẻ: ${readerCardIds[k]} | Tên: ${readerNames[k]} | Sách đang mượn: ${borrowedBookCodes[k]} | Quá hạn: ${overdueDays[k]}`,
    );
  }

  let qua10Ngay = 0;
  for (let j = 0; j < overdueDays.length; j++) {
    if (overdueDays[j] > 10) {
      qua10Ngay++;
    }
  }
  console.log(`tổng số bạn đọc có quá hạn ≥ 10 ngày: ${qua10Ngay}`);

  let JSPYT = "";
  for (let n = 0; n < borrowedBookCodes.length; n++) {
    if (
      borrowedBookCodes[n].indexOf("JS") !== -1 &&
      borrowedBookCodes[n].indexOf("PYT") !== -1
    ) {
      JSPYT += readerCardIds[n] + " ";
      //   console.log(readerCardIds[n]);
    }
  }
  if (resultCodes === "") {
    console.log(`(Không có mã thẻ mượn cả JS và PYT`);
  } else {
    console.log(`Tất cả mã thẻ mượn cả JS và PYT: ${resultCodes}`);
  }
  let caoNhat = 0;
  for (let y = 0; y < overdueDays.length; y++) {
    if (overdueDays[y] > overdueDays[caoNhat]) {
      caoNhat = y;
    }
  }
  console.log(
    `Bạn đọc có số ngày quá hạn cao nhất: ${readerNames[caoNhat]} (${overdueDays[caoNhat]}ngày)`,
  );
}
