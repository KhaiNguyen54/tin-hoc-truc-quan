# SQLite cho Phòng SQL

Hai tệp `sql-wasm-browser.js` và `sql-wasm-browser.wasm` được lấy nguyên vẹn từ thư mục `dist/` của [sql.js 1.17.0](https://www.npmjs.com/package/sql.js/v/1.17.0). Giấy phép MIT nằm ở [sql.js-LICENSE.txt](../sql.js-LICENSE.txt) và đi kèm hai bản sách.

| Tệp | SHA-256 |
|---|---|
| `sql-wasm-browser.js` | `b9104418b49747fc51956f3be0dffe1208af090c066bb5a08563c33237b09562` |
| `sql-wasm-browser.wasm` | `6918fd54c1192011b85af0365a819411285bb5579b9ae6a7308778a1750a2765` |

Bản web chỉ tải hai tài nguyên khi mở Phòng SQL. Bản HTML đơn tệp nhúng cả hai. Thay đồng thời JS và WASM khi nâng phiên bản, kiểm tra lại giấy phép và chạy `python3 tests/rooms.py` cho cả hai bản.
