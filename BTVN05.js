let booksId = [];
let booksName = [];
let booksCategory = [];
let inventoryQuantity = [];

let countBook = +prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay? ");
if (isNaN(countBook) || countBook <= 0) {
  alert("Vui lòng nhập sô nguyên dương!!!");
  console.log("Vui lòng nhập sô nguyên dương!!!");
} else {
  for (let i = 1; i <= countBook; i++) {
    //Nhập mã sách
    let ID;
    while (true) {
      ID = prompt("Nhập mã sách thứ " + " " + i);
      if (ID === "") {
        alert("Mã sách không được để trống!!!");
        continue;
      }

      let flag = false; // giả sử chưa trùng với id nào
      // so sánh xem có trùng với id nào không
      for (let j = 0; j < booksId.length; j++) {
        if (booksId[j] === ID) {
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
      name = prompt("Nhập tên sách thứ" + " " + i);
      if (name === "") {
        alert("không được để trống vui lòng nhập tên sách!!!");
        continue;
      } else {
        break;
      }
    }

    // thể loại
    let theLoai = prompt(
      `Nhập các thể loại của sách thứ ${i} (cách nhau bởi dấu phẩy):`,
    );

    // số lượng
    let countTonKho;
    while (true) {
      countTonKho = +prompt("Nhập số lượng tồn kho (≥ 0) thứ " + " " + i);
      if (isNaN(countTonKho) || countTonKho < 0) {
        alert("Vui lòng nhập số >= 0");
        continue;
      } else {
        alert("Nhập thành công");
        break;
      }
    }
    booksId.push(ID);
    booksName.push(name);
    booksCategory.push(theLoai);
    inventoryQuantity.push(countTonKho);
  }

  let theLoaiLapTrinh = 0;
  for (let n = 0; n < booksCategory.length; n++) {
    if (booksCategory[n].indexOf("Lập trình") !== -1) {
      theLoaiLapTrinh++;
    }
  }
  console.log(`Tổng số sách thuộc thể loại 'Lập trình': ${theLoaiLapTrinh}`);

  let javascriptWeb = "";
  for (let e = 0; e < booksCategory.length; e++) {
    let haiTheLoai = booksCategory[e].toLowerCase();
    if (
      haiTheLoai.indexOf("javascript") !== -1 &&
      haiTheLoai.indexOf("web") !== -1
    ) {
      javascriptWeb += booksId[e] + " ";
      // console.log(booksId[e]);
    }
  }
  if (javascriptWeb === "") {
    console.log(`Không có mã sách thuộc cả hai thể loại "JavaScript" và "Web"`);
  } else {
    console.log(`tất cả mã sách thuộc cả hai thể loại "JavaScript" và "Web": ${resultCodes}`);
  }
  let nhoNhat = 0; // để cuốn đầu tiên là tồn kho thấp nhấp
  for (let h = 1; h < inventoryQuantity.length; h++) {
    // kiểm tra từng phần tử nếu nhỏ hơn nventoryQuantity[minIndex] thì là phần tử bé nhất
    if (inventoryQuantity[h] < inventoryQuantity[nhoNhat]) {
      nhoNhat = i;
    }
  }
  console.log("Loại sách có số lượng tồn kho thấp nhất:");
  console.log(
    `Mã sách: ${booksId[nhoNhat]}, Tên sách: ${booksName[nhoNhat]}, Tồn kho: ${inventoryQuantity[nhoNhat]}`,
  );
}
