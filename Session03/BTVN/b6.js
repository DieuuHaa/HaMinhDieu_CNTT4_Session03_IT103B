let tongPhanHoi = 0;
let khieuNaiNghiemTrong = 0;
let khieuNaiTrungBinh = 0;
let khieuNaiNhe = 0;
let deXuatCaiThien = 0;
let phanHoiTichCuc = 0;
while (true) {
    let tiepTuc = prompt("Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)");
    if (tiepTuc === "không") {
    }
    if (tiepTuc === "có") {
        let tenBanDoc = prompt("Nhập tên bạn đọc:");
        while (tenBanDoc === "") {
            tenBanDoc = prompt("Tên không được để trống! Vui lòng nhập tên:");
        }
        let maThe = prompt("Nhập mã thẻ bạn đọc (nếu có, có thể để trống):");
        let loai = Number(prompt("Loại phản hồi (1: Khiếu nại, 2: Đề xuất, 3: Khen ngợi):"));
        let noiDung = prompt("Nội dung ngắn gọn:");
        tongPhanHoi = tongPhanHoi + 1;
        console.log("--- Xử lý phản hồi của: " + tenBanDoc + " ---");
        if (loai === 1) {
            let mucDo = Number(prompt("Mức độ nghiêm trọng (1: Nhẹ, 2: Trung bình, 3: Nghiêm trọng):"));
            if (mucDo === 3) {
                console.log("→ Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
                khieuNaiNghiemTrong = khieuNaiNghiemTrong + 1;
            } 
            else if (mucDo === 2) {
                console.log("→ Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
                khieuNaiTrungBinh = khieuNaiTrungBinh + 1;
            } 
            else {
                console.log("→ Xử lý ngay tại quầy - Khiếu nại nhẹ");
                khieuNaiNhe = khieuNaiNhe + 1;
            }
        } 
        else if (loai === 2) {
            console.log("→ Cảm ơn! Đề xuất đã được ghi nhận");
            deXuatCaiThien = deXuatCaiThien + 1;
        } 
        else if (loai === 3) {
            console.log("→ Cảm ơn bạn đã phản hồi tích cực!");
            phanHoiTichCuc = phanHoiTichCuc + 1;
        } 
        else {
            console.log("Lỗi: Loại phản hồi không hợp lệ!");
        }

    } else {
        console.log("Vui lòng chỉ nhập 'có' hoặc 'không'!");
    }
}
console.log("=======================================");
console.log("BÁO CÁO TỔNG HỢP CA LÀM VIỆC:");
console.log("Tổng số phản hồi đã xử lý: " + tongPhanHoi);
console.log("- Khiếu nại nghiêm trọng: " + khieuNaiNghiemTrong);
console.log("- Khiếu nại trung bình: " + khieuNaiTrungBinh);
console.log("- Khiếu nại nhẹ: " + khieuNaiNhe);
console.log("- Đề xuất cải thiện: " + deXuatCaiThien);
console.log("- Phản hồi tích cực: " + phanHoiTichCuc);
console.log("=======================================");