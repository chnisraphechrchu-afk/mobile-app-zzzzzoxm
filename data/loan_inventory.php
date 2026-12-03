<?php
/**
 * ==============================================================================
 * data/loan_inventory.php
 * แหล่งข้อมูลจำลอง "อุปกรณ์สำรองให้ยืม" (Loan Equipment Inventory)
 * ------------------------------------------------------------------------------
 * ใช้ PHP Array แทนตาราง MySQL ในอนาคต (ตามข้อกำหนด: ยังไม่ใช้ฐานข้อมูล)
 *
 * โครงสร้างของแต่ละรายการ:
 *   code          รหัสครุภัณฑ์ (ใช้แทน Primary Key)
 *   name          ชื่ออุปกรณ์ (ใช้ค้นหาเป็นหลัก)
 *   brand         ยี่ห้อ
 *   category      หมวดหมู่
 *   icon          อีโมจิสำหรับแสดงผล (ไม่ต้องโหลดรูปภาพ)
 *   available     true = พร้อมให้ยืม, false = ไม่ว่าง
 *   status        สถานะเสริม (available | borrowed | maintenance)
 *   current_job_id งานซ่อมที่ผูกอยู่ (ถ้าถูกยืม)
 *   deposit       เงินมัดจำ (บาท)
 *   max_days      จำนวนวันที่ยืมได้สูงสุด
 *   condition     สภาพอุปกรณ์
 *   note          หมายเหตุเพิ่มเติม (ถูกค้นหาด้วย)
 *   keywords      คำพ้องสำหรับค้นหา (ไทย/อังกฤษ) เพื่อให้พิมพ์สั้น ๆ ก็เจอ
 * ==============================================================================
 */

declare(strict_types=1);

return [
    [
        'code' => 'LOAN-NB-001',
        'name' => 'โน้ตบุ๊กสำรอง Dell Vostro 3400 (Core i5, RAM 8GB)',
        'brand' => 'Dell',
        'category' => 'โน้ตบุ๊ก',
        'icon' => '💻',
        'available' => true,
        'status' => 'available',
        'current_job_id' => null,
        'deposit' => 2000,
        'max_days' => 7,
        'condition' => 'สภาพดี แบตเตอรี่ใช้งานได้ประมาณ 4 ชั่วโมง',
        'note' => 'ติดตั้ง Windows 11 และ Microsoft Office พร้อมใช้งาน',
        'keywords' => ['notebook', 'laptop', 'โน้ตบุ๊ก', 'dell', 'vostro'],
    ],
    [
        'code' => 'LOAN-NB-002',
        'name' => 'โน้ตบุ๊กสำรอง Lenovo ThinkPad T490 (Core i7, RAM 16GB)',
        'brand' => 'Lenovo',
        'category' => 'โน้ตบุ๊ก',
        'icon' => '💻',
        'available' => false,
        'status' => 'borrowed',
        'current_job_id' => 'REP-2026-0750',
        'deposit' => 2500,
        'max_days' => 7,
        'condition' => 'สภาพดี คีย์บอร์ดมีรอยสึกเล็กน้อย',
        'note' => 'ถูกยืมอยู่ระหว่างรอลูกค้าคืนเครื่อง',
        'keywords' => ['notebook', 'laptop', 'lenovo', 'thinkpad', 'โน้ตบุ๊ก'],
    ],
    [
        'code' => 'LOAN-NB-003',
        'name' => 'โน้ตบุ๊กสำรอง Acer Aspire 5 A515 (Core i5, RAM 8GB)',
        'brand' => 'Acer',
        'category' => 'โน้ตบุ๊ก',
        'icon' => '💻',
        'available' => true,
        'status' => 'available',
        'current_job_id' => null,
        'deposit' => 2000,
        'max_days' => 7,
        'condition' => 'สภาพดี พัดลมระบายความร้อนทำงานปกติ',
        'note' => 'เหมาะกับงานเอกสาร อีเมล และประชุมออนไลน์',
        'keywords' => ['notebook', 'laptop', 'acer', 'aspire', 'โน้ตบุ๊ก'],
    ],
    [
        'code' => 'LOAN-ADP-096',
        'name' => 'Adapter Apple USB-C 96W + สาย MagSafe 3',
        'brand' => 'Apple',
        'category' => 'อะแดปเตอร์',
        'icon' => '🔌',
        'available' => true,
        'status' => 'available',
        'current_job_id' => null,
        'deposit' => 500,
        'max_days' => 14,
        'condition' => 'ผ่านการตรวจเช็ก หัวต่อไม่หัก',
        'note' => 'รองรับ MacBook Pro 16 นิ้ว',
        'keywords' => ['adapter', 'charger', 'apple', 'magsafe', 'อะแดปเตอร์', 'หัวชาร์จ'],
    ],
    [
        'code' => 'LOAN-ADP-067',
        'name' => 'อะแดปเตอร์ Apple USB-C 67W (หัวชาร์จ MacBook Air)',
        'brand' => 'Apple',
        'category' => 'อะแดปเตอร์',
        'icon' => '🔌',
        'available' => true,
        'status' => 'available',
        'current_job_id' => null,
        'deposit' => 400,
        'max_days' => 14,
        'condition' => 'สภาพดี สายไม่ขาด',
        'note' => 'เหมาะกับ MacBook Air และ MacBook Pro 13 นิ้ว',
        'keywords' => ['adapter', 'charger', 'apple', 'macbook', 'อะแดปเตอร์'],
    ],
    [
        'code' => 'LOAN-ADP-065',
        'name' => 'Adapter Type-C 65W Universal Charger (GaN)',
        'brand' => 'UGREEN',
        'category' => 'อะแดปเตอร์',
        'icon' => '🔌',
        'available' => true,
        'status' => 'available',
        'current_job_id' => null,
        'deposit' => 300,
        'max_days' => 14,
        'condition' => 'สภาพดี ใช้งานได้กับหลายรุ่น',
        'note' => 'มีพอร์ต USB-C 2 พอร์ต และ USB-A 1 พอร์ต',
        'keywords' => ['adapter', 'charger', 'type-c', 'usb-c', 'ugreen', 'อะแดปเตอร์'],
    ],
    [
        'code' => 'LOAN-MON-024',
        'name' => 'จอภาพภายนอก Dell P2422H 24 นิ้ว (IPS, HDMI / DisplayPort)',
        'brand' => 'Dell',
        'category' => 'จอภาพ',
        'icon' => '🖥️',
        'available' => true,
        'status' => 'available',
        'current_job_id' => null,
        'deposit' => 1000,
        'max_days' => 14,
        'condition' => 'ไม่มีเดดพิกเซล ปรับความสูงได้',
        'note' => 'พร้อมสาย HDMI และสายไฟ',
        'keywords' => ['monitor', 'display', 'screen', 'dell', 'จอ', 'จอภาพ'],
    ],
    [
        'code' => 'LOAN-KBM-001',
        'name' => 'ชุดคีย์บอร์ดและเมาส์ Logitech MK120 (USB)',
        'brand' => 'Logitech',
        'category' => 'อุปกรณ์เสริม',
        'icon' => '⌨️',
        'available' => true,
        'status' => 'available',
        'current_job_id' => null,
        'deposit' => 0,
        'max_days' => 14,
        'condition' => 'ปุ่มครบทุกปุ่ม เมาส์คลิกได้ปกติ',
        'note' => 'ไม่ต้องมัดจำ แต่ต้องคืนครบทั้ง 2 ชิ้น',
        'keywords' => ['keyboard', 'mouse', 'logitech', 'คีย์บอร์ด', 'เมาส์'],
    ],
    [
        'code' => 'LOAN-CBL-002',
        'name' => 'สายชาร์จ USB-C to USB-C 2 เมตร 100W',
        'brand' => 'UGREEN',
        'category' => 'อุปกรณ์เสริม',
        'icon' => '🔗',
        'available' => true,
        'status' => 'available',
        'current_job_id' => null,
        'deposit' => 0,
        'max_days' => 14,
        'condition' => 'สภาพดี หัวสายไม่หัก',
        'note' => 'รองรับการชาร์จเร็วสูงสุด 100W',
        'keywords' => ['cable', 'type-c', 'usb-c', 'charger', 'สายชาร์จ', 'สาย'],
    ],
    [
        'code' => 'LOAN-BAG-014',
        'name' => 'กระเป๋าโน้ตบุ๊ก 14 นิ้ว Case Logic',
        'brand' => 'Case Logic',
        'category' => 'อุปกรณ์เสริม',
        'icon' => '🎒',
        'available' => true,
        'status' => 'available',
        'current_job_id' => null,
        'deposit' => 0,
        'max_days' => 14,
        'condition' => 'ซิปใช้งานได้ปกติ',
        'note' => 'มีช่องใส่เอกสารและสายสะพายไหล่',
        'keywords' => ['bag', 'case logic', 'laptop bag', 'กระเป๋า', 'กระเป๋าโน้ตบุ๊ก'],
    ],
    [
        'code' => 'LOAN-TAB-009',
        'name' => 'แท็บเล็ตสำรอง iPad Gen 9 (64GB, Wi-Fi)',
        'brand' => 'Apple',
        'category' => 'แท็บเล็ต',
        'icon' => '📱',
        'available' => false,
        'status' => 'maintenance',
        'current_job_id' => null,
        'deposit' => 1500,
        'max_days' => 7,
        'condition' => 'อยู่ระหว่างตรวจเช็กอาการหน้าจอสัมผัส',
        'note' => 'ปิดให้ยืมชั่วคราวระหว่างซ่อมบำรุง',
        'keywords' => ['tablet', 'ipad', 'apple', 'แท็บเล็ต'],
    ],
];
