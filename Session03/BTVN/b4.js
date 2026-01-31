let tongKiemKe = 0;
let soSachMat = 0;
let soSachHetHang = 0;
let soSachTonNhieu = 0;
let soSachTonBinhThuong = 0;
while (true) {
    let tiepTuc = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)");
    if (tiepTuc === "không") {
    }
    if (tiepTuc === "có") {
        let maSach = prompt("Nhập Mã sách (không được để trống):");
        while (maSach === "") {
            maSach = prompt("Mã sách không được để trống! Vui lòng nhập lại:");
        }
        let tenSach = prompt("Nhập Tên sách:");
        let soLuong = Number(prompt("Số lượng thực tế đang có (>= 0):"));
        let tinhTrang = prompt("Nhập tình trạng (1-Bình thường, 2-Mất):");
        tongKiemKe = tongKiemKe + 1;
        console.log("--- Kết quả kiểm kê sách: " + tenSach + " ---");
        if (tinhTrang === "2") {
            console.log("Phân loại: Sách mất");
            soSachMat = soSachMat + 1;
        } 
        else if (tinhTrang === "1" && soLuong === 0) {
            console.log("Phân loại: Sách hết (vẫn còn trong hệ thống)");
            soSachHetHang = soSachHetHang + 1;
        } 
        else if (tinhTrang === "1" && soLuong >= 10) {
            console.log("Phân loại: Sách tồn kho nhiều");
            soSachTonNhieu = soSachTonNhieu + 1;
        } 
        else if (tinhTrang === "1" && soLuong >= 1 && soLuong <= 9) {
            console.log("Phân loại: Sách tồn kho bình thường");
            soSachTonBinhThuong = soSachTonBinhThuong + 1;
        }
    } else {
        console.log("Vui lòng chỉ nhập 'có' hoặc 'không'!");
    }
}
console.log("=======================================");
console.log("BÁO CÁO KIỂM KÊ CUỐI PHIÊN:");
console.log("Tổng số sách đã kiểm kê: " + tongKiemKe + " cuốn");
console.log("Số sách mất: " + soSachMat + " cuốn");
console.log("Số sách hết hàng: " + soSachHetHang + " cuốn");
console.log("Số sách tồn kho nhiều: " + soSachTonNhieu + " cuốn");
console.log("Số sách tồn bình thường: " + soSachTonBinhThuong + " cuốn");
console.log("=======================================");