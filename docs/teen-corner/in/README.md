# Tờ in cho quán

| File | Dùng làm gì | In |
|---|---|---|
| [chan-de-ban.pdf](chan-de-ban.pdf) | Chân để bàn có mã QR. Một tờ A4 ra hai chân, hai mặt giống nhau. | A4 dọc, giấy dày nếu có |
| [phieu-xem-choi.pdf](phieu-xem-choi.pdf) | Ghi lại khi ngồi xem năm nhóm chơi | A4 ngang |
| [dem-moi-ngay.pdf](dem-moi-ngay.pdf) | Đếm nhóm mỗi ngày trong bốn tuần | A4 dọc |

In đúng 100%, một mặt. Trắng đen hay màu đều được.

**Khoan để chân lên bàn** khi trang "Kèo của tuần" chưa mở. In một tờ, quét bằng điện thoại thật, thấy mở đúng trang rồi mới in thêm.

Mã QR mở đúng `https://yencafeday.com/choi/keo-tuan/`. Đổi kèo thì không cần in lại. Đổi địa chỉ trang thì phải in lại, nên đừng đổi.

## Sửa và làm lại PDF
Sửa file `.html` cùng tên, rồi chạy (cần mạng để tải font):

```bash
node docs/teen-corner/in/lam-pdf.mjs
```

`ma-qr.svg` làm trên máy bằng thư viện Python `segno` 1.6.6, mức sửa lỗi Q, viền trắng 4 ô:

```bash
python3 -c "import segno; segno.make('https://yencafeday.com/choi/keo-tuan/', error='q', mode='byte', boost_error=False).save('docs/teen-corner/in/ma-qr.svg', border=4, dark='#000', light='#fff', omitsize=True)"
```
