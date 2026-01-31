
let tongYeuCau = 0;
let thanhCong = 0;
let tuChoi = 0;
let choXetDuyet = 0;
while (true) {
    let tiepTuc = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)");
    if (tiepTuc === "không") {
        break; 
    }
    if (tiepTuc === "có") {
        let tenBanDoc = prompt("Tên bạn đọc:");
        let maSach = prompt("Mã sách muốn đặt trước:");
        let tenSach = prompt("Tên sách:");
        let ngayCho = Number(prompt("Số ngày dự kiến chờ (>= 1):"));
        let uuTien = Number(prompt("Mức độ ưu tiên (1: Sinh viên, 2: Giảng viên, 3: Đặc cách):"));
        tongYeuCau = tongYeuCau + 1; 
        console.log("--- Xử lý yêu cầu của: " + tenBanDoc + " (Mã sách: " + maSach + ") ---");
        if (ngayCho > 45) {
            console.log("Kết quả: Từ chối: Thời gian chờ quá lâu (>45 ngày)");
            tuChoi = tuChoi + 1;
        } 
        else if (uuTien === 3) {
            console.log("Kết quả: Đặt trước thành công - Ưu tiên đặc cách cao nhất");
            thanhCong = thanhCong + 1;
        } 
        else if (uuTien === 2 && ngayCho <= 30) {
            console.log("Kết quả: Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
            thanhCong = thanhCong + 1;
        } 
        else if (uuTien === 1 && ngayCho <= 21) {
            console.log("Kết quả: Đặt trước thành công");
            thanhCong = thanhCong + 1;
        } 
        else {
            console.log("Kết quả: Đặt trước tạm thời - Chờ xét duyệt thêm");
            choXetDuyet = choXetDuyet + 1;
        }

    } else {
        console.log("Hệ thống chỉ nhận lệnh 'có' hoặc 'không'. Vui lòng nhập lại.");
    }
}
console.log("=======================================");
console.log("BÁO CÁO TỔNG HỢP CA LÀM VIỆC:");
console.log("Tổng số yêu cầu đã xử lý: " + tongYeuCau);
console.log("Số yêu cầu đặt trước thành công: " + thanhCong);
console.log("Số yêu cầu bị từ chối: " + tuChoi);
console.log("Số yêu cầu chờ xét duyệt: " + choXetDuyet);
console.log("=======================================");