# Quà tặng Bông Beoo

Website quà tặng Trònnn, biệt danh Sumo Español, nhân ngày cậu quay lại London, làm theo kiểu file Valentine cũ: nền là ảnh thật của hai đứa, thẻ trắng, nút Không chạy trốn, bấm Có thì chơi game bắt cookie dough và kem.

Đúng vai nhé: Béooo là người tặng, Trònnn là người nhận, Sumo Español là biệt danh của Trònnn.

**Xem live tại đây:** https://tonyfromvietnam.github.io/welcome-back-bong-beoo/

## Các trang

1. **Quà tặng** (`index.html`) - “Bônggg Béooo về rồi, đi chơi với Béooo náa”, nút Không chạy trốn, bấm Có thì bắt đủ 10 món cookie dough và kem, có pháo tim, xong thì xem ảnh của hai đứa. Ngay ở trang đầu có triển lãm ảnh tự chạy liên tục (8 ảnh).
2. **Hiểu nhau bao nhiêu?** (`quiz.html`) - Trò chơi “Ai nói câu này?” với 6 câu nói thật trong đoạn chat của hai đứa, đoán xem là Chính hay Phương nói. Trả lời đúng Chibi ăn cookie dough, trả lời sai Chibi vứt cookie dough đi, đúng hết thì có mưa tim.
3. **Tặng hoa** (`flowers.html`, `flowers.css`) - Bó hoa vẽ bằng SVG theo ý tưởng “Bouquet animation” của jessestewart trên CodePen: 6 bông cẩm tú cầu xanh nước biển xếp thành vòm dày, cành và từng cánh hoa được vẽ dần bằng hiệu ứng stroke-dashoffset rồi tô màu hiện ra, giấy gói trắng, nơ trắng to, ruy băng xanh nhạt. Nở xong Chibi cầm bó hoa, hiện nút “Mở thư mời đi ăn”.
4. **Thư mời đi ăn** (`letter.html`) - Bấm vào phong bì để mở thư, thư hiện ra từng chữ một, kèm chi tiết buổi Christmas dinner: Boulevard Brasserie, thứ Sáu 18/12/2026 lúc 20:00, và 4 ảnh của hai đứa.

## Chi tiết

- Nút Không chỉ nhảy trong khung gif mèo ở trang đầu, không nhảy xuống dưới.
- Ảnh xem theo hàng ngang, vuốt sang hai bên, không phải kéo xuống: slideshow trang đầu, lưới ảnh sau game, khung ảnh ở thư mời.
- Trang tặng hoa: không còn hiệu ứng vẽ dần (từng lỗi trên Safari iPhone). Bấm nút thì Chính chibi cầm bó cẩm tú cầu đi qua tặng Phương, xong Phương cầm bó hoa.
- Thư mời đi ăn: mở thư thì hiện hai Chibi Chính và Phương mặc black tie đi ăn Christmas dinner.

## Sửa 5 Dec tối

- Chính chibi không đeo kính (cả 3 bản: thường, cầm hoa, black tie).
- Hoa nở theo JS: đầu hoa ẩn sẵn, bấm nút thì nở dần từng bông theo đúng nhịp JS, xong mới hiện nút mời.
- Triển lãm trang đầu thành dải ảnh ngang landscape tự chạy sang hai bên, khung 260x170, ảnh cắt theo tỉ lệ ngang, không còn slideshow dọc.
- Câu "Đẹp không? Hoa này là của cậu" là Chính nói, Phương chỉ đáp "Đẹp quá!".
- Thư mời: bấm mở thư thì Phương cầm cookie dough ở đầu trang được thay bằng hai Chibi Chính và Phương mặc black tie.

## Luồng

Đi một chiều, không quay lại: bắt cookie dough -> quiz (bấm "Câu tiếp theo" để sang câu sau, không tự chuyển) -> tặng hoa -> mở thư mời đi ăn. Không có thanh điều hướng và không có nút quay lại.

## Hiệu ứng

Tim bay nền trên mọi trang, tiêu đề chữ gradient chuyển động, nút Có phát sáng, vệt tim theo con trỏ chuột, Chibi nhún nhảy, phong bì lắc nhẹ mời bấm, slideshow ảnh tự chạy kiểu triển lãm với hiệu ứng Ken Burns, hoa nở xong phát sáng.

## File

- `index.html`, `quiz.html`, `flowers.html`, `letter.html` - 4 trang: bắt cookie dough → quiz → tặng hoa → mở thư mời đi ăn
- `style.css` - giao diện
- `script.js` - nút Không chạy trốn và game bắt cookie dough và kem
- `effects.js` - pháo tim và mưa tim giấy

## Ảnh

Ảnh thật của hai đứa đã gắn vào web (dạng base64, vì GitHub push không nhận file nhị phân): nền trang là ảnh dạo phố, slideshow trang đầu và lưới ảnh sau game dùng chung 8 ảnh, trang Thư mời đi ăn có 4 ảnh (sushi, dạo phố, York, ngủ). Ảnh gốc nằm trong `photos/`. 7 video chưa gắn được vì push GitHub ở đây chỉ nhận file chữ.
