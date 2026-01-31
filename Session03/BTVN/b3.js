let thanhCong = 0;
let khongThanhCong = 0;
while (true) {
    let cauHoi = prompt("Có yêu cầu gia hạn mới không? (có/không)");
    if (cauHoi === "không") {
        break; 
    }
    if (cauHoi === "có") {
        let tenNguoi = prompt("Tên bạn đọc:");
        let tenSach = prompt("Tên sách:");
        let soNgayHienTai = Number(prompt("Số ngày đã mượn hiện tại:"));
        let soNgayGiaHan = Number(prompt("Số ngày muốn gia hạn thêm:"));
        let tongThoiGian = soNgayHienTai + soNgayGiaHan;
        console.log("--- Xử lý yêu cầu của: " + tenNguoi + " ---");
        if (tongThoiGian > 60) {
            console.log("Kết quả: Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
            khongThanhCong = khongThanhCong + 1;
        } 
        else if (soNgayHienTai > 45) {
            console.log("Kết quả: Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
            khongThanhCong = khongThanhCong + 1;
        } 
        else {
            console.log("Kết quả: Gia hạn thành công cho sách: " + tenSach);
            thanhCong = thanhCong + 1;
        }
    } else {
        console.log("Lưu ý: Bạn phải nhập đúng chữ 'có' hoặc 'không'.");
    }
}

console.log("=======================================");
console.log("THỐNG KÊ CA LÀM VIỆC:");
console.log("Số lần gia hạn thành công: " + thanhCong);
console.log("Số lần gia hạn không thành công: " + khongThanhCong);
console.log("=======================================");
let thanhCong = 0;
let khongThanhCong = 0;
while (true) {
    let cauHoi = prompt("Có yêu cầu gia hạn mới không? (có/không)");
    if (cauHoi === "không") {
        break; 
    }
    if (cauHoi === "có") {
        let tenNguoi = prompt("Tên bạn đọc:");
        let tenSach = prompt("Tên sách:");
        let soNgayHienTai = Number(prompt("Số ngày đã mượn hiện tại:"));
        let soNgayGiaHan = Number(prompt("Số ngày muốn gia hạn thêm:"));
        let tongThoiGian = soNgayHienTai + soNgayGiaHan;
        console.log("--- Xử lý yêu cầu của: " + tenNguoi + " ---");
        if (tongThoiGian > 60) {
            console.log("Kết quả: Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
            khongThanhCong = khongThanhCong + 1;
        } 
        else if (soNgayHienTai > 45) {
            console.log("Kết quả: Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
            khongThanhCong = khongThanhCong + 1;
        } 
        else {
            console.log("Kết quả: Gia hạn thành công cho sách: " + tenSach);
            thanhCong = thanhCong + 1;
        }
    } else {
        console.log("Lưu ý: Bạn phải nhập đúng chữ 'có' hoặc 'không'.");
    }
}
console.log("=======================================");
console.log("THỐNG KÊ CA LÀM VIỆC:");
console.log("Số lần gia hạn thành công: " + thanhCong);
console.log("Số lần gia hạn không thành công: " + khongThanhCong);
console.log("=======================================");