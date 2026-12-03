<?php
/**
 * ==============================================================================
 * process.php - PHP Form Handler สำหรับระบบติดตามงานซ่อม (Repair Tracker System)
 * ==============================================================================
 * 
 * หน้าที่ของไฟล์นี้:
 * 1. รับข้อมูลจาก Form (หน้าเปิดใบรับซ่อมใหม่) ด้วยเมธอด HTTP POST
 * 2. ตรวจสอบความถูกต้องของข้อมูลฝั่ง Server (Server-side Validation)
 * 3. ป้องกันช่องโหว่ด้านความปลอดภัยด้วย htmlspecialchars() (XSS Prevention)
 * 4. แสดงผลสรุปข้อมูลที่ผู้ใช้ส่งมาในรูปแบบ Modern SaaS Card
 * 5. แจ้งเตือนชัดเจนว่าเป็นการประมวลผลจำลอง (ยังไม่มีการเชื่อมต่อ MySQL/Database)
 * 
 * สถาปัตยกรรม: Vanilla PHP (Pure PHP, ไม่ใช้ Framework)
 */

// ------------------------------------------------------------------------------
// ส่วนที่ 1: ตรวจสอบเมธอดการส่งข้อมูล (HTTP Method Check)
// ------------------------------------------------------------------------------
// ต้องเป็นการส่งแบบ POST เท่านั้น หากเข้าถึงไฟล์นี้โดยตรงผ่าน URL (GET) ให้แจ้งเตือน
$is_post_request = ($_SERVER['REQUEST_METHOD'] === 'POST');

// ตัวแปรสำหรับเก็บข้อผิดพลาด (Validation Errors)
$errors = [];

// ตัวแปรสำหรับเก็บข้อมูลที่ผ่านการ Sanitize แล้ว
$form_data = [
    'customer_name'  => '',
    'customer_phone' => '',
    'device_type'    => 'Laptop',
    'serial_no'      => '',
    'device_model'   => '',
    'symptoms'       => '',
    'offer_loan'     => false,
    'tracking_id'    => '',
    'received_at'    => ''
];

// ------------------------------------------------------------------------------
// ส่วนที่ 2: การตรวจสอบและประมวลผลข้อมูลเมื่อมีการส่งแบบ POST
// ------------------------------------------------------------------------------
if ($is_post_request) {

    // 2.1 รับค่าและตัดช่องว่างหัว-ท้ายด้วย trim()
    $raw_name   = isset($_POST['customer_name'])  ? trim($_POST['customer_name'])  : '';
    $raw_phone  = isset($_POST['customer_phone']) ? trim($_POST['customer_phone']) : '';
    $raw_type   = isset($_POST['device_type'])    ? trim($_POST['device_type'])    : 'Laptop';
    $raw_serial = isset($_POST['serial_no'])      ? trim($_POST['serial_no'])      : '';
    $raw_model  = isset($_POST['device_model'])   ? trim($_POST['device_model'])   : '';
    $raw_sympt  = isset($_POST['symptoms'])       ? trim($_POST['symptoms'])       : '';
    $raw_loan   = isset($_POST['offer_loan']) && $_POST['offer_loan'] === 'yes';

    // 2.2 ตรวจสอบความถูกต้องของ "ชื่อ-นามสกุล ลูกค้า" (จำเป็น)
    if (empty($raw_name)) {
        $errors['customer_name'] = 'กรุณาระบุชื่อ-นามสกุลของลูกค้า';
    } elseif (mb_strlen($raw_name, 'UTF-8') < 2) {
        $errors['customer_name'] = 'ชื่อลูกค้าต้องมีความยาวอย่างน้อย 2 ตัวอักษร';
    } elseif (mb_strlen($raw_name, 'UTF-8') > 100) {
        $errors['customer_name'] = 'ชื่อลูกค้าต้องมีความยาวไม่เกิน 100 ตัวอักษร';
    }

    // 2.3 ตรวจสอบความถูกต้องของ "เบอร์โทรศัพท์" (จำเป็น และต้องเป็นเบอร์มือถือไทย 10 หลัก)
    // กรองเอาเฉพาะตัวเลขออกมาก่อนตรวจสอบ เช่น '081-234-5678' -> '0812345678'
    $clean_phone = preg_replace('/[^0-9]/', '', $raw_phone);
    if (empty($raw_phone)) {
        $errors['customer_phone'] = 'กรุณาระบุเบอร์โทรศัพท์ติดต่อ';
    } elseif (!preg_match('/^(0[689]\d{8})$/', $clean_phone)) {
        $errors['customer_phone'] = 'รูปแบบเบอร์โทรศัพท์ไม่ถูกต้อง (ต้องเป็นเบอร์มือถือ 10 หลักขึ้นต้นด้วย 06, 08 หรือ 09)';
    }

    // 2.4 ตรวจสอบ "ยี่ห้อ / รุ่นของอุปกรณ์" (จำเป็น)
    if (empty($raw_model)) {
        $errors['device_model'] = 'กรุณาระบุยี่ห้อและรุ่นของอุปกรณ์คอมพิวเตอร์';
    } elseif (mb_strlen($raw_model, 'UTF-8') < 2) {
        $errors['device_model'] = 'ยี่ห้อ/รุ่นต้องมีความยาวอย่างน้อย 2 ตัวอักษร';
    }

    // 2.5 ตรวจสอบ "อาการเสียที่พบ" (จำเป็น)
    if (empty($raw_sympt)) {
        $errors['symptoms'] = 'กรุณาระบุรายละเอียดอาการเสียเบื้องต้น';
    } elseif (mb_strlen($raw_sympt, 'UTF-8') < 3) {
        $errors['symptoms'] = 'รายละเอียดอาการเสียต้องมีความยาวอย่างน้อย 3 ตัวอักษร';
    }

    // 2.6 จัดรูปแบบเบอร์โทรศัพท์ให้อ่านง่าย เช่น 081-234-5678
    $formatted_phone = $raw_phone;
    if (strlen($clean_phone) === 10) {
        $formatted_phone = substr($clean_phone, 0, 3) . '-' . substr($clean_phone, 3, 3) . '-' . substr($clean_phone, 6, 4);
    }

    // 2.7 สร้างรหัสติดตามงานซ่อมจำลอง (Simulated Tracking ID)
    // รูปแบบ REP-ปีค.ศ.-เลขสุ่ม 4 หลัก เช่น REP-2026-4819
    $simulated_tracking_id = 'REP-' . date('Y') . '-' . rand(1000, 9999);

    // 2.8 จัดเก็บข้อมูลลงใน Array เพื่อเตรียมแสดงผล
    $form_data = [
        'customer_name'  => $raw_name,
        'customer_phone' => $formatted_phone,
        'device_type'    => $raw_type,
        'serial_no'      => !empty($raw_serial) ? $raw_serial : 'ไม่มีข้อมูล (ไม่ได้ระบุ)',
        'device_model'   => $raw_model,
        'symptoms'       => $raw_sympt,
        'offer_loan'     => $raw_loan,
        'tracking_id'    => $simulated_tracking_id,
        'received_at'    => date('d/m/Y H:i น.')
    ];
}

if (!function_exists('safe_html')) {
    /**
     * ฟังก์ชันช่วยแปลงอักขระพิเศษเพื่อป้องกัน XSS (Cross-Site Scripting)
     * ใช้ htmlspecialchars($data, ENT_QUOTES, 'UTF-8') ตามข้อกำหนด
     */
    function safe_html($data) {
        return htmlspecialchars((string)$data, ENT_QUOTES, 'UTF-8');
    }
}
?>
<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>ผลการประมวลผล Form (PHP) • Repair Tracker System</title>
  
  <!-- Google Fonts: Plus Jakarta Sans & Prompt for Modern SaaS Typography -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Prompt:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  
  <!-- CSS Stylesheets เดิม เพื่อคง UI และดีไซน์ Blue Gradient ไว้อย่างสมบูรณ์ -->
  <link rel="stylesheet" href="css/main.css">
  <link rel="stylesheet" href="css/components.css">
  <link rel="stylesheet" href="css/responsive.css">
</head>
<body>

  <!-- 1. Global Simulation Banner (ตามข้อกำหนด: แจ้งชัดเจนว่าเป็นโหมดจำลอง ยังไม่มี Database) -->
  <aside class="simulation-banner" role="banner">
    <div class="simulation-banner-content">
      <span class="simulation-tag">PHP Backend Simulation</span>
      <span>⚡ ผลการประมวลผลฝั่ง Server ด้วย PHP • ยังไม่มีการบันทึกข้อมูลลง Database จริง (Mock Prototype)</span>
    </div>
  </aside>

  <!-- 2. Main App Container -->
  <div class="app-container" style="max-width: 900px; margin: 20px auto; min-height: auto;">

    <!-- Header Bar with Blue Gradient -->
    <header class="app-header">
      <div class="header-left">
        <a href="index.php" class="header-brand" title="กลับสู่หน้าแรก">
          <div class="header-brand-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3">
              <rect x="2" y="3" width="20" height="14" rx="2"></rect>
              <line x1="8" y1="21" x2="16" y2="21"></line>
              <line x1="12" y1="17" x2="12" y2="21"></line>
            </svg>
          </div>
          <span>REPAIR TRACKER</span>
        </a>
      </div>

      <div class="header-right">
        <a href="index.php" class="user-status-pill" style="text-decoration:none;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
          <span>กลับสู่หน้าหลัก</span>
        </a>
      </div>
    </header>

    <!-- Main Content Area -->
    <main class="app-content" style="padding: 24px;">

      <?php if (!$is_post_request): ?>
        <!-- ===================================================================
             กรณีที่ 1: ผู้ใช้เปิดไฟล์ผ่าน GET URL โดยตรงโดยไม่ได้ส่ง Form
             =================================================================== -->
        <div class="card" style="border-left: 4px solid var(--warning); padding: 24px; text-align: center;">
          <div style="font-size: 2.5rem; margin-bottom: 12px;">⚠️</div>
          <h2 class="page-heading" style="justify-content: center; font-size: 1.4rem; color: #1E3A8A;">ไม่พบข้อมูลที่ส่งมาจาก Form</h2>
          <p class="page-subtitle" style="text-align: center; margin-bottom: 20px;">
            ไฟล์ <code>process.php</code> นี้ออกแบบมาสำหรับรับข้อมูลผ่านเมธอด <strong>HTTP POST</strong> จากแบบฟอร์มเปิดใบรับซ่อมใหม่
          </p>
          <div>
            <a href="index.php" class="btn btn-primary" style="display: inline-flex; align-items: center; gap: 8px;">
              <span>ไปยังหน้าแบบฟอร์มเปิดใบรับซ่อม</span>
            </a>
          </div>
        </div>

      <?php elseif (!empty($errors)): ?>
        <!-- ===================================================================
             กรณีที่ 2: การตรวจสอบข้อมูลฝั่ง Server ไม่ผ่าน (Validation Failed)
             =================================================================== -->
        <div class="card" style="border-left: 4px solid var(--error); margin-bottom: 20px;">
          <div class="card-header" style="background: #FEF2F2; border-bottom: 1px solid #FECACA;">
            <h3 class="card-title" style="color: #B91C1C;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              <span>พบข้อผิดพลาดในการตรวจสอบข้อมูลฝั่ง Server (<?php echo count($errors); ?> รายการ)</span>
            </h3>
          </div>
          <div class="card-body">
            <p style="font-size: 0.92rem; color: #475569; margin-bottom: 14px;">
              เซิร์ฟเวอร์ PHP ได้ทำการตรวจสอบความถูกต้องของข้อมูลแล้ว พบว่ามีบางช่องที่ยังไม่ถูกต้อง ดังนี้:
            </p>
            <ul style="list-style: none; padding-left: 0; display: flex; flex-direction: column; gap: 8px;">
              <?php foreach ($errors as $field => $error_msg): ?>
                <li style="display: flex; align-items: center; gap: 8px; font-size: 0.9rem; color: #DC2626; background: #FFF1F2; padding: 8px 12px; border-radius: 8px; border: 1px solid #FFE4E6;">
                  <span style="font-weight: 700;">✕</span>
                  <span><?php echo safe_html($error_msg); ?></span>
                </li>
              <?php endforeach; ?>
            </ul>

            <div style="margin-top: 20px; display: flex; gap: 10px;">
              <button type="button" onclick="history.back()" class="btn btn-secondary">
                <span>← ย้อนกลับไปแก้ไขข้อมูล</span>
              </button>
              <a href="index.php" class="btn btn-outline-primary">
                <span>กลับสู่หน้าแรก</span>
              </a>
            </div>
          </div>
        </div>

      <?php else: ?>
        <!-- ===================================================================
             กรณีที่ 3: ตรวจสอบผ่านสำเร็จ (Validation Success) -> แสดงผลข้อมูล
             =================================================================== -->
        
        <!-- Status Banner -->
        <div style="background: #F0FDF4; border: 1.5px solid #BBF7D0; border-radius: var(--radius-card); padding: 18px 20px; margin-bottom: 20px; display: flex; align-items: center; gap: 14px;">
          <div style="width: 44px; height: 44px; border-radius: 50%; background: #22C55E; color: #FFFFFF; display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 1.3rem;">
            ✓
          </div>
          <div>
            <div style="font-size: 1.1rem; font-weight: 800; color: #15803D;">
              ประมวลผลข้อมูลผ่าน Server PHP สำเร็จ (Server-side Validated)
            </div>
            <div style="font-size: 0.86rem; color: #166534; margin-top: 2px;">
              ข้อมูลผ่านการ Sanitize และตรวจสอบความถูกต้องครบถ้วน พร้อมแสดงผลอย่างปลอดภัยด้วย <code>htmlspecialchars()</code>
            </div>
          </div>
        </div>

        <!-- Receipt Summary Card (Modern SaaS Layout) -->
        <div class="card card-featured">
          <div class="card-header" style="padding: 18px 22px;">
            <div>
              <h3 class="card-title" style="font-size: 1.25rem;">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                </svg>
                <span>ใบรับซ่อมคอมพิวเตอร์ (PHP Simulation Receipt)</span>
              </h3>
              <p class="page-subtitle" style="margin: 4px 0 0 0; font-size: 0.86rem;">
                ออกเอกสารจำลองเมื่อ: <strong><?php echo safe_html($form_data['received_at']); ?></strong>
              </p>
            </div>
            <div>
              <span class="status-badge status-RECEIVED" style="font-size: 0.84rem; padding: 6px 14px;">
                <span class="status-dot"></span>
                <span>รับเรื่องส่งซ่อม (RECEIVED)</span>
              </span>
            </div>
          </div>

          <div class="card-body" style="padding: 22px;">

            <!-- Tracking Bar Highlight -->
            <div style="background: var(--gradient-header); color: #FFFFFF; border-radius: var(--radius-md); padding: 16px 20px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 22px; flex-wrap: wrap; gap: 10px;">
              <div>
                <span style="font-size: 0.82rem; opacity: 0.85; text-transform: uppercase; letter-spacing: 0.5px;">Tracking ID (รหัสติดตามงานซ่อม):</span>
                <div style="font-size: 1.6rem; font-weight: 800; font-family: var(--font-mono); color: #38BDF8; letter-spacing: 1px;">
                  <?php echo safe_html($form_data['tracking_id']); ?>
                </div>
              </div>
              <div style="text-align: right;">
                <span style="font-size: 0.82rem; opacity: 0.85;">สถานะระบบ:</span>
                <div style="font-size: 0.95rem; font-weight: 700; color: #6EE7B7;">
                  ⚡ บันทึกใน Mock Session
                </div>
              </div>
            </div>

            <!-- Details Table -->
            <div style="overflow-x: auto; margin-bottom: 20px;">
              <table style="width: 100%; border-collapse: collapse; font-size: 0.92rem;">
                <tbody>
                  <tr style="border-bottom: 1px solid var(--border-color);">
                    <td style="padding: 12px 14px; width: 35%; color: var(--text-secondary); font-weight: 600; background: #F8FAFC;">
                      👤 ชื่อ-นามสกุล ลูกค้า:
                    </td>
                    <td style="padding: 12px 14px; font-weight: 700; color: #0F172A;">
                      <?php echo safe_html($form_data['customer_name']); ?>
                    </td>
                  </tr>

                  <tr style="border-bottom: 1px solid var(--border-color);">
                    <td style="padding: 12px 14px; color: var(--text-secondary); font-weight: 600; background: #F8FAFC;">
                      📞 เบอร์โทรศัพท์ติดต่อ:
                    </td>
                    <td style="padding: 12px 14px; font-weight: 700; color: var(--primary); font-family: var(--font-mono);">
                      <?php echo safe_html($form_data['customer_phone']); ?>
                    </td>
                  </tr>

                  <tr style="border-bottom: 1px solid var(--border-color);">
                    <td style="padding: 12px 14px; color: var(--text-secondary); font-weight: 600; background: #F8FAFC;">
                      💻 ประเภทอุปกรณ์:
                    </td>
                    <td style="padding: 12px 14px; font-weight: 600; color: #1E293B;">
                      <?php echo safe_html($form_data['device_type']); ?>
                    </td>
                  </tr>

                  <tr style="border-bottom: 1px solid var(--border-color);">
                    <td style="padding: 12px 14px; color: var(--text-secondary); font-weight: 600; background: #F8FAFC;">
                      🏷️ ยี่ห้อ / รุ่น (Model):
                    </td>
                    <td style="padding: 12px 14px; font-weight: 700; color: #1E3A8A;">
                      <?php echo safe_html($form_data['device_model']); ?>
                    </td>
                  </tr>

                  <tr style="border-bottom: 1px solid var(--border-color);">
                    <td style="padding: 12px 14px; color: var(--text-secondary); font-weight: 600; background: #F8FAFC;">
                      🔢 หมายเลขเครื่อง (Serial No.):
                    </td>
                    <td style="padding: 12px 14px; font-family: var(--font-mono); color: #475569;">
                      <?php echo safe_html($form_data['serial_no']); ?>
                    </td>
                  </tr>

                  <tr style="border-bottom: 1px solid var(--border-color);">
                    <td style="padding: 12px 14px; color: var(--text-secondary); font-weight: 600; background: #F8FAFC;">
                      ⚠️ รายละเอียดอาการเสีย:
                    </td>
                    <td style="padding: 12px 14px; font-weight: 500; color: #B45309; line-height: 1.5;">
                      <?php echo nl2br(safe_html($form_data['symptoms'])); ?>
                    </td>
                  </tr>

                  <tr>
                    <td style="padding: 12px 14px; color: var(--text-secondary); font-weight: 600; background: #F8FAFC;">
                      🔌 สิทธิ์ยืมอุปกรณ์สำรอง:
                    </td>
                    <td style="padding: 12px 14px;">
                      <?php if ($form_data['offer_loan']): ?>
                        <span class="status-badge" style="background:#EFF6FF; color:#1D4ED8; border-color:#BFDBFE; font-weight:700;">
                          ✓ ได้รับสิทธิ์ยืมอุปกรณ์สำรองระหว่างรอซ่อม (Adapter/Notebook)
                        </span>
                      <?php else: ?>
                        <span style="color: var(--text-muted); font-size: 0.88rem;">- ไม่ได้ประสงค์ขอยืมอุปกรณ์ -</span>
                      <?php endif; ?>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Disclaimer Notice (ตามข้อกำหนด: ห้ามอ้างว่าบันทึกจริง) -->
            <div style="background: #FFFBEB; border: 1px solid #FDE68A; border-radius: var(--radius-md); padding: 12px 16px; font-size: 0.84rem; color: #92400E; display: flex; align-items: flex-start; gap: 8px;">
              <span style="font-size: 1.1rem; line-height: 1;">ℹ️</span>
              <div>
                <strong>ข้อชี้แจงสถานะข้อมูล:</strong> ข้อมูลชุดนี้ได้รับการรับและประมวลผลผ่าน PHP Superglobal <code>$_POST</code> อย่างถูกต้องตามมาตรฐานความปลอดภัย และแสดงผลด้วยการป้องกัน XSS เรียบร้อยแล้ว แต่ยัง<strong>ไม่มีการบันทึกลงในฐานข้อมูล MySQL จริง</strong> เนื่องจากอยู่ในขั้นตอน Prototype Frontend-Backend Integration
              </div>
            </div>

            <!-- Action Buttons -->
            <div style="margin-top: 24px; display: flex; gap: 12px; flex-wrap: wrap;">
              <a href="index.php" class="btn btn-primary" style="flex: 1; min-width: 200px; justify-content: center;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
                <span>กลับไปยังระบบติดตามงานซ่อม</span>
              </a>

              <button type="button" onclick="window.print()" class="btn btn-secondary" style="justify-content: center;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="6 9 6 2 18 2 18 9"></polyline>
                  <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
                  <rect x="6" y="14" width="12" height="8"></rect>
                </svg>
                <span>พิมพ์ใบรับซ่อม (Print)</span>
              </button>
            </div>

          </div>
        </div>

      <?php endif; ?>

    </main>

  </div>

</body>
</html>
