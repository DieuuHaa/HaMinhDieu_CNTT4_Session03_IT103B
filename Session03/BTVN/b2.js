let soLuotTra = Number(prompt("Hôm nay có bao nhiêu lượt trả sách?"));
let tongLuotMuon = soLuotTra; 
let soLuotMuonMuon = 0;    
for (let i = 1; i <= soLuotTra; i++) {
    console.log("--- Lượt trả thứ " + i + " ---");
    let tenNguoi = prompt("Nhập tên người trả thứ " + i + ":");
    let tenSach = prompt("Nhập tên sách đã trả:");
    let soNgay = 0;
    while (soNgay < 1) {
        soNgay = Number(prompt("Nhập số ngày đã mượn thực tế của " + tenNguoi + " (phải >= 1):"));
        if (soNgay < 1) {
           console.log("⚠️ Số ngày không hợp lệ! Vui lòng nhập số nguyên từ 1 trở lên.");
        }
    }
    if (soNgay <= 14) {
        console.log("✅ Kết quả: Trả đúng hạn");
    } 
    else if (soNgay >= 15 && soNgay <= 21) {
        console.log("⚠️ Kết quả: Trả muộn nhẹ. Hình thức: Phạt nhắc nhở");
        soLuotMuonMuon = soLuotMuonMuon + 1;
    } 
    else if (soNgay > 21) {
       console.log("🛑 Kết quả: Quá hạn nghiêm trọng. Hình thức: Cần ghi biên bản phạt");
        soLuotMuonMuon = soLuotMuonMuon + 1; 
    }
}
console.log("---------------------------------------");
console.log("KẾT QUẢ KIỂM TRA TRONG NGÀY:");
console.log("Tổng số lượt trả sách: " + tongLuotMuon);
console.log("Số lượt trả muộn (từ 15 ngày trở lên): " + soLuotMuonMuon);