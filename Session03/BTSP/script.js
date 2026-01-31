let pass = ""; 
let soLan = 0;
while (pass !== "admin123" && soLan < 3) {
    pass = prompt("Mời bạn nhập mật khẩu:");
    soLan = soLan + 1;
    if (pass === "admin123") {
        alert("✅ Đăng nhập thành công!");
    } else {
        if (soLan < 3) {
            console.log("❌ Sai rồi! Bạn còn " + (3 - soLan) + " lần thử.");
        }
    }
}
if (soLan === 3 && pass !== "admin123") {
    console.log("🛑 Hệ thống bị khóa!");
} else {
    let chon = ""; 
    while (chon !== "3") { 
        let menu = "--- MENU THƯ VIỆN ---\n1. Nhập lô sách\n2. Vẽ sơ đồ kệ\n3. Thoát";
        chon = prompt(menu);
        if (chon === "1") {
            let soLuong = prompt("Nhập số lượng sách:");
            let tongTien = 0;
            for (let i = 1; i <= soLuong; i++) {
                let gia = Number(prompt("Giá cuốn thứ " + i + ":"));
                if (gia <= 0) {
                    console.log("Giá sai, bỏ qua!");
                    continue;
                }
                tongTien = tongTien + gia;
            }
            console.log("Tổng tiền: " + tongTien);
        } else if (chon === "2") {
            console.log("--- SƠ ĐỒ KỆ SÁCH ---");
            for (let khu = 1; khu <= 3; khu++) {
                for (let ke = 1; ke <= 5; ke++) {
                    if (khu === 2 && ke === 3) {
                        console.log("Khu " + khu + " - Kệ " + ke + " (Đang sửa)");
                        continue;
                    }
                    console.log("Khu " + khu + " - Kệ " + ke);
                }
            }
            console.log("Đã in sơ đồ vào Console (F12)!");
        } else if (chon === "3") {
            console.log("Hẹn gặp lại!");
        }
    }
}