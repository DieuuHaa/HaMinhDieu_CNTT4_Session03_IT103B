let soLuot = prompt("Hôm nay có bao nhiêu lượt mượn sách?");
let tongSoLuot = Number(soLuot); 
let demThanhCong = 0;
for (let i = 1; i <= tongSoLuot; i++) {
    console.log("--- Lượt mượn thứ " + i + " ---");
    let tenNguoi = prompt("Nhập tên người mượn thứ " + i + ":");
    let tenSach = prompt("Nhập tên cuốn sách:");
    let soNgay = Number(prompt("Số ngày mượn (1-30 ngày):"));
    if (soNgay > 14) {
        alert("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
        console.log("Người mượn: " + tenNguoi + " - Sách: " + tenSach + " => Bị từ chối");
    } else if (soNgay >= 1 && soNgay <= 14) {
        alert("Mượn thành công");
        console.log("Người mượn: " + tenNguoi + " - Sách: " + tenSach + " => Thành công");
        demThanhCong = demThanhCong + 1; 
    } else {
        alert("Số ngày nhập không hợp lệ (Phải từ 1-30)!");
    }
}
console.log("---------------------------------------");
console.log("THỐNG KÊ CUỐI NGÀY:");
console.log("Tổng số lượt mượn dự kiến: " + tongSoLuot);
console.log("Số lượt mượn thành công (đúng quy định): " + demThanhCong);