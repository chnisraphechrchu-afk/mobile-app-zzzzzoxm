/**
 * mock-data.js
 * ข้อมูลจำลองสำหรับระบบติดตามงานซ่อมคอมพิวเตอร์ (Computer Repair Tracking System)
 * ⚠️ คำเตือน: ข้อมูลนี้เป็น Mock Data สำหรับทดสอบส่วนแสดงผล (Frontend Only)
 * ไม่มีการเชื่อมต่อ Database หรือ API จริง
 */

const MOCK_STATUSES = {
  RECEIVED: {
    key: 'RECEIVED',
    label: 'รับเรื่องส่งซ่อม',
    color: '#2563eb', // Blue
    bg: '#eff6ff',
    border: '#bfdbfe',
    icon: 'inbox',
    stepIndex: 1
  },
  CHECKING: {
    key: 'CHECKING',
    label: 'กำลังตรวจเช็กอาการ',
    color: '#d97706', // Yellow/Amber
    bg: '#fffbeb',
    border: '#fde68a',
    icon: 'search',
    stepIndex: 2
  },
  WAITING_PARTS: {
    key: 'WAITING_PARTS',
    label: 'รออะไหล่',
    color: '#ea580c', // Orange
    bg: '#fff7ed',
    border: '#fed7aa',
    icon: 'package',
    stepIndex: 3
  },
  REPAIRING: {
    key: 'REPAIRING',
    label: 'กำลังดำเนินการซ่อม',
    color: '#7c3aed', // Purple
    bg: '#f5f3ff',
    border: '#ddd6fe',
    icon: 'wrench',
    stepIndex: 4
  },
  COMPLETED: {
    key: 'COMPLETED',
    label: 'ซ่อมเสร็จสิ้น / พร้อมรับคืน',
    color: '#16a34a', // Green
    bg: '#f0fdf4',
    border: '#bbf7d0',
    icon: 'check-circle',
    stepIndex: 5
  },
  DELIVERED: {
    key: 'DELIVERED',
    label: 'ส่งมอบเครื่องเรียบร้อย',
    color: '#475569', // Slate
    bg: '#f8fafc',
    border: '#e2e8f0',
    icon: 'user-check',
    stepIndex: 6
  },
  CANCELLED: {
    key: 'CANCELLED',
    label: 'ยกเลิกการซ่อม / ส่งคืน',
    color: '#dc2626', // Red
    bg: '#fef2f2',
    border: '#fecaca',
    icon: 'x-circle',
    stepIndex: -1
  }
};

const INITIAL_JOBS = [
  {
    id: 'REP-2026-0891',
    customerName: 'คุณสมชาย จันทร์เพ็ญ',
    customerPhone: '081-456-7890',
    deviceType: 'Laptop',
    deviceModel: 'MacBook Pro 16" (M1 Max, 2021)',
    serialNumber: 'C02G1234MD6R',
    symptom: 'เปิดไม่ติด ชาร์จไฟไม่เข้า แบตเตอรี่บวม มีความร้อนสูงบริเวณช่องชาร์จ MagSafe',
    receiveDate: '2026-03-12 10:30',
    estimatedFinishDate: '2026-03-18',
    currentStatus: 'WAITING_PARTS',
    technicianName: 'ช่างวิชัย รวดเร็ว (Tech #04)',
    technicianNotes: 'ตรวจพบแบตเตอรี่เสื่อมสภาพรุนแรงและชิปจัดการพลังงาน (PMIC) ช็อต สั่งอะไหล่แท้จากศูนย์รอส่งมอบ 3 วัน',
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80',
        caption: 'สภาพเครื่องด้านนอกตอนรับเข้าซ่อม มีรอยขนแมวเล็กน้อย'
      },
      {
        url: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=600&q=80',
        caption: 'การแกะตรวจเช็กบอร์ดภายใน แบตเตอรี่เริ่มบวม'
      },
      {
        url: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80',
        caption: 'ตำแหน่งไอซี PMIC ที่ตรวจพบอาการช็อต'
      }
    ],
    timeline: [
      {
        step: 1,
        title: 'รับเรื่องส่งซ่อม',
        description: 'เจ้าหน้าที่หน้าร้านตรวจรับเครื่องและออกรหัสติดตามงาน',
        timestamp: '12 มี.ค. 2026, 10:30 น.',
        completed: true,
        operator: 'เจ้าหน้าที่ ชนิสรา'
      },
      {
        step: 2,
        title: 'ตรวจเช็กอาการ',
        description: 'ช่างแกะตรวจสภาพเมนบอร์ดและวัดค่าแรงดันไฟ',
        timestamp: '12 มี.ค. 2026, 14:15 น.',
        completed: true,
        operator: 'ช่างวิชัย รวดเร็ว'
      },
      {
        step: 3,
        title: 'รออะไหล่ (กำลังดำเนินการ)',
        description: 'รอการยืนยันอนุมัติใบเสนอราคาจากลูกค้า และรอพัสดุอะไหล่เข้าคลัง',
        timestamp: '13 มี.ค. 2026, 09:00 น.',
        completed: false,
        active: true,
        operator: 'ช่างวิชัย รวดเร็ว'
      },
      {
        step: 4,
        title: 'กำลังซ่อม',
        description: 'เปลี่ยนชิ้นส่วนอะไหล่และทดสอบประสิทธิภาพการทำงาน',
        timestamp: 'รอดำเนินการ',
        completed: false,
        active: false
      },
      {
        step: 5,
        title: 'ซ่อมเสร็จสิ้น',
        description: 'ผ่านการทดสอบ QC พร้อมให้ลูกค้ามารับเครื่อง',
        timestamp: 'รอดำเนินการ',
        completed: false,
        active: false
      },
      {
        step: 6,
        title: 'รับเครื่องแล้ว',
        description: 'ลูกค้าตรวจรับเครื่องและชำระค่าบริการเสร็จสิ้น',
        timestamp: 'รอดำเนินการ',
        completed: false,
        active: false
      }
    ],
    quotation: {
      status: 'PENDING', // PENDING, APPROVED, REJECTED
      items: [
        { name: 'แบตเตอรี่แท้เกรด A OEM MacBook Pro 16"', cost: 2500, qty: 1 },
        { name: 'ชิปไอซีจัดการพลังงาน PMIC Logic Board', cost: 1200, qty: 1 },
        { name: 'ค่าบริการตรวจซ่อมและทำความสะอาดระบบระบายความร้อน', cost: 500, qty: 1 }
      ],
      approvedAt: null
    },
    loanEquipment: {
      eligible: true,
      itemName: 'Adapter Apple USB-C 96W แท้ + สายชาร์จ MagSafe 3',
      itemCode: 'LOAN-ADP-096',
      status: 'AVAILABLE', // NONE, AVAILABLE, BORROWED, RETURNED
      borrowDate: null,
      returnDate: null,
      signatureDataUrl: null
    }
  },
  {
    id: 'REP-2026-0892',
    customerName: 'คุณกิตติศักดิ์ พรหมดี',
    customerPhone: '089-987-6543',
    deviceType: 'Desktop PC',
    deviceModel: 'ASUS ROG Strix Custom PC (RTX 4070)',
    serialNumber: 'ROG-STX-998811',
    symptom: 'เปิดเครื่องแล้วจอฟ้า (BSOD: Memory Management) พัดลมการ์ดจอดังผิดปกติ เล่นเกมแล้วดับ',
    receiveDate: '2026-03-11 11:20',
    estimatedFinishDate: '2026-03-15',
    currentStatus: 'REPAIRING',
    technicianName: 'ช่างอนันต์ ชำนาญการ (Tech #02)',
    technicianNotes: 'RAM Slot 2 มีปัญหา สกปรก และต้องอัปเดต BIOS กำลังทดสอบ Stress test 24 ชม.',
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=600&q=80',
        caption: 'เคสคอมพิวเตอร์ ROG Strix ทำการเปิดฝาข้างเพื่อทดสอบ'
      }
    ],
    timeline: [
      { step: 1, title: 'รับเรื่องส่งซ่อม', timestamp: '11 มี.ค. 2026, 11:20 น.', completed: true, operator: 'เจ้าหน้าที่ ณภัทร' },
      { step: 2, title: 'ตรวจเช็กอาการ', timestamp: '11 มี.ค. 2026, 15:30 น.', completed: true, operator: 'ช่างอนันต์ ชำนาญการ' },
      { step: 3, title: 'รออะไหล่', timestamp: '12 มี.ค. 2026, 10:00 น.', completed: true, operator: 'ช่างอนันต์ ชำนาญการ' },
      { step: 4, title: 'กำลังซ่อม (กำลังดำเนินการ)', timestamp: '13 มี.ค. 2026, 13:00 น.', completed: false, active: true, operator: 'ช่างอนันต์ ชำนาญการ' },
      { step: 5, title: 'ซ่อมเสร็จสิ้น', timestamp: 'รอดำเนินการ', completed: false, active: false },
      { step: 6, title: 'รับเครื่องแล้ว', timestamp: 'รอดำเนินการ', completed: false, active: false }
    ],
    quotation: {
      status: 'APPROVED',
      items: [
        { name: 'เปลี่ยนแรม Kingston Fury Beast DDR5 32GB (16x2)', cost: 3800, qty: 1 },
        { name: 'ทาซิลิโคนเกรดพรีเมียม Thermal Grizzly Kryonaut', cost: 350, qty: 1 },
        { name: 'ค่าบริการตรวจเช็กและคลีนนิ่งระบบ', cost: 400, qty: 1 }
      ],
      approvedAt: '12 มี.ค. 2026, 14:20 น.'
    },
    loanEquipment: {
      eligible: false,
      itemName: '-',
      itemCode: '-',
      status: 'NONE',
      borrowDate: null,
      returnDate: null,
      signatureDataUrl: null
    }
  },
  {
    id: 'REP-2026-0750',
    customerName: 'คุณศศิธร สุวรรณรัตน์',
    customerPhone: '086-112-2334',
    deviceType: 'Laptop',
    deviceModel: 'Dell Inspiron 15 3520',
    serialNumber: 'DELL-3520-SN44',
    symptom: 'จอแตกมุมขวาบนจากการตกกระแทก คีย์บอร์ดบางปุ่มกดยาก',
    receiveDate: '2026-03-09 13:00',
    estimatedFinishDate: '2026-03-12',
    currentStatus: 'COMPLETED',
    technicianName: 'ช่างวิชัย รวดเร็ว (Tech #04)',
    technicianNotes: 'เปลี่ยนจอ IPS 120Hz แท้เรียบร้อย ทำความสะอาดคีย์บอร์ด ทดสอบการแสดงผลและสีครบ 100%',
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80',
        caption: 'จอใหม่ติดตั้งเสร็จสมบูรณ์ แสดงภาพคมชัดไม่มี Dead Pixel'
      }
    ],
    timeline: [
      { step: 1, title: 'รับเรื่องส่งซ่อม', timestamp: '09 มี.ค. 2026, 13:00 น.', completed: true, operator: 'เจ้าหน้าที่ ชนิสรา' },
      { step: 2, title: 'ตรวจเช็กอาการ', timestamp: '09 มี.ค. 2026, 16:00 น.', completed: true, operator: 'ช่างวิชัย รวดเร็ว' },
      { step: 3, title: 'รออะไหล่', timestamp: '10 มี.ค. 2026, 09:30 น.', completed: true, operator: 'ช่างวิชัย รวดเร็ว' },
      { step: 4, title: 'กำลังซ่อม', timestamp: '11 มี.ค. 2026, 11:00 น.', completed: true, operator: 'ช่างวิชัย รวดเร็ว' },
      { step: 5, title: 'ซ่อมเสร็จสิ้น (พร้อมรับเครื่อง)', timestamp: '12 มี.ค. 2026, 15:45 น.', completed: true, active: true, operator: 'ช่างวิชัย รวดเร็ว' },
      { step: 6, title: 'รับเครื่องแล้ว', timestamp: 'รอดำเนินการ', completed: false, active: false }
    ],
    quotation: {
      status: 'APPROVED',
      items: [
        { name: 'หน้าจอ LED 15.6 นิ้ว Full HD IPS 120Hz', cost: 2800, qty: 1 },
        { name: 'ค่าบริการเปลี่ยนจอและทดสอบ Color Gamut', cost: 450, qty: 1 }
      ],
      approvedAt: '10 มี.ค. 2026, 11:15 น.'
    },
    loanEquipment: {
      eligible: true,
      itemName: 'โน้ตบุ๊กสำรองใช้งานชั่วคราว Lenovo ThinkPad #02',
      itemCode: 'LOAN-NB-002',
      status: 'BORROWED',
      borrowDate: '09 มี.ค. 2026, 13:30 น.',
      returnDate: null,
      signatureDataUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="60"><path d="M 20 40 Q 50 10 90 35 T 160 30" stroke="%232563eb" fill="transparent" stroke-width="3"/></svg>'
    }
  },
  {
    id: 'REP-2026-0610',
    customerName: 'คุณประดิษฐ์ วิศวกรรม',
    customerPhone: '090-555-1234',
    deviceType: 'All-in-One PC',
    deviceModel: 'HP Pavilion 24 All-in-One',
    serialNumber: 'HP-AIO-2488',
    symptom: 'เครื่องทำงานช้ามาก บูต Windows ใช้เวลา 10 นาที ฮาร์ดดิสก์เสียงดังติ๊กๆ',
    receiveDate: '2026-03-05 09:15',
    estimatedFinishDate: '2026-03-07',
    currentStatus: 'DELIVERED',
    technicianName: 'ช่างอนันต์ ชำนาญการ (Tech #02)',
    technicianNotes: 'อัปเกรดเป็น M.2 NVMe SSD 1TB โคลนข้อมูลเดิมเรียบร้อย ลูกค้ารับเครื่องคืนแล้ว',
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=600&q=80',
        caption: 'เครื่อง HP All-in-One หลังอัปเกรดและส่งมอบ'
      }
    ],
    timeline: [
      { step: 1, title: 'รับเรื่องส่งซ่อม', timestamp: '05 มี.ค. 2026', completed: true },
      { step: 2, title: 'ตรวจเช็กอาการ', timestamp: '05 มี.ค. 2026', completed: true },
      { step: 3, title: 'รออะไหล่', timestamp: '06 มี.ค. 2026', completed: true },
      { step: 4, title: 'กำลังซ่อม', timestamp: '06 มี.ค. 2026', completed: true },
      { step: 5, title: 'ซ่อมเสร็จสิ้น', timestamp: '07 มี.ค. 2026', completed: true },
      { step: 6, title: 'ส่งมอบเครื่องแล้ว', timestamp: '07 มี.ค. 2026, 17:00 น.', completed: true, active: true }
    ],
    quotation: {
      status: 'APPROVED',
      items: [
        { name: 'SSD M.2 NVMe Samsung 980 1TB', cost: 2990, qty: 1 },
        { name: 'ค่าบริการโคลนระบบและย้ายข้อมูล 500GB', cost: 600, qty: 1 }
      ],
      approvedAt: '05 มี.ค. 2026, 12:00 น.'
    },
    loanEquipment: {
      eligible: false,
      itemName: '-',
      itemCode: '-',
      status: 'NONE',
      borrowDate: null,
      returnDate: null,
      signatureDataUrl: null
    }
  }
];

// รายการอะไหล่แนะนำสำหรับช่างเลือกเร็ว (Parts Catalog)
const MOCK_PARTS_CATALOG = [
  { name: 'แบตเตอรี่แท้เกรด OEM MacBook Pro 16"', price: 2500 },
  { name: 'ชิปไอซีจัดการพลังงาน PMIC Logic Board', price: 1200 },
  { name: 'หน้าจอ LED 15.6 นิ้ว Full HD IPS 120Hz', price: 2800 },
  { name: 'SSD M.2 NVMe 1TB Gen 4x4 (High Speed)', price: 2990 },
  { name: 'RAM DDR5 32GB (16GBx2) 5600MHz', price: 3800 },
  { name: 'พัดลมระบายความร้อน CPU Notebook', price: 650 },
  { name: 'คีย์บอร์ดแท้สำหรับโน้ตบุ๊ก', price: 1100 },
  { name: 'พาวเวอร์ซัพพลาย (Power Supply 750W 80+ Gold)', price: 2650 },
  { name: 'ค่าบริการตรวจซ่อมและคลีนนิ่งระบบ', price: 500 },
  { name: 'ค่าบริการซ่อมเมนบอร์ดระดับไมโคร (Board Repair)', price: 1500 }
];

// รายการอุปกรณ์สำรองสำหรับยืม (Loan Inventory)
const MOCK_LOAN_INVENTORY = [
  { code: 'LOAN-NB-001', name: 'โน้ตบุ๊กสำรอง Dell Vostro 3400 (i5, RAM 8GB)', available: true },
  { code: 'LOAN-NB-002', name: 'โน้ตบุ๊กสำรอง Lenovo ThinkPad T490 (i7, RAM 16GB)', available: false, currentJobId: 'REP-2026-0750' },
  { code: 'LOAN-ADP-096', name: 'Adapter Apple USB-C 96W + สาย MagSafe 3', available: true },
  { code: 'LOAN-ADP-065', name: 'Adapter Type-C 65W Universal Charger', available: true }
];

// LocalStorage Helper for Mock Data
const STORAGE_KEY = 'repair_tracker_mock_jobs_v1';

function getMockJobs() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.warn('Failed to parse localStorage mock jobs, resetting to initial', e);
    }
  }
  saveMockJobs(INITIAL_JOBS);
  return INITIAL_JOBS;
}

function saveMockJobs(jobs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
}

function resetMockJobs() {
  localStorage.removeItem(STORAGE_KEY);
  return getMockJobs();
}
