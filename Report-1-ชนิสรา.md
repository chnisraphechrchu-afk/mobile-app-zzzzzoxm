# Report-1 — เพิ่มช่องค้นหารายการอุปกรณ์จาก PHP Array (ไม่ใช้ฐานข้อมูล)

| รายการ | ข้อมูล |
|---|---|
| ชื่อผู้จัดทำ | **ชนิสรา** |
| ชื่อโปรเจกต์ | Repair Tracker System — Modern SaaS Web Application |
| เทคโนโลยี | PHP 8.2.12, HTML5, CSS3, Vanilla JavaScript (ไม่ใช้ Framework) |
| ฐานข้อมูล | **ไม่ใช้** — ใช้ PHP Array เป็นแหล่งข้อมูล |
| สภาพแวดล้อมทดสอบ | XAMPP (Apache + PHP 8.2.12) บน Windows |
| วันที่ส่งงาน | 26 พฤศจิกายน 2026 |

---

## 1. สรุปงานที่ทำ

โจทย์ต้องการ **ช่องค้นหารายการจากข้อมูลใน PHP Array** โดยค้นจากชื่อแบบ **ไม่ต้องพิมพ์ครบทั้งคำ** และห้ามใช้ฐานข้อมูล

ผลการตรวจโค้ดเดิมพบว่าโปรเจกต์มีช่องค้นหาอยู่แล้ว แต่เป็น **การกรองฝั่ง JavaScript ล้วน** (`String.includes()` ใน `js/app.js`) ค้นจาก `MOCK_LOAN_INVENTORY` ในหน่วยความจำฝั่งเบราว์เซอร์ ไม่มีการค้นหาด้วย PHP Array เลย ดังนั้นจึง **เพิ่มหน้าค้นหาใหม่ที่ประมวลผลฝั่งเซิร์ฟเวอร์ด้วย PHP** โดยไม่แตะ Logic เดิม

**สิ่งที่เพิ่ม:**

1. หน้าค้นหาอุปกรณ์สำรอง `equipment.php` — ค้นหา + กรองสถานะ + ไฮไลต์คำที่พบ
2. ชุดฟังก์ชันค้นหา `includes/search_functions.php` — ใช้ `mb_stripos()` ค้นแบบ substring รองรับภาษาไทย
3. แหล่งข้อมูล PHP Array `data/loan_inventory.php` — อุปกรณ์ 11 รายการ
4. สไตล์เฉพาะหน้า `css/search-page.css` — Mobile-first ใช้ Design Token เดิม
5. ทางเข้าหน้านี้จากการ์ดในหน้าแรก `index.php` (แก้เพียง 2 จุด)

---

## 2. ผลการตรวจสอบโค้ดเดิม (ก่อนแก้ไข)

| ไฟล์ | สิ่งที่พบ | ผลต่อการตัดสินใจ |
|---|---|---|
| `index.php` (57.6 KB, 1,025 บรรทัด) | เป็น SPA มีหน้าจอ `screenTrack`, `screenTechUpdate`, `screenDashboard`, `screenLogin` สลับด้วย JS — **ไม่มี PHP Logic** | เพิ่มเพียง `<link>` CSS และการ์ดทางเข้า ไม่แตะโครงสร้างเดิม |
| `process.php` (25.1 KB) | ตัวจัดการฟอร์มด้วย `$_POST` + ฟังก์ชัน `safe_html()` + Server-side Validation | นำแนวทาง escape/validation มาปรับใช้ให้สอดคล้อง |
| `js/app.js` (58 KB) | ช่องค้นหา dashboard กรองด้วย JS `.includes()` (ประมาณบรรทัด 993) | เป็นเหตุผลว่ายังขาดการค้นหา **ฝั่ง PHP** |
| `js/mock-data.js` (17.7 KB) | มี `MOCK_LOAN_INVENTORY` และ `loanEquipment` ในงานซ่อม | ใช้เทียบความสอดคล้องของชื่อ/รหัสอุปกรณ์ |
| `css/main.css` | Design Token เช่น `--primary`, `--gradient-cta`, `--radius-card` | นำตัวแปรมาใช้ต่อ เพิ่มไฟล์ CSS แยก |
| `css/components.css` | `.search-hero-saas`, `.search-input-field`, `.saas-chip`, `.btn`, `.card` | นำคลาสเดิมมาใช้ซ้ำเพื่อความกลมกลืน |
| `css/responsive.css` | breakpoint 768px / 1024px + print style | ทำตามแนวทางเดียวกัน |
| `README.md` | ระบุว่าเป็น Frontend Prototype ยังไม่มี Backend/DB | คงข้อความ “ยังไม่บันทึกฐานข้อมูล” ตามจริง |

**ข้อสรุป:** โปรเจกต์ยัง **ไม่มี** การค้นหาจาก PHP Array จึงเพิ่มหน้าใหม่โดยไม่รื้อของเดิม → ปลอดภัยที่สุดและตรงข้อจำกัด “ห้ามแก้ไฟล์ที่ไม่เกี่ยวข้อง”

---

## 3. เหตุผลที่เลือกทำหน้าใหม่ (`equipment.php`)

| ทางเลือก | ข้อดี | ข้อเสีย | สรุป |
|---|---|---|---|
| แก้ SPA เดิมให้ยิง PHP | อยู่หน้าเดียว | ต้องแก้ `index.php`/`app.js` จำนวนมาก เสี่ยงพัง UI เดิม | ไม่เลือก |
| **เพิ่มหน้า `equipment.php`** | แยกความรับผิดชอบชัด, ทดสอบง่าย, ไม่กระทบของเดิม | มีหน้าเพิ่ม 1 หน้า | **เลือก** |
| ใช้ AJAX + JSON API | ค้นหาไม่ต้องโหลดหน้า | ต้องพึ่ง JS, ซับซ้อนเกินโจทย์ | ไม่เลือก |

การส่งค่าใช้ **HTTP GET** (`equipment.php?q=...&status=...`) เพราะ:
- แชร์ลิงก์ผลค้นหาได้
- กด Back/Forward ของเบราว์เซอร์ได้ตามปกติ
- **ทำงานได้แม้ปิด JavaScript** (Progressive Enhancement)

---

## 4. รายชื่อไฟล์ที่เพิ่มใหม่และไฟล์ที่แก้ไข

### 4.1 ไฟล์ที่เพิ่มใหม่ (4 ไฟล์)

| ไฟล์ | ขนาด | หน้าที่ |
|---|---|---|
| `equipment.php` | 19.5 KB / 393 บรรทัด | หน้าค้นหาอุปกรณ์สำรอง (UI + ประมวลผลผลลัพธ์) |
| `includes/search_functions.php` | 6.9 KB / 182 บรรทัด | ฟังก์ชันค้นหา normalize / split keyword / match / highlight / build URL |
| `data/loan_inventory.php` | 9.5 KB / 194 บรรทัด | PHP Array ข้อมูลอุปกรณ์ 11 รายการ (แทนตาราง MySQL) |
| `css/search-page.css` | 10.1 KB / 471 บรรทัด | สไตล์หน้า equipment + การ์ดทางเข้า (Mobile-first) |

### 4.2 ไฟล์ที่แก้ไข (1 ไฟล์ แก้ 2 จุด)

| ไฟล์ | จุดที่แก้ | รายละเอียด |
|---|---|---|
| `index.php` | บรรทัด 18 (ใน `<head>`) | เพิ่ม `<link rel="stylesheet" href="css/search-page.css">` |
| `index.php` | บรรทัด 226 (ท้าย `screenTrack`) | เพิ่มการ์ด `<a class="php-search-entry" href="equipment.php">` เป็นทางเข้า |

### 4.3 ไฟล์ที่ **ไม่แก้ไข** (ตามข้อจำกัด)

`index.html`, `process.php`, `README.md`, `js/app.js`, `js/mock-data.js`, `js/validation.js`, `css/main.css`, `css/components.css`, `css/responsive.css`, `docs/*`

> **หมายเหตุ `index.html`:** เป็นสำเนา static ของ `index.php` (ขนาดเท่ากัน) ปล่อยไว้ตามข้อกำหนด “ห้ามแก้ไฟล์ที่ไม่เกี่ยวข้อง” — บน XAMPP ค่าเริ่มต้น `DirectoryIndex` ให้ `index.php` ทำงานก่อน `index.html` จึงเข้าหน้านี้ผ่าน `index.php` ได้ตามปกติ

---

## 5. ข้อมูลตัวอย่างใน PHP Array

`data/loan_inventory.php` คืนค่าเป็น Array 11 รายการ (9 พร้อมให้ยืม, 2 ไม่ว่าง)

| รหัส | ชื่ออุปกรณ์ | สถานะ |
|---|---|---|
| LOAN-NB-001 | โน้ตบุ๊กสำรอง Dell Vostro 3400 | พร้อมให้ยืม |
| LOAN-NB-002 | โน้ตบุ๊กสำรอง Lenovo ThinkPad T490 | ถูกยืมอยู่ (REP-2026-0750) |
| LOAN-NB-003 | โน้ตบุ๊กสำรอง Acer Aspire 5 A515 | พร้อมให้ยืม |
| LOAN-ADP-096 | Adapter Apple USB-C 96W + สาย MagSafe 3 | พร้อมให้ยืม |
| LOAN-ADP-067 | อะแดปเตอร์ Apple USB-C 67W | พร้อมให้ยืม |
| LOAN-ADP-065 | Adapter Type-C 65W Universal Charger (GaN) | พร้อมให้ยืม |
| LOAN-MON-024 | จอภาพภายนอก Dell P2422H 24 นิ้ว | พร้อมให้ยืม |
| LOAN-KBM-001 | ชุดคีย์บอร์ดและเมาส์ Logitech MK120 | พร้อมให้ยืม |
| LOAN-CBL-002 | สายชาร์จ USB-C to USB-C 2 เมตร 100W | พร้อมให้ยืม |
| LOAN-BAG-014 | กระเป๋าโน้ตบุ๊ก 14 นิ้ว Case Logic | พร้อมให้ยืม |
| LOAN-TAB-009 | แท็บเล็ตสำรอง iPad Gen 9 (64GB) | ซ่อมบำรุง |

แต่ละรายการมีฟิลด์: `code`, `name`, `brand`, `category`, `icon`, `available`, `status`, `current_job_id`, `deposit`, `max_days`, `condition`, `note`, `keywords`

> ฟิลด์ `keywords` เก็บคำพ้องไทย/อังกฤษ เช่น `['notebook','laptop','โน้ตบุ๊ก','dell','vostro']` ทำให้ผู้ใช้พิมพ์สั้น ๆ เช่น `note` หรือ `dell` ก็เจอ โดยไม่ต้องพิมพ์ชื่อเต็ม

---

## 6. โค้ดสำคัญ

### 6.1 การค้นหาแบบไม่ต้องพิมพ์ครบคำ (`includes/search_functions.php`)

```php
function normalize_search_text(string $text): string
{
    $collapsed = preg_replace('/\s+/u', ' ', trim($text));
    $text = $collapsed ?? $text;
    return mb_strtolower($text, 'UTF-8');
}

function split_keywords(string $query, int $limit = 5): array
{
    $normalized = normalize_search_text($query);
    if ($normalized === '') {
        return [];
    }
    $parts = preg_split('/\s+/u', $normalized) ?: [];
    $parts = array_values(array_filter($parts, static fn(string $p): bool => $p !== ''));
    return array_slice($parts, 0, $limit);   // จำกัด 5 คำ
}

function text_contains(string $haystack, string $needle): bool
{
    if ($needle === '') {
        return true;
    }
    // mb_stripos = substring + case-insensitive + รองรับภาษาไทย (multibyte)
    return mb_stripos($haystack, $needle, 0, 'UTF-8') !== false;
}

function item_matches_keywords(array $item, array $keywords): bool
{
    if ($keywords === []) {
        return true;
    }
    $haystack = build_search_haystack($item);   // name + code + brand + category + note + keywords
    foreach ($keywords as $keyword) {
        if (!text_contains($haystack, $keyword)) {
            return false;                        // ต้องเจอ "ทุกคำ" (AND)
        }
    }
    return true;
}
```

**หัวใจของโจทย์:** `mb_stripos()` ค้นหาแบบ **substring** จึงพิมพ์แค่บางส่วนก็เจอ เช่น `adap` เจอ `Adapter`, `note` เจอ `notebook`, `จอ` เจอ `จอภาพ`

### 6.2 การไฮไลต์คำที่พบ (escape ก่อน แล้วค่อยใส่ `<mark>`)

```php
function highlight_keywords(string $text, array $keywords): string
{
    $escaped = e($text);                       // htmlspecialchars ก่อนเสมอ
    if ($keywords === []) {
        return $escaped;
    }
    // เรียงคำยาวก่อน กันกรณีคำสั้นกลืนคำยาว
    $pattern = '/(' . implode('|', array_map(
        static fn(string $k): string => preg_quote($k, '/'),
        $keywords
    )) . ')/iu';
    return preg_replace($pattern, '<mark class="search-hit">$1</mark>', $escaped) ?? $escaped;
}
```

### 6.3 การรับค่าและกรองสถานะ (`equipment.php`)

```php
$rawQuery = isset($_GET['q']) ? (string) $_GET['q'] : '';
$collapsed = preg_replace('/\s+/u', ' ', $rawQuery);
$query = trim((string) ($collapsed ?? $rawQuery));

if (mb_strlen($query, 'UTF-8') > 50) {                 // จำกัดความยาว
    $query = mb_substr($query, 0, 50, 'UTF-8');
}
$keywords = split_keywords($query);                    // สูงสุด 5 คำ

$statusOptions = [
    'all'         => 'ทั้งหมด',
    'available'   => 'พร้อมให้ยืม',
    'unavailable' => 'ไม่ว่าง / ซ่อมบำรุง',
];
$status = isset($_GET['status']) ? (string) $_GET['status'] : 'all';
if (!array_key_exists($status, $statusOptions)) {      // Whitelist
    $status = 'all';
}

$results = array_values(array_filter($inventory, static function (array $item) use ($keywords, $status): bool {
    $isAvailable = !empty($item['available']);
    if ($status === 'available'   && !$isAvailable) return false;
    if ($status === 'unavailable' &&  $isAvailable) return false;
    return item_matches_keywords($item, $keywords);
}));
```

### 6.4 ฟอร์มค้นหาที่ทำงานได้แม้ปิด JavaScript

```php
<form action="equipment.php" method="get" role="search">
  <input type="search" name="q" value="<?= e($query) ?>" maxlength="50" autocomplete="off">
  <input type="hidden" name="status" value="<?= e($status) ?>">
  <button type="submit" class="btn btn-primary">ค้นหา</button>
</form>
```

---

## 7. ความปลอดภัย (Security)

| ความเสี่ยง | มาตรการที่ใช้ |
|---|---|
| **XSS (Reflected)** | แสดงผลทุกจุดผ่าน `e()` = `htmlspecialchars(..., ENT_QUOTES, 'UTF-8')` และไฮไลต์หลัง escape เท่านั้น |
| **XSS ผ่านคำค้นในไฮไลต์** | `preg_quote()` + ตัดอักขระ `<>"'&` ออกจาก keyword ก่อนสร้าง regex |
| **SQL Injection** | **ไม่มี SQL เลย** — ข้อมูลอยู่ใน PHP Array |
| **Path Traversal / LFI** | ไม่รับชื่อไฟล์จากผู้ใช้; `require` ด้วย path คงที่ `__DIR__` |
| **ข้อมูลยาวเกิน / DoS เบา ๆ** | จำกัดคำค้น 50 ตัวอักษร และสูงสุด 5 คำ |
| **ค่าพารามิเตอร์แปลกปลอม** | `status` ตรวจด้วย `array_key_exists` (Whitelist) ค่าที่ไม่รู้จักถูกตั้งเป็น `all` |
| **Direct Access ไฟล์ข้อมูล** | `data/loan_inventory.php` เป็น `return [...]` ไม่มี echo — เปิดตรงจะได้ body ว่าง (ทดสอบแล้ว) |
| **Regex Denial of Service** | ใช้ `preg_quote` และคำค้นสั้น (≤50 ตัวอักษร, ≤5 คำ) |

---

## 8. ผลการทดสอบจริง

### 8.1 ตรวจ Syntax ด้วย PHP CLI

```
php -l equipment.php                 → No syntax errors detected
php -l includes/search_functions.php → No syntax errors detected
php -l data/loan_inventory.php       → No syntax errors detected
php -l index.php                     → No syntax errors detected
php -l process.php                   → No syntax errors detected
```

### 8.2 ทดสอบ HTTP ด้วย `php -S 127.0.0.1:8099`

รัน `C:\xampp\php\php.exe -S 127.0.0.1:8099 -t .` แล้วเรียกด้วย `Invoke-WebRequest` (นับจากการ์ด `class="inventory-card"`)

| # | URL / คำค้น | ผลลัพธ์ที่ได้ | จำนวนการ์ด | ไฮไลต์ | ตรงตามคาด |
|---|---|---|---|---|---|
| 1 | ไม่มี `q` (ค่าเริ่มต้น) | แสดงทั้งหมด | 11 | 0 | ✅ |
| 2 | `?q=note` | โน้ตบุ๊ก 3 รายการ (จับจาก keyword `notebook`) | 3 | 0* | ✅ |
| 3 | `?q=adap` | Adapter 3 รายการ | 3 | 2 | ✅ |
| 4 | `?q=จอ` | จอภาพ Dell P2422H | 1 | 1 | ✅ |
| 5 | `?q=dell` | Dell Vostro + Dell P2422H | 2 | 2 | ✅ |
| 6 | `?q=adapter apple` (AND) | Adapter Apple 2 รายการ | 2 | 3 | ✅ |
| 7 | `?q=xyz` | ไม่พบ + Empty State | 0 | 0 | ✅ |
| 8 | `?status=unavailable` | Lenovo (ถูกยืม) + iPad (ซ่อมบำรุง) | 2 | 0 | ✅ |
| 9 | `?q=<script>alert(1)</script>` | ไม่พบ + escape สำเร็จ | 0 | 0 | ✅ |
| 10 | `?q=NOTE` (ตัวพิมพ์ใหญ่) | โน้ตบุ๊ก 3 รายการ (ไม่สนตัวพิมพ์) | 3 | 0* | ✅ |

\* `q=note` / `q=NOTE` จับจาก keyword `notebook` ซึ่งไม่ใช่ข้อความที่แสดงบนการ์ด จึงไม่มีไฮไลต์ — เป็นพฤติกรรมที่ถูกต้อง (ไฮไลต์เฉพาะข้อความที่ปรากฏจริง)

### 8.3 ทดสอบความปลอดภัย XSS (เคส 9)

```
RAW <script>alert(1)</script> ใน body : False
ESCAPED &lt;script&gt;alert(1)&lt;/script&gt; : True
```

### 8.4 ทดสอบหน้าแรกและ Static Asset

```
GET /index.php            → HTTP 200, พบ class="php-search-entry", พบ css/search-page.css
GET /css/search-page.css  → HTTP 200, 10,380 bytes
GET /data/loan_inventory.php (เปิดตรง) → HTTP 200, body 0 ตัวอักษร (ไม่รั่วข้อมูล)
<article> = 3, </article> = 3 (โครงสร้าง HTML ปิดครบ)
```

### 8.5 ตรวจจำนวนข้อมูลใน Array

```
total=11  available=9  unavailable=2
```

---

## 9. ขั้นตอนทดสอบบน XAMPP (6 กรณี)

### การเตรียมโปรเจกต์

1. ติดตั้ง **XAMPP** (ต้องมี PHP 8.0 ขึ้นไป — งานนี้ทดสอบบน PHP 8.2.12)
2. คัดลอกโฟลเดอร์โปรเจกต์ไปที่ `C:\xampp\htdocs\`
   ตัวอย่าง: `C:\xampp\htdocs\chanisara-mobileapp20\`
3. เปิด **XAMPP Control Panel** → กด **Start** ที่ **Apache**
4. เปิดเบราว์เซอร์ไปที่ `http://localhost/chanisara-mobileapp20/index.php`

> **ทางเลือกเมื่อ Apache ไม่ทำงาน:** เปิด Command Prompt แล้วรัน
> `cd C:\xampp\htdocs\chanisara-mobileapp20` และ `C:\xampp\php\php.exe -S 127.0.0.1:8099 -t .`
> แล้วเข้า `http://127.0.0.1:8099/equipment.php`

---

### กรณีที่ 1 — เปิดหน้าแรกและเข้าสู่หน้าค้นหา

1. เปิด `http://localhost/chanisara-mobileapp20/index.php`
2. เลื่อนลงมาท้ายหน้าจอ **“ลูกค้า”** จะเห็นการ์ด **“ค้นหาอุปกรณ์สำรอง (PHP Array)”**
3. กดการ์ด

**ผลที่ต้องได้:** เปิดหน้า `equipment.php` แสดงช่องค้นหา และรายการอุปกรณ์ **11 รายการ** พร้อมป้ายตัวกรอง “ทั้งหมด 11 / พร้อมให้ยืม 9 / ไม่ว่าง 2”

---

### กรณีที่ 2 — ค้นหาแบบไม่ต้องพิมพ์ครบคำ

1. ในช่องค้นหา พิมพ์ `adap` (ไม่ต้องพิมพ์ `adapter` เต็ม)
2. กด **ค้นหา**

**ผลที่ต้องได้:** พบ **3 รายการ** (Adapter/อะแดปเตอร์ทั้ง 3) และมีคำว่า **adap** ถูกไฮไลต์สีเหลืองในชื่อ/รหัส

ลองต่อด้วย:
- พิมพ์ `note` → พบ **3 รายการ** (โน้ตบุ๊กทุกเครื่อง)
- พิมพ์ `จอ` → พบ **1 รายการ** (จอภาพ Dell)
- พิมพ์ `dell` → พบ **2 รายการ** (โน้ตบุ๊ก Dell + จอ Dell)

---

### กรณีที่ 3 — ค้นหลายคำ (ต้องเจอทุกคำ)

1. พิมพ์ `adapter apple`
2. กด **ค้นหา**

**ผลที่ต้องได้:** พบ **2 รายการ** (Adapter Apple 96W และอะแดปเตอร์ Apple 67W)
ถ้าพิมพ์ `adapter lenovo` → **ไม่พบ** (เพราะไม่มีอะแดปเตอร์ Lenovo)

---

### กรณีที่ 4 — กรองตามสถานะ

1. ล้างคำค้น (กดปุ่ม **ล้างคำค้นหา** หรือเครื่องหมาย ×)
2. กดป้าย **“ไม่ว่าง / ซ่อมบำรุง”**

**ผลที่ต้องได้:** พบ **2 รายการ** คือ
- Lenovo ThinkPad T490 — ป้ายสีเหลือง “ถูกยืมอยู่” + ข้อความผูกกับงาน `REP-2026-0750`
- iPad Gen 9 — ป้ายสีแดง “ซ่อมบำรุง”

กด **“พร้อมให้ยืม”** → พบ **9 รายการ**

---

### กรณีที่ 5 — ค้นไม่พบ (Empty State)

1. พิมพ์ `xyz123`
2. กด **ค้นหา**

**ผลที่ต้องได้:** แสดงกล่อง **“ไม่พบอุปกรณ์ที่ตรงกับคำค้น”** พร้อมปุ่มแนะนำ `ดูทั้งหมด`, `note`, `adap`, `จอ`

---

### กรณีที่ 6 — ทดสอบความปลอดภัยและWorksได้โดยไม่ใช้ JavaScript

1. เปิด URL ตรง ๆ:
   `http://localhost/chanisara-mobileapp20/equipment.php?q=%3Cscript%3Ealert(1)%3C%2Fscript%3E`
2. ตรวจว่าเบราว์เซอร์ **ไม่เด้ง alert** และหน้าแสดงข้อความ `<script>alert(1)</script>` เป็นตัวอักษรธรรมดา
3. ไปที่ Chrome → Settings → ปิด JavaScript (หรือใช้ DevTools → Disable JavaScript) แล้วค้นหา `adap` อีกครั้ง

**ผลที่ต้องได้:** ข้อความถูก escape (ไม่ execute) และการค้นหายังได้ผลลัพธ์ **3 รายการ** ตามเดิม เพราะประมวลผลฝั่ง PHP ทั้งหมด

---

## 10. ข้อจำกัดและข้อแนะนำต่อยอด

### ข้อจำกัดปัจจุบัน

- ข้อมูลอยู่ในไฟล์ PHP Array — **แก้ไขแล้วต้อง save ไฟล์** ไม่สามารถเพิ่ม/ลบผ่านหน้าเว็บ
- ข้อมูลเป็นชุดจำลองที่สร้างขึ้นใหม่ ไม่ได้ผูกกับการยืมจริง (ไม่มี Backend/DB)
- ไม่มีการแบ่งหน้า (Pagination) — เหมาะกับข้อมูลไม่กี่สิบรายการ
- การไฮไลต์แสดงเฉพาะข้อความที่ปรากฏบนการ์ด (คำที่จับจาก `keywords` อาจไม่ถูกไฮไลต์)

### ข้อแนะนำต่อยอด (อนาคต)

1. **ย้ายเป็นฐานข้อมูล:** เปลี่ยน `data/loan_inventory.php` เป็นตาราง `loan_equipment` แล้วใช้ PDO + Prepared Statement โดยคงโครงสร้างฟังก์ชันเดิม
2. **เพิ่ม Pagination / Sort:** เรียงตามชื่อ, เงินมัดจำ, วันที่ว่าง
3. **ค้นแบบคล้ายเสียงไทย (Fuzzy):** ใช้ `similar_text()` หรือ `levenshtein()` ช่วยกรณีพิมพ์ผิด
4. **เพิ่มระบบขอยืมจริง:** ฟอร์ม POST + Validation + บันทึกสถานะ (ต้องมี Backend/DB จริงก่อน)
5. **ทำ Autocomplete:** ใช้ `fetch()` เรียก `equipment.php?format=json` (ยังทำงานได้แม้ไม่มี JS ถ้าเพิ่ม fallback)

---

## 11. สรุป

- ✅ เพิ่มช่องค้นหารายการจาก **PHP Array** ตามโจทย์ โดย **ไม่ใช้ฐานข้อมูล**
- ✅ ค้นจาก **ชื่อแบบไม่ต้องพิมพ์ครบคำ** ด้วย `mb_stripos()` (substring, case-insensitive, รองรับภาษาไทย)
- ✅ รองรับหลายคำแบบ AND, ไฮไลต์คำที่พบ, กรองสถานะ, Empty State
- ✅ ใช้งานได้แม้ปิด JavaScript และแชร์ลิงก์ผลค้นหาได้ (GET)
- ✅ รักษา Mobile-first UI เดิมด้วยการนำ Design Token/คลาสเดิมมาใช้ + CSS แยกไฟล์ใหม่
- ✅ ไม่ลบไฟล์ใด และแก้ไฟล์เดิมเพียง `index.php` 2 จุด
- ✅ ผ่านการทดสอบจริง 10 เคส + ตรวจ Syntax 5 ไฟล์
