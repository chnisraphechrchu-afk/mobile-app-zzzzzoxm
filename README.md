# Repair Tracker System — ระบบติดตามงานซ่อมคอมพิวเตอร์และยืมอุปกรณ์สำรอง

เว็บแอปพลิเคชันสำหรับติดตามสถานะงานซ่อมคอมพิวเตอร์ อนุมัติใบเสนอราคา และจัดการการยืมอุปกรณ์สำรองระหว่างรอซ่อม ออกแบบตามแนวคิด **Mobile-First Responsive Design** และรองรับการแสดงผลแบบ **SaaS Dashboard** บนหน้าจอเดสก์ท็อป

> ⚠️ **หมายเหตุสำคัญ (Prototype Mode)**  
> โปรเจคนี้ยัง **ไม่มีการเชื่อมต่อฐานข้อมูล (No Database)** ข้อมูลงานซ่อมและอุปกรณ์ทั้งหมดเป็นข้อมูลจำลอง (Mock Data / PHP Array / `localStorage`) สำหรับสาธิตการทำงานของ UI/UX, Form Validation และการประมวลผลฝั่ง PHP เบื้องต้น

---

## ภาพรวมสถาปัตยกรรมภายในโปรเจค

ภายในโฟลเดอร์นี้ประกอบด้วยงานพัฒนา 2 ส่วนที่ทำงานร่วมกันได้บน XAMPP:

1. **เวอร์ชัน PHP + Modern SaaS Dashboard (`index.php`, `equipment.php`, `process.php`)**
   - หน้าหลักแบบ SPA สลับบทบาทผู้ใช้ (ลูกค้า / ช่างซ่อม / แดชบอร์ด / เข้าสู่ระบบ)
   - รองรับการเปิดใบรับซ่อมผ่าน HTTP `POST` พร้อม Server-side Validation (`process.php`)
   - มีหน้าค้นหารายการอุปกรณ์สำรองจาก **PHP Array** ผ่าน HTTP `GET` (`equipment.php`) แบบ Partial Search (พิมพ์บางคำก็ค้นเจอ) โดยไม่ใช้ฐานข้อมูล

2. **เวอร์ชัน Static Frontend Prototype (`index.html`, `devices.html`, `device-detail.html`, `borrow.html`)**
   - พัฒนาด้วย HTML5 + CSS3 + Vanilla JavaScript ล้วน (`assets/`)
   - โฟลว์ลูกค้าครบตั้งแต่ค้นหาสถานะ 6 ขั้นตอน → ดูอุปกรณ์สำรอง 9 รายการ → ดูรายละเอียด → กรอกฟอร์มขอยืมพร้อมวาดลายเซ็นบน Canvas และตรวจสอบความยินยอม PDPA

---

## ความสามารถหลักของระบบ

### 1. สำหรับลูกค้า (Public / Customer)
- **ติดตามสถานะงานซ่อม (6 ขั้นตอน):** รับเรื่องส่งซ่อม → ตรวจเช็กอาการ → รออะไหล่ / อนุมัติราคา → กำลังซ่อม → ซ่อมเสร็จสิ้น → รับเครื่องแล้ว
- **ค้นหาได้ทั้ง Tracking ID และเบอร์โทรศัพท์:** พร้อมปกปิดข้อมูลเบอร์โทรบางส่วนและข้อความแจ้งสิทธิ์ตามแนวทาง PDPA
- **ใบเสนอราคา (Quotation):** แสดงรายการค่าอะไหล่/ค่าบริการ และปุ่มจำลองการอนุมัติหรือปฏิเสธการซ่อม
- **ยืมอุปกรณ์สำรองระหว่างซ่อม:** ดูสถานะพร้อมให้ยืม / ถูกยืม / ซ่อมบำรุง, ค่ามัดจำ, ระยะเวลายืมสูงสุด, กรอกฟอร์มพร้อม Validation และลงนามบน Canvas

### 2. สำหรับช่างซ่อมและผู้ดูแลระบบ (Staff / Admin — ใน `index.php`)
- **สลับบทบาทผู้ใช้งาน:** หน้าลูกค้า, หน้าช่างซ่อมอัปเดตสถานะ, แดชบอร์ดสรุปภาพรวม และหน้าจำลองเข้าสู่ระบบ
- **เปิดใบรับซ่อมใหม่ (`process.php`):** ตรวจสอบชื่อ, เบอร์มือถือไทย (10 หลักขึ้นต้น `06`, `08`, `09`), รุ่นอุปกรณ์, อาการเสีย และป้องกัน XSS ด้วย `htmlspecialchars()`
- **ค้นหาอุปกรณ์สำรองฝั่งเซิร์ฟเวอร์ (`equipment.php`):** ค้นหาแบบไม่จำกัดตัวพิมพ์เล็ก-ใหญ่ (`mb_stripos`), รองรับคำค้นภาษาไทย/อังกฤษหลายคำ, กรองตามสถานะ และไฮไลต์คำที่พบ

---

## โครงสร้างไฟล์โปรเจค

```text
ชนิสรา mobileapp20/
├── index.php                     # หน้าหลัก Modern SaaS Dashboard (SPA + PHP entry)
├── process.php                   # ตัวรับฟอร์มเปิดใบรับซ่อม (POST + Server-side Validation)
├── equipment.php                 # หน้าค้นหาอุปกรณ์สำรองจาก PHP Array (?q=...&status=...)
├── data/
│   └── loan_inventory.php        # ข้อมูลอุปกรณ์สำรอง 11 รายการ (PHP Array)
├── includes/
│   └── search_functions.php      # ฟังก์ชันค้นหา, ตัดคำ, ไฮไลต์คำ และสร้าง URL
├── css/                          # สไตล์สำหรับเวอร์ชัน PHP SaaS
│   ├── main.css
│   ├── components.css
│   ├── responsive.css
│   └── search-page.css
├── js/                           # สคริปต์สำหรับเวอร์ชัน PHP SaaS
│   ├── app.js
│   ├── mock-data.js
│   └── validation.js
│
├── index.html                    # [Static Prototype] หน้าแรก + ติดตามสถานะงานซ่อม
├── devices.html                  # [Static Prototype] รายการอุปกรณ์สำรองให้ยืม
├── device-detail.html            # [Static Prototype] รายละเอียดอุปกรณ์ (?id=...)
├── borrow.html                   # [Static Prototype] ฟอร์มขอยืมอุปกรณ์ + ลายเซ็น Canvas
├── serve.ps1                     # Static HTTP Server สำหรับทดสอบบน Windows (พอร์ต 8787)
├── assets/                       # CSS/JS สำหรับ Static Prototype
│   ├── css/styles.css
│   └── js/
│       ├── data.js               # ข้อมูลจำลองงานซ่อม 3 งาน และอุปกรณ์ 9 รายการ
│       ├── app.js
│       ├── track.js
│       ├── devices.js
│       ├── device-detail.js
│       └── borrow.js
│
├── docs/                         # เอกสาร Requirement และ Design ต้นฉบับ
│   ├── DESIGN.md (1).md
│   └── ชนิสรา Requirements.md (1).md
├── Report-1.md                   # รายงานสรุปการพัฒนาหน้าค้นหา PHP Array
└── README.md
```

---

## วิธีเปิดใช้งานและทดสอบ

### วิธีที่ 1: รันเวอร์ชัน PHP ผ่าน XAMPP (แนะนำสำหรับ `index.php`, `equipment.php`, `process.php`)
1. เปิด **XAMPP Control Panel** แล้วกด Start **Apache**
2. วางโฟลเดอร์โปรเจคไว้ใน `C:\xampp\htdocs\`
3. เปิดเบราว์เซอร์ไปที่:
   - หน้าหลัก SaaS Dashboard: `http://localhost/ชนิสรา%20mobileapp20/index.php`
   - หน้าค้นหาอุปกรณ์ (PHP Array): `http://localhost/ชนิสรา%20mobileapp20/equipment.php`

### วิธีที่ 2: รันเวอร์ชัน Static Prototype (`index.html`)
- **เปิดไฟล์โดยตรง:** ดับเบิลคลิกไฟล์ `index.html` (ใช้ข้อมูลจาก `assets/js/data.js` โดยไม่ต้องมีเซิร์ฟเวอร์)
- **หรือรันผ่าน PowerShell Local Server:**
  ```powershell
  powershell -ExecutionPolicy Bypass -File .\serve.ps1
  ```
  จากนั้นเปิดเบราว์เซอร์ไปที่ `http://localhost:8787`

### การทดสอบมุมมองมือถือ (Mobile-First)
1. กด `F12` เพื่อเปิด Developer Tools แล้วกด `Ctrl + Shift + M`
2. ทดลองเลือกขนาดหน้าจอ **iPhone SE (375×667)** หรือ **Galaxy S20 (360×800)**
3. ตรวจสอบว่าไม่มี Scrollbar แนวนอน และเมนูนำทางแสดงผลครบถ้วน

---

## ข้อมูลตัวอย่างสำหรับทดสอบ

### ตัวอย่างรหัสติดตามงานซ่อม (Static Prototype — `assets/js/data.js`)
| Tracking ID | เบอร์โทรศัพท์ | อุปกรณ์ | สถานะปัจจุบัน |
|---|---|---|---|
| `REP-2026-0891` | `0812345678` | MacBook Pro 16" (2021) | กำลังตรวจเช็ก |
| `REP-2026-0902` | `0898887766` | ASUS ROG Strix G15 | รออะไหล่ |
| `REP-2026-0863` | `0821112233` | จอภาพ Dell P2422H 24" | ซ่อมเสร็จสิ้น |

### ตัวอย่างคำค้นหาอุปกรณ์ใน `equipment.php`
- พิมพ์คำสั้น ๆ เช่น `โน้ตบุ๊ก`, `Adapter`, `Dell`, `USB-C`, `เมาส์` หรือ `iPad`
- ทดลองตัวกรองสถานะ: **ทั้งหมด** / **พร้อมให้ยืม** / **ไม่ว่าง / ซ่อมบำรุง**

---

## ข้อจำกัดของระบบในเวอร์ชันปัจจุบัน

- **ไม่มีฐานข้อมูล (MySQL):** การอัปเดตสถานะหรือเปิดใบรับซ่อมในหน้าเว็บเป็นการจำลองผลลัพธ์ชั่วคราว (Session / `localStorage`) ไม่ได้บันทึกลงฐานข้อมูลถาวร
- **สแกน QR Code และแจ้งเตือน LINE OA:** เป็นโหมดจำลอง UI สำหรับสาธิต Flow การใช้งาน
- **ลายเซ็นดิจิทัล (`borrow.html`):** วาดบน HTML5 Canvas และตรวจสอบว่ามีการลงนามจริง แต่ยังไม่มี Backend สำหรับเก็บรูปภาพ

---

## เอกสารประกอบในโปรเจค

- ข้อกำหนดระบบ: [docs/ชนิสรา Requirements.md (1).md](docs/ชนิสรา%20Requirements.md%20(1).md)
- เอกสารออกแบบ UI/UX และ Wireframe: [docs/DESIGN.md (1).md](docs/DESIGN.md%20(1).md)
- รายงานการพัฒนาระบบค้นหา PHP Array: [Report-1.md](Report-1.md)
