// Xây dựng menu cho người dùng nhập lại nhiều lần
let choice;
let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];

do {
  choice = +prompt(`
        --- THƯ VIỆN KHOA HỌC ---
            1. Xem danh sách
            2. Nhập sách mới
            3. Mượn sách (Xóa)
            4. Sửa tên sách
            5. Sắp xếp kệ
            0. Thoát  
`);
  switch (choice) {
    case 1:
      console.log("==== Danh sách tên cuốn sách ====");

      for (let i = 0; i < books.length; i++) {
        console.log(`${i + 1}. ${books[i]}`);
      }
      break;
    case 2:
      // Lấy ra tên sách người dùng cần thêm 
      const newBookName = prompt("Nhập tên cuốn sách mới")

      // Thêm sách mới vào cuối mảng
      books.push(newBookName)

      // In ra thông báo thêm mói thành công
      alert("Thêm sách thành công")
      break;
    case 3:
        // Nhập tên sách cần mượn
        const bookToBorrow = prompt("Nhập tên cuốn sách cần mượn")

        // Tìm kiếm theo tên sách (indexof())
        const index = books.indexOf(bookToBorrow);

        // kiểm tra đêìu kiện
        if(index !== -1){
            // In ra thông báo thành công
            alert(`Đã cho mượn sách ${books[index]}`) 

            // nếu tìm thấy sẽ xoá sách khỏi mảng
            books.splice(index, 1)
            
        }else{
            alert("Không có sách trong kho")
        }
      break;
    case 4:
        const bookToUpdate = prompt("Nhập tên sahcs cần chỉnh sửa")
        const bookIndexToSearch = books.indexOf(bookToUpdate)
        if(bookIndexToSearch !== -1 ){
            const newBookUpdate = prompt("Nhập tên sách mới")

            books[bookIndexToSearch] = newBookUpdate

            alert("Cập nhật thành công")
        }else{
            alert("Không tìm thấy sách")
        }
      break;
    case 5:
        books.sort();

        console.log("Mảng sau khi đã sắp xếp: ", books)
      break;
    case 0:
        alert("thoát chưong trình")
      break;

    default:
      alert("Lựa chọn không hợp lệ vui lòng nhập lại!!!");
      break;
  }
} while (choice !== 0);
