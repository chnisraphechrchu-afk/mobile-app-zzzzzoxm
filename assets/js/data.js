/* ==========================================================================
   data.js — ข้อมูลจำลอง (Mock Data) ใช้แทนฐานข้อมูล
   --------------------------------------------------------------------------
   หมายเหตุ: ไฟล์นี้ไม่มีส่วนใดติดต่อเซิร์ฟเวอร์
   ใช้สำหรับสาธิต UI/UX และตรวจสอบ Form Validation เท่านั้น
   ========================================================================== */

window.AppData = {
  /* ---------- สถานะงานซ่อม (FR-02) ---------- */
  STATUS: {
    received: { label: "รับเรื่องแล้ว", tone: "info" },
    checking: { label: "กำลังตรวจเช็ก", tone: "warning" },
    waiting_parts: { label: "รออะไหล่", tone: "warning" },
    repairing: { label: "กำลังซ่อม", tone: "info" },
    done: { label: "ซ่อมเสร็จสิ้น", tone: "success" },
    picked_up: { label: "รับเครื่องแล้ว", tone: "success" },
    problem: { label: "รอลูกค้าติดต่อกลับ", tone: "danger" }
  },

  /* ---------- ขั้นตอนการซ่อม 6 ขั้น (ตรงกับ FR-02) ---------- */
  REPAIR_STEPS: [
    { key: "received", label: "รับเรื่องส่งซ่อม" },
    { key: "checking", label: "ตรวจเช็กอาการ" },
    { key: "waiting_parts", label: "รออะไหล่ / อนุมัติราคา" },
    { key: "repairing", label: "กำลังซ่อม" },
    { key: "done", label: "ซ่อมเสร็จสิ้น" },
    { key: "picked_up", label: "รับเครื่องแล้ว" }
  ],

  /* ---------- งานซ่อมตัวอย่าง 3 งาน ---------- */
  JOBS: [
    {
      id: "REP-2026-0891",
      customer: "คุณสมชาย ใจดี",
      phone: "0812345678",
      device: 'MacBook Pro 16" (2021)',
      issue: "แบตเตอรี่เสื่อม เครื่องดับเองเมื่อเหลือ 30%",
      receivedAt: "2026-03-12",
      status: "checking",
      photos: 3,
      quotation: [
        { label: "เปลี่ยนแบตเตอรี่", price: 2500 },
        { label: "ค่าบริการ", price: 500 }
      ],
      quotationStatus: "pending",
      loan: {
        eligible: true,
        deviceId: "adapter-96w",
        reason: "งานซ่อมใช้เวลามากกว่า 3 วัน",
        date: "2026-03-13"
      },
      history: {
        received: { date: "2026-03-12", time: "09:30" },
        checking: { date: "2026-03-13", time: "10:15" }
      }
    },
    {
      id: "REP-2026-0902",
      customer: "คุณมานี รักเรียน",
      phone: "0898887766",
      device: "ASUS ROG Strix G15",
      issue: "เปิดไม่ติด มีเสียงร้องดัง (Beep Code)",
      receivedAt: "2026-03-10",
      status: "waiting_parts",
      photos: 5,
      quotation: [
        { label: "Mainboard Chip IC", price: 1200 },
        { label: "พัดลมระบายความร้อน (ชุด)", price: 850 },
        { label: "ค่าบริการ", price: 600 }
      ],
      quotationStatus: "approved",
      loan: {
        eligible: true,
        deviceId: "notebook-02",
        reason: "รออะไหล่จากต่างประเทศประมาณ 7 วัน",
        date: "2026-03-11"
      },
      history: {
        received: { date: "2026-03-10", time: "14:00" },
        checking: { date: "2026-03-10", time: "16:40" },
        waiting_parts: { date: "2026-03-11", time: "09:05" }
      }
    },
    {
      id: "REP-2026-0863",
      customer: "คุณธนกร แสงทอง",
      phone: "0821112233",
      device: 'จอภาพ Dell P2422H 24"',
      issue: "ภาพกระพริบที่ความละเอียดสูง",
      receivedAt: "2026-02-25",
      status: "done",
      photos: 2,
      quotation: [
        { label: "เปลี่ยนสายสัญญาณ DisplayPort", price: 350 },
        { label: "ค่าบริการ", price: 300 }
      ],
      quotationStatus: "approved",
      loan: { eligible: false, deviceId: null, reason: "", date: "" },
      history: {
        received: { date: "2026-02-25", time: "11:20" },
        checking: { date: "2026-02-26", time: "09:10" },
        waiting_parts: { date: "2026-02-26", time: "15:30" },
        repairing: { date: "2026-02-27", time: "10:00" },
        done: { date: "2026-02-28", time: "17:45" }
      }
    }
  ],

  /* ---------- อุปกรณ์สำรองให้ยืม (FR-06) ---------- */
  DEVICES: [
    {
      id: "adapter-96w",
      name: "อะแดปเตอร์ USB-C 96W",
      brand: "Apple",
      category: "อะแดปเตอร์",
      emoji: "🔌",
      tint: "blue",
      status: "available",
      stock: 3,
      total: 4,
      deposit: 500,
      maxDays: 14,
      summary:
        "อะแดปเตอร์สำรองสำหรับ MacBook Pro ระหว่างที่เครื่องเดิมอยู่ระหว่างซ่อม",
      specs: [
        ["กำลังไฟ", "96W"],
        ["พอร์ตเชื่อมต่อ", "USB-C"],
        ["หัวชาร์จที่รองรับ", "MagSafe 3 / USB-C"],
        ["สภาพ", "ผ่านการตรวจเช็ก 98%"]
      ],
      included: ["อะแดปเตอร์ 96W", "สาย USB-C to MagSafe 3 (2 ม.)", "กล่องใส่"],
      rules: [
        "ต้องมี Tracking ID ของงานซ่อมที่ยังไม่ปิดเคส",
        "มัดจำ 500 บาท คืนเต็มจำนวนเมื่อคืนอุปกรณ์ครบ",
        "ยืมได้ไม่เกิน 14 วัน นับจากวันที่รับอุปกรณ์"
      ],
      condition: "สภาพดี ไม่มีรอยแตก มีรอยขีดข่วนเล็กน้อย",
      location: "สาขาลาดพร้าว · เคาน์เตอร์ 1"
    },
    {
      id: "notebook-02",
      name: "โน้ตบุ๊กสำรอง Notebook #02",
      brand: "Acer",
      category: "โน้ตบุ๊ก",
      emoji: "💻",
      tint: "violet",
      status: "available",
      stock: 1,
      total: 1,
      deposit: 2000,
      maxDays: 7,
      summary:
        "เครื่องสำรองสำหรับใช้งานด่วนระหว่างรอซ่อม เหมาะกับงานเอกสารและอีเมล",
      specs: [
        ["รุ่น", "Aspire 5 A515"],
        ["ซีพียู", "Intel Core i5-1235U"],
        ["หน่วยความจำ", "16 GB"],
        ["ระบบปฏิบัติการ", "Windows 11 Home"]
      ],
      included: ["ตัวเครื่อง", "อะแดปเตอร์ 65W", "กระเป๋าใส่เครื่อง"],
      rules: [
        "ต้องมี Tracking ID ของงานซ่อมที่ยังไม่ปิดเคส",
        "มัดจำ 2,000 บาท คืนเต็มจำนวนเมื่อคืนอุปกรณ์ครบ",
        "ยืมได้ไม่เกิน 7 วัน และต้องสำรองข้อมูลด้วยตนเอง"
      ],
      condition: "สภาพดี แบตเตอรี่ใช้งานได้ประมาณ 5 ชั่วโมง",
      location: "สาขาลาดพร้าว · เคาน์เตอร์ 1"
    },
    {
      id: "monitor-24",
      name: 'จอภาพภายนอก 24" Dell P2422H',
      brand: "Dell",
      category: "จอภาพ",
      emoji: "🖥️",
      tint: "teal",
      status: "available",
      stock: 2,
      total: 2,
      deposit: 1000,
      maxDays: 14,
      summary:
        "จอสำรองสำหรับทำงานระหว่างรอซ่อมเครื่องหลัก พร้อมสายเชื่อมต่อครบ",
      specs: [
        ["ขนาด", '24 นิ้ว (IPS)'],
        ["ความละเอียด", "1920 × 1080"],
        ["พอร์ต", "HDMI / DisplayPort / VGA"],
        ["ขาตั้ง", "ปรับความสูงได้"]
      ],
      included: ["ตัวจอ", "สาย HDMI", "สายไฟ", "ขาตั้ง"],
      rules: [
        "ต้องมี Tracking ID ของงานซ่อมที่ยังไม่ปิดเคส",
        "มัดจำ 1,000 บาท คืนเต็มจำนวนเมื่อคืนอุปกรณ์ครบ",
        "ยืมได้ไม่เกิน 14 วัน ผู้ยืมต้องขนย้ายเอง"
      ],
      condition: "สภาพดี ไม่มีเดดพิกเซล",
      location: "สาขาลาดพร้าว · เคาน์เตอร์ 1"
    },
    {
      id: "keyboard-mouse",
      name: "ชุดคีย์บอร์ด + เมาส์สำรอง",
      brand: "Logitech",
      category: "อุปกรณ์เสริม",
      emoji: "⌨️",
      tint: "amber",
      status: "available",
      stock: 5,
      total: 5,
      deposit: 0,
      maxDays: 14,
      summary: "ชุดคีย์บอร์ดและเมาส์แบบมีสาย สำหรับใช้งานระหว่างรอซ่อม",
      specs: [
        ["คีย์บอร์ด", "Logitech K120 (USB)"],
        ["เมาส์", "Logitech B100 (USB)"],
        ["การเชื่อมต่อ", "USB-A"],
        ["ภาษาคีย์บอร์ด", "ไทย/อังกฤษ"]
      ],
      included: ["คีย์บอร์ด", "เมาส์"],
      rules: [
        "ไม่ต้องมัดจำ แต่ต้องคืนครบทั้ง 2 ชิ้น",
        "ยืมได้ไม่เกิน 14 วัน",
        "หากชำรุดจากการใช้งานผิดวิธี อาจมีค่าเสียหาย"
      ],
      condition: "สภาพดี ปุ่มครบทุกปุ่ม",
      location: "สาขาลาดพร้าว · เคาน์เตอร์ 1"
    },
    {
      id: "adapter-67w",
      name: "อะแดปเตอร์ USB-C 67W",
      brand: "Apple",
      category: "อะแดปเตอร์",
      emoji: "🔌",
      tint: "blue",
      status: "borrowed",
      stock: 0,
      total: 2,
      deposit: 400,
      maxDays: 14,
      summary: "อะแดปเตอร์สำรองสำหรับ MacBook Air / MacBook Pro 13 นิ้ว",
      specs: [
        ["กำลังไฟ", "67W"],
        ["พอร์ตเชื่อมต่อ", "USB-C"],
        ["หัวชาร์จที่รองรับ", "USB-C"]
      ],
      included: ["อะแดปเตอร์ 67W", "สาย USB-C (2 ม.)"],
      rules: [
        "ต้องมี Tracking ID ของงานซ่อมที่ยังไม่ปิดเคส",
        "มัดจำ 400 บาท คืนเต็มจำนวนเมื่อคืนอุปกรณ์ครบ",
        "ยืมได้ไม่เกิน 14 วัน"
      ],
      condition: "อยู่ระหว่างให้ยืม — จะพร้อมให้ยืมอีกครั้งหลังรับคืน",
      location: "สาขาลาดพร้าว · เคาน์เตอร์ 1"
    },
    {
      id: "ipad-9",
      name: "แท็บเล็ตสำรอง iPad Gen 9",
      brand: "Apple",
      category: "แท็บเล็ต",
      emoji: "📱",
      tint: "rose",
      status: "borrowed",
      stock: 0,
      total: 1,
      deposit: 1500,
      maxDays: 7,
      summary: "แท็บเล็ตสำรองสำหรับใช้งานเบื้องต้นระหว่างรอซ่อม",
      specs: [
        ["หน่วยความจำ", "64 GB"],
        ["หน้าจอ", '10.2 นิ้ว'],
        ["การเชื่อมต่อ", "Wi-Fi"],
        ["ระบบปฏิบัติการ", "iPadOS"]
      ],
      included: ["ตัวเครื่อง", "อะแดปเตอร์ 20W", "เคสกันกระแทก"],
      rules: [
        "ต้องมี Tracking ID ของงานซ่อมที่ยังไม่ปิดเคส",
        "มัดจำ 1,500 บาท คืนเต็มจำนวนเมื่อคืนอุปกรณ์ครบ",
        "ยืมได้ไม่เกิน 7 วัน ห้ามติดตั้งบัญชีส่วนตัวถาวร"
      ],
      condition: "อยู่ระหว่างให้ยืม",
      location: "สาขาลาดพร้าว · เคาน์เตอร์ 1"
    },
    {
      id: "usb-c-cable",
      name: "สายชาร์จ USB-C 2 เมตร",
      brand: "UGREEN",
      category: "อุปกรณ์เสริม",
      emoji: "🔗",
      tint: "teal",
      status: "available",
      stock: 6,
      total: 6,
      deposit: 0,
      maxDays: 14,
      summary: "สายชาร์จและส่งข้อมูล USB-C สำหรับใช้ชั่วคราว",
      specs: [
        ["ความยาว", "2 เมตร"],
        ["กำลังไฟสูงสุด", "100W"],
        ["ความเร็วข้อมูล", "480 Mbps"]
      ],
      included: ["สาย USB-C to USB-C"],
      rules: [
        "ไม่ต้องมัดจำ",
        "ยืมได้ไม่เกิน 14 วัน",
        "หากสายขาดหรือชำรุด อาจมีค่าเสียหาย 250 บาท"
      ],
      condition: "สภาพดี หัวสายไม่หัก",
      location: "สาขาลาดพร้าว · เคาน์เตอร์ 1"
    },
    {
      id: "laptop-bag",
      name: 'กระเป๋าโน้ตบุ๊ก 14"',
      brand: "Case Logic",
      category: "อุปกรณ์เสริม",
      emoji: "🎒",
      tint: "amber",
      status: "available",
      stock: 4,
      total: 4,
      deposit: 0,
      maxDays: 14,
      summary: "กระเป๋าสำรองสำหรับขนย้ายเครื่องไปกลับระหว่างซ่อม",
      specs: [
        ["รองรับขนาด", 'โน้ตบุ๊กไม่เกิน 14 นิ้ว'],
        ["กันน้ำ", "ระดับพื้นฐาน"],
        ["ช่องใส่ของ", "2 ช่อง"]
      ],
      included: ["กระเป๋า", "สายสะพายไหล่"],
      rules: [
        "ไม่ต้องมัดจำ",
        "ยืมได้ไม่เกิน 14 วัน",
        "ต้องคืนพร้อมสายสะพายไหล่"
      ],
      condition: "สภาพดี ซิปใช้งานได้ปกติ",
      location: "สาขาลาดพร้าว · เคาน์เตอร์ 1"
    },
    {
      id: "mouse-m170",
      name: "เมาส์ไร้สาย Logitech M170",
      brand: "Logitech",
      category: "อุปกรณ์เสริม",
      emoji: "🖱️",
      tint: "violet",
      status: "maintenance",
      stock: 0,
      total: 3,
      deposit: 0,
      maxDays: 14,
      summary: "เมาส์ไร้สายสำรอง อยู่ระหว่างตรวจเช็กสภาพ",
      specs: [
        ["การเชื่อมต่อ", "USB Receiver 2.4 GHz"],
        ["ระยะใช้งาน", "ประมาณ 10 เมตร"],
        ["แบตเตอรี่", "AA 1 ก้อน"]
      ],
      included: ["เมาส์", "รีซีฟเวอร์ USB"],
      rules: ["ไม่ต้องมัดจำ", "ยืมได้ไม่เกิน 14 วัน"],
      condition: "อยู่ระหว่างซ่อมบำรุง (ตรวจสอบปุ่มคลิก)",
      location: "สาขาลาดพร้าว · เคาน์เตอร์ 1"
    }
  ],

  /* ---------- ข้อมูลสาขา / ผู้ให้บริการ ---------- */
  BRANCH: {
    name: "Repair Tracker · สาขาลาดพร้าว",
    address: "123/45 ถนนลาดพร้าว แขวงจอมพล เขตจตุจักร กรุงเทพฯ 10900",
    phone: "02-123-4567",
    line: "@repairtracker",
    hours: "จันทร์–เสาร์ 09:00–19:00 น."
  },

  /* ---------- ตัวช่วยค้นหา ---------- */
  getDevice: function (id) {
    return this.DEVICES.find(function (item) {
      return item.id === id;
    }) || null;
  },

  findJobs: function (query) {
    var raw = String(query || "").trim();
    if (!raw) return { jobs: [], reason: "empty" };

    var upper = raw.toUpperCase().replace(/\s+/g, "");

    var byId = this.JOBS.filter(function (job) {
      return job.id.toUpperCase().indexOf(upper) !== -1;
    });
    if (byId.length) return { jobs: byId, reason: "id" };

    var digits = raw.replace(/[^0-9]/g, "");
    if (digits.length >= 3) {
      var byPhone = this.JOBS.filter(function (job) {
        return job.phone.replace(/[^0-9]/g, "").indexOf(digits) !== -1;
      });
      if (byPhone.length) return { jobs: byPhone, reason: "phone" };
    }

    return { jobs: [], reason: "notfound" };
  }
};
