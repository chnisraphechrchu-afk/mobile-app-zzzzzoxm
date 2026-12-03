<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>Repair Tracker System • Modern Premium SaaS</title>
  
  <!-- Google Fonts: Plus Jakarta Sans & Prompt for Modern SaaS Typography -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Prompt:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  
  <!-- CSS Stylesheets -->
  <link rel="stylesheet" href="css/main.css">
  <link rel="stylesheet" href="css/components.css">
  <link rel="stylesheet" href="css/responsive.css">
  <!-- [เพิ่มใหม่] สไตล์สำหรับหน้า equipment.php (ค้นหาอุปกรณ์จาก PHP Array) -->
  <link rel="stylesheet" href="css/search-page.css">
</head>
<body>

  <!-- 1. Global Simulation Banner -->
  <aside class="simulation-banner" role="banner">
    <div class="simulation-banner-content">
      <span class="simulation-tag">Demo Mode</span>
      <span>⚡ ระบบจำลองส่วนหน้า (Frontend SaaS Prototype) • ข้อมูลจำลองใน Mock State • ยังไม่มี Backend หรือ Database จริง</span>
    </div>
  </aside>

  <!-- 2. Main App Container (Fluid Responsive Mobile First & Desktop Dashboard) -->
  <div class="app-container" id="appContainer">

    <!-- Header Bar with Blue Gradient & Desktop Navigation (Ordered 1. ลูกค้า 2. ช่างซ่อม 3. แดชบอร์ด 4. เข้าสู่ระบบ) -->
    <header class="app-header">
      <div class="header-left">
        <div class="header-brand" id="brandHomeLink">
          <div class="header-brand-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3">
              <rect x="2" y="3" width="20" height="14" rx="2"></rect>
              <line x1="8" y1="21" x2="16" y2="21"></line>
              <line x1="12" y1="17" x2="12" y2="21"></line>
            </svg>
          </div>
          <span>REPAIR TRACKER</span>
        </div>

        <!-- Desktop Navigation Bar (Ordered strictly: 1. ลูกค้า 2. ช่างซ่อม 3. แดชบอร์ดและรายงาน 4. เข้าสู่ระบบ) -->
        <nav class="header-desktop-nav" aria-label="เมนูหลักสำหรับคอมพิวเตอร์">
          <button class="desktop-nav-link active" data-nav-target="screenTrack" id="deskNavCustomer">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <span>ลูกค้า (Public)</span>
          </button>

          <button class="desktop-nav-link" data-nav-target="screenTechUpdate" id="deskNavTech">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
            </svg>
            <span>ช่างซ่อม (Staff)</span>
          </button>

          <button class="desktop-nav-link" data-nav-target="screenDashboard" id="deskNavDash">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="9"></rect>
              <rect x="14" y="3" width="7" height="5"></rect>
              <rect x="14" y="12" width="7" height="9"></rect>
              <rect x="3" y="16" width="7" height="5"></rect>
            </svg>
            <span>แดชบอร์ดและรายงาน</span>
          </button>
        </nav>
      </div>

      <div class="header-right">
        <!-- LINE Alert Status Indicator -->
        <button class="line-connect-pill" id="btnShowLinePreview" title="จำลองการส่งแจ้งเตือน LINE Official">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 5.92 2 10.75c0 2.98 1.74 5.61 4.41 7.15-.19.68-.7 2.45-.8 2.83-.13.48.18.47.38.34.15-.1 2.38-1.57 3.32-2.22.88.16 1.78.25 2.69.25 5.52 0 10-3.92 10-8.75S17.52 2 12 2z"/>
          </svg>
          <span>LINE Alert</span>
        </button>

        <!-- User Authentication Pill -->
        <div id="userHeaderArea">
          <button class="user-status-pill" id="btnHeaderLogin">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            <span>เข้าสู่ระบบ</span>
          </button>
        </div>
      </div>
    </header>

    <!-- Mobile Secondary Role Bar (Ordered strictly: 1. ลูกค้า 2. ช่างซ่อม 3. แดชบอร์ด & รายงาน 4. เข้าสู่ระบบ) -->
    <nav class="role-switch-bar" aria-label="เลือกบทบาทผู้ใช้งานบนมือถือ">
      <button class="role-tab-btn active" data-role="customer" id="roleBtnCustomer">
        <span>👤 ลูกค้า (Public)</span>
      </button>
      <button class="role-tab-btn" data-role="technician" id="roleBtnTechnician">
        <span>🔧 ช่างซ่อม (Staff)</span>
      </button>
      <button class="role-tab-btn" data-role="admin" id="roleBtnAdmin">
        <span>📊 แดชบอร์ด & รายงาน</span>
      </button>
      <button class="role-tab-btn" data-role="login" id="roleBtnLogin">
        <span>🔐 เข้าสู่ระบบ</span>
      </button>
    </nav>

    <!-- Main Content Area -->
    <main class="app-content">

      <!-- ===================================================================
           SCREEN 1: Customer (Public) – Track Status
           =================================================================== -->
      <section id="screenTrack" class="screen-view active">
        
        <!-- Search Hero Section -->
        <div class="search-hero-saas">
          <div class="search-hero-title-row">
            <h2>ติดตามสถานะงานซ่อม</h2>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2.5">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>
          <p class="search-hero-subtitle">กรอก Tracking ID หรือ เบอร์โทรศัพท์ เพื่อตรวจสอบความคืบหน้าแบบ Real-time</p>

          <form id="formSearchJob" novalidate>
            <div class="search-input-field">
              <label for="trackInput" class="sr-only" style="display:none;">รหัสติดตามหรือเบอร์โทร</label>
              <input type="text" id="trackInput" class="form-input" 
                     placeholder="เช่น REP-2026-0891 หรือ 081-456-7890" 
                     autocomplete="off" maxlength="30" value="REP-2026-0891">
            </div>
            <div class="form-error-feedback" id="searchFeedback"></div>

            <!-- Action Buttons: [สแกน QR Code] และ [ค้นหา] -->
            <div class="search-action-grid">
              <button type="button" class="btn btn-outline-primary" id="btnOpenQrScanner">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M3 7V5a2 2 0 0 1 2-2h2"></path>
                  <path d="M17 3h2a2 2 0 0 1 2 2v2"></path>
                  <path d="M21 17v2a2 2 0 0 1-2 2h-2"></path>
                  <path d="M7 21H5a2 2 0 0 1-2-2v-2"></path>
                  <rect x="7" y="7" width="10" height="10"></rect>
                </svg>
                <span>สแกน QR Code</span>
              </button>
              <button type="submit" class="btn btn-primary" id="btnSubmitSearch">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <span>ค้นหา</span>
              </button>
            </div>
          </form>

          <!-- Quick Test Chips -->
          <div class="quick-chips-saas">
            <div class="quick-chips-title">กดเพื่อทดสอบรหัสตัวอย่าง:</div>
            <div class="chip-group-saas">
              <button type="button" class="saas-chip" data-search="REP-2026-0891">REP-2026-0891 (รออะไหล่ 60%)</button>
              <button type="button" class="saas-chip" data-search="REP-2026-0892">REP-2026-0892 (กำลังซ่อม 80%)</button>
              <button type="button" class="saas-chip" data-search="REP-2026-0750">REP-2026-0750 (เสร็จสิ้น 100%)</button>
              <button type="button" class="saas-chip" data-search="081-456-7890">เบอร์ 081-456-7890</button>
            </div>
          </div>
        </div>

        <!-- Section Title: ผลการค้นหาล่าสุด -->
        <div class="section-title-wrap">
          <h3 class="section-title">
            <svg class="section-title-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            <span>ผลการค้นหาล่าสุด</span>
          </h3>
          <span class="status-badge" style="background:#EFF6FF; color:#1D4ED8; border-color:#BFDBFE; font-weight:700;">⚡ อัปเดตอัตโนมัติ</span>
        </div>

        <!-- Skeleton Loading Container -->
        <div id="searchSkeletonLoader" class="skeleton-card" style="display: none;">
          <div style="display: flex; align-items: center;">
            <div class="skeleton-shimmer skeleton-thumb"></div>
            <div style="flex: 1;">
              <div class="skeleton-shimmer skeleton-line short"></div>
              <div class="skeleton-shimmer skeleton-line medium"></div>
              <div class="skeleton-shimmer skeleton-line full" style="height: 10px; margin-top: 6px;"></div>
            </div>
          </div>
        </div>

        <!-- Dynamic Search Results Card (With Progress Bar) -->
        <div id="searchResultContainer">
          <!-- Rendered by JS -->
        </div>

        <!-- All Jobs List Overview -->
        <div class="card" style="margin-top: 18px;">
          <div class="card-header">
            <h3 class="card-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <span>งานซ่อมตัวอย่างในระบบ</span>
            </h3>
            <span class="status-badge" style="background:#F1F5F9; color:#475569;" id="mockTotalCountBadge">4 รายการ</span>
          </div>
          <div class="card-body" id="recentJobsList" style="padding: 10px 18px;">
            <!-- Rendered by JS -->
          </div>
        </div>

        <!-- ============================================================
             [เพิ่มใหม่] ทางเข้าหน้าค้นหาอุปกรณ์สำรอง (PHP Array)
             ไฟล์ปลายทาง: equipment.php
             ============================================================ -->
        <a class="php-search-entry" href="equipment.php">
          <span class="php-search-entry-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </span>
          <span class="php-search-entry-text">
            <strong>ค้นหาอุปกรณ์สำรอง (PHP Array)</strong>
            <small>พิมพ์เพียงบางส่วนของชื่อก็ค้นเจอ — ประมวลผลด้วย PHP ไม่ใช้ฐานข้อมูล</small>
          </span>
          <svg class="php-search-entry-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </a>

      </section>

      <!-- ===================================================================
           SCREEN 2: Customer (Repair Detail)
           =================================================================== -->
      <section id="screenDetail" class="screen-view">
        
        <!-- Blue SaaS Top Header: [< หลัง รายละเอียดงานซ่อม] -->
        <div class="screen-saas-header-blue">
          <button class="btn-saas-back-glass" id="btnBackToTrack">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
            <span>หลัง</span>
          </button>
          <h2>รายละเอียดงานซ่อม</h2>
          <div style="width: 48px;"></div>
        </div>

        <!-- Summary Bar: หมายเลขซ่อม และ วันที่รับซ่อม -->
        <div class="repair-summary-bar">
          <div>
            <span style="color: var(--text-secondary);">หมายเลขซ่อม:</span>
            <strong id="detailJobId" style="font-family: var(--font-mono); color: var(--primary); margin-left: 4px;">REP-2026-0891</strong>
          </div>
          <div>
            <span style="color: var(--text-secondary);">วันที่รับซ่อม:</span>
            <strong id="detailReceiveDate" style="margin-left: 4px;">12 มี.ค. 2026</strong>
          </div>
        </div>

        <!-- 3 Photos Strip Preview -->
        <div class="photos-strip-grid" id="detailPhotoStrip">
          <img src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80" alt="เครื่องก่อนซ่อม" class="strip-photo-thumb" id="photoThumb1">
          <img src="https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=400&q=80" alt="แกะเช็กเมนบอร์ด" class="strip-photo-thumb" id="photoThumb2">
          <div class="strip-photo-view-all" id="btnViewAllPhotos">
            <img src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=400&q=80" alt="ดูรูปทั้งหมด" class="strip-photo-thumb">
            <div class="view-all-overlay">ดูรูปทั้งหมด (<span id="photoCountBadge">3</span>)</div>
          </div>
        </div>

        <!-- Desktop Grid Wrapper -->
        <div class="detail-grid-layout">
          <div>
            <!-- Timeline Stepper (ขั้นตอนการดำเนินงาน) -->
            <div class="card">
              <div class="card-header">
                <h3 class="card-title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="8" y1="6" x2="21" y2="6"></line>
                    <line x1="8" y1="12" x2="21" y2="12"></line>
                    <line x1="8" y1="18" x2="21" y2="18"></line>
                    <circle cx="4" cy="6" r="1.5"></circle>
                    <circle cx="4" cy="12" r="1.5"></circle>
                    <circle cx="4" cy="18" r="1.5"></circle>
                  </svg>
                  <span>ขั้นตอนการดำเนินงาน</span>
                </h3>
              </div>
              <div class="card-body">
                <ol class="timeline-saas-list" id="stepperTimeline">
                  <!-- Stepper Items rendered dynamically by JS -->
                </ol>
              </div>
            </div>
          </div>

          <div>
            <!-- Quotation Card (สรุปการประเมินราคา & ค่าใช้จ่าย) -->
            <div class="quotation-saas-box">
              <div style="margin-bottom: 14px; display: flex; justify-content: space-between; align-items: center;">
                <h3 class="card-title" style="margin: 0;">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                  </svg>
                  <span>สรุปค่าใช้จ่าย &amp; ประเมินราคา</span>
                </h3>
                <span id="detailQuotationStatusBadge" class="status-badge"></span>
              </div>

              <div id="quotationItemsList">
                <!-- Items rendered dynamically by JS -->
              </div>

              <div class="quotation-total-banner">
                <span>ยอดรวมทั้งหมด</span>
                <span id="quotationTotalAmount" style="color: var(--primary);">3,000 บาท</span>
              </div>

              <!-- Action Buttons: [อนุมัติการซ่อม & อะไหล่] และ [ปฏิเสธ] -->
              <div id="quotationActionArea" style="margin-top: 16px; display: flex; flex-direction: column; gap: 8px;">
                <button type="button" class="btn btn-primary btn-block" id="btnApproveQuotation">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span>อนุมัติการซ่อม &amp; อะไหล่</span>
                </button>
                <button type="button" class="btn btn-outline-danger btn-block" id="btnRejectQuotation">
                  <span>ปฏิเสธการซ่อม</span>
                </button>
              </div>
            </div>

            <!-- Loan Equipment Card (สิทธิ์การยืมอุปกรณ์สำรอง) -->
            <div class="loan-device-saas" id="loanSectionCard">
              <div class="loan-device-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="6" y="8" width="12" height="12" rx="3"></rect>
                  <line x1="9" y1="3" x2="9" y2="8"></line>
                  <line x1="15" y1="3" x2="15" y2="8"></line>
                </svg>
              </div>
              <div style="flex: 1;">
                <h4 class="card-title" style="font-size: 1.05rem; margin-bottom: 4px;">
                  <span>สิทธิ์การยืมอุปกรณ์สำรอง</span>
                </h4>
                <div style="font-size: 0.88rem; color: #475569; margin-bottom: 8px;">
                  ท่านได้รับสิทธิ์ยืม: <strong id="loanItemName" style="color: #0F172A;">Adapter 96W</strong>
                </div>
                <div id="loanActionArea">
                  <button type="button" class="btn btn-outline-primary btn-sm" id="btnOpenLoanSignModal">
                    Request / อนุมัติยืมอุปกรณ์
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>

      </section>

      <!-- ===================================================================
           SCREEN 3: Technician (Staff) – Job Update
           =================================================================== -->
      <section id="screenTechUpdate" class="screen-view">
        
        <!-- Dark Navy SaaS Header: [< จัดการงานซ่อม #REP-0891] -->
        <div class="screen-saas-header-navy">
          <button class="btn-saas-back-glass" id="btnBackToDashboard">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
            <span>กลับ</span>
          </button>
          <h2 id="techScreenTitle">จัดการงานซ่อม #REP-0891</h2>
          <div style="width: 48px;"></div>
        </div>

        <form id="formTechUpdate" novalidate>
          
          <!-- Box: ข้อมูลลูกค้าและอุปกรณ์ -->
          <div class="tech-info-card-saas">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; padding-bottom: 6px; border-bottom: 1.5px solid #E2E8F0;">
              <h3 class="card-title" style="font-size: 1.05rem; margin: 0;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
                <span>ข้อมูลลูกค้าและอุปกรณ์</span>
              </h3>
            </div>
            <div class="info-line">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              <div>ลูกค้า: <strong id="techCustomerName" style="color: #0F172A;">คุณสมชาย</strong> (<span id="techCustomerPhone">081-XXX-XXXX</span>)</div>
            </div>
            <div class="info-line">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2">
                <rect x="2" y="3" width="20" height="14" rx="2"></rect>
                <line x1="8" y1="21" x2="16" y2="21"></line>
                <line x1="12" y1="17" x2="12" y2="21"></line>
              </svg>
              <div>อุปกรณ์: <strong id="techDeviceModel" style="color: #0F172A;">ASUS ROG Strix</strong></div>
            </div>
            <div class="info-line">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--warning)" stroke-width="2">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                <line x1="12" y1="9" x2="12" y2="13"></line>
                <line x1="12" y1="17" x2="12.01" y2="17"></line>
              </svg>
              <div>อาการ: <span id="techSymptomText" style="color: var(--warning-dark); font-weight: 600;">เปิดไม่ติด มีเสียงร้อง</span></div>
            </div>
          </div>

          <div class="tech-grid-layout">
            
            <div>
              <!-- Section: อัปเดตสถานะการซ่อม -->
              <div class="card">
                <div class="card-header">
                  <h3 class="card-title">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                      <circle cx="12" cy="12" r="3"></circle>
                      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                    </svg>
                    <span>อัปเดตสถานะการซ่อม</span>
                  </h3>
                </div>
                <div class="card-body">
                  <div class="form-group">
                    <label for="techStatusSelect" class="form-label">เลือกสถานะปัจจุบัน</label>
                    <select id="techStatusSelect" class="form-select" style="font-weight: 600;">
                      <option value="RECEIVED">🔵 รับเรื่องส่งซ่อม</option>
                      <option value="CHECKING">🟡 กำลังตรวจเช็กอาการ</option>
                      <option value="WAITING_PARTS">🟠 อยู่ระหว่างรออะไหล่</option>
                      <option value="REPAIRING">🟣 กำลังดำเนินการซ่อม</option>
                      <option value="COMPLETED">🟢 ซ่อมเสร็จสิ้น / พร้อมส่งมอบ</option>
                      <option value="DELIVERED">⚪ ส่งมอบเครื่องแล้ว</option>
                    </select>
                  </div>
                </div>
              </div>

              <!-- Section: เพิ่มรายการอะไหล่ / ค่าแรง -->
              <div class="card">
                <div class="card-header">
                  <h3 class="card-title">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
                    </svg>
                    <span>เพิ่มรายการอะไหล่ / ค่าแรง</span>
                  </h3>
                </div>
                <div class="card-body">
                  <button type="button" class="btn btn-outline-primary btn-block btn-sm" id="btnAddPartRow" style="margin-bottom: 12px;">
                    + เพิ่มรายการอะไหล่
                  </button>

                  <div style="overflow-x: auto;">
                    <table class="parts-table" id="techPartsTable">
                      <thead>
                        <tr>
                          <th style="width: 25px;">#</th>
                          <th>รายการ</th>
                          <th style="width: 90px; text-align: right;">ราคา</th>
                          <th style="width: 50px; text-align: center;">จน.</th>
                          <th style="width: 30px;"></th>
                        </tr>
                      </thead>
                      <tbody id="techPartsTableBody">
                        <!-- Dynamic items -->
                      </tbody>
                    </table>
                  </div>

                  <div class="quotation-total-banner" style="border-top: 1px solid var(--border-color); padding-top: 10px; margin-top: 10px;">
                    <span>ยอดรวมคำนวณอัตโนมัติ:</span>
                    <span id="techCalculatedTotal" style="color: var(--primary);">1,200 บาท</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <!-- Section: รูปภาพการซ่อม / หมายเหตุ -->
              <div class="card">
                <div class="card-header">
                  <h3 class="card-title">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                      <circle cx="12" cy="13" r="4"></circle>
                    </svg>
                    <span>รูปภาพการซ่อม / หมายเหตุ</span>
                  </h3>
                </div>
                <div class="card-body">
                  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px;">
                    <button type="button" class="btn btn-secondary btn-sm" id="btnMockAddPhoto">
                      📷 ถ่ายรูปเพิ่ม
                    </button>
                    <button type="button" class="btn btn-secondary btn-sm" id="btnMockAttachFile">
                      📁 แนบไฟล์
                    </button>
                  </div>

                  <div class="form-group">
                    <label class="form-label">บันทึกช่าง:</label>
                    <textarea id="techNotesInput" class="form-textarea" rows="2" placeholder="ระบุสิ่งที่ตรวจพบ เช่น ตรวจพบ IC ชิปเซ็ตช็อต"></textarea>
                  </div>

                  <div class="media-gallery-preview" id="techPhotosPreview" style="display: flex; gap: 6px; overflow-x: auto;"></div>
                </div>
              </div>

              <!-- Section: ยืม/คืน อุปกรณ์สำรอง -->
              <div class="card">
                <div class="card-header">
                  <h3 class="card-title">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                      <rect x="6" y="8" width="12" height="12" rx="3"></rect>
                      <line x1="9" y1="3" x2="9" y2="8"></line>
                      <line x1="15" y1="3" x2="15" y2="8"></line>
                    </svg>
                    <span>ยืม/คืน อุปกรณ์สำรอง</span>
                  </h3>
                </div>
                <div class="card-body">
                  <div style="display: flex; justify-content: space-between; align-items: center; background: #F8FAFC; padding: 12px 14px; border-radius: var(--radius-md); border: 1px solid var(--border-color); margin-bottom: 10px;">
                    <span style="font-size: 0.86rem; font-weight: 500;" id="techLoanStatusText">ยืมอยู่: Notebook #02</span>
                    <button type="button" class="btn btn-outline-primary btn-sm" id="btnTechMarkReturned">
                      บันทึกรับคืนอุปกรณ์
                    </button>
                  </div>
                </div>
              </div>

            </div>

          </div>

          <!-- Bottom Action Button: [บันทึกและส่งแจ้งเตือน] -->
          <div style="margin-top: 16px;">
            <button type="submit" class="btn btn-primary btn-block" style="padding: 14px; font-size: 1rem;" id="btnTechSaveAndNotify">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
              </svg>
              <span>บันทึกและส่งแจ้งเตือนลูกค้า (LINE / SMS)</span>
            </button>
          </div>

        </form>

      </section>

      <!-- ===================================================================
           SCREEN 5: แดชบอร์ดและรายงาน (Dashboard & Reports)
           =================================================================== -->
      <section id="screenDashboard" class="screen-view">
        <div class="screen-header-back">
          <h2 class="screen-title">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3">
              <rect x="3" y="3" width="7" height="9"></rect>
              <rect x="14" y="3" width="7" height="5"></rect>
              <rect x="14" y="12" width="7" height="9"></rect>
              <rect x="3" y="16" width="7" height="5"></rect>
            </svg>
            <span>แดชบอร์ดและรายงาน</span>
          </h2>
        </div>
        <p class="page-subtitle" style="margin-top: -8px; margin-bottom: 18px;">ภาพรวมสถิติตัวชี้วัดและรายการงานซ่อมทั้งหมดในระบบ</p>

        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-label">งานทั้งหมด</div>
            <div class="stat-value" id="statTotalJobs">0</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">รอตรวจ/รออะไหล่</div>
            <div class="stat-value" id="statPendingJobs" style="color: var(--warning);">0</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">ซ่อมเสร็จพร้อมส่ง</div>
            <div class="stat-value" id="statCompletedJobs" style="color: var(--success);">0</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">มูลค่าประเมินรวม</div>
            <div class="stat-value" id="statTotalRevenue" style="font-size: 1.15rem; color: var(--primary);">0 ฿</div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
              </svg>
              <span>รายการซ่อมในระบบ</span>
            </h3>
            <button class="btn btn-sm btn-primary" id="btnDashNewJob">
              + เปิดงานใหม่
            </button>
          </div>
          <div class="card-body">
            <div style="display: flex; gap: 8px; margin-bottom: 14px; flex-wrap: wrap;">
              <select id="dashStatusFilter" class="form-select" style="max-width: 170px; font-size: 0.84rem;">
                <option value="ALL">-- ทุกสถานะ --</option>
                <option value="RECEIVED">รับเรื่องแล้ว</option>
                <option value="CHECKING">กำลังตรวจเช็ก</option>
                <option value="WAITING_PARTS">รออะไหล่</option>
                <option value="REPAIRING">กำลังซ่อม</option>
                <option value="COMPLETED">ซ่อมเสร็จสิ้น</option>
              </select>
              <input type="text" id="dashSearchInput" class="form-input" style="flex: 1; min-width: 150px; font-size: 0.84rem;" placeholder="ค้นหา รหัส, รุ่น, ลูกค้า...">
              <button class="btn btn-secondary btn-sm" id="btnResetMockData">
                🔄 รีเซ็ต
              </button>
            </div>
            <div id="dashJobsListContainer"></div>
          </div>
        </div>
      </section>

      <!-- ===================================================================
           SCREEN 7: Login (เข้าสู่ระบบ - อยู่ลำดับสุดท้ายเสมอ)
           =================================================================== -->
      <section id="screenLogin" class="screen-view">
        <div style="max-width: 440px; margin: 24px auto; text-align: center;">
          
          <div class="header-brand-icon" style="width: 58px; height: 58px; margin: 0 auto 16px; border-radius: 16px;">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
          </div>
          <h2 class="page-heading" style="justify-content: center; margin-bottom: 6px;">เข้าสู่ระบบเจ้าหน้าที่</h2>
          <p class="page-subtitle" style="text-align: center; margin-bottom: 22px;">Repair Tracker SaaS Staff &amp; Administrator Portal</p>

          <div class="card card-featured" style="text-align: left; padding: 22px;">
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; background: #F1F5F9; padding: 4px; border-radius: var(--radius-md); margin-bottom: 18px;">
              <button type="button" class="role-tab-btn active" data-login-role="technician" id="tabLoginTech" style="justify-content: center;">
                🔧 ช่างซ่อม (Staff)
              </button>
              <button type="button" class="role-tab-btn" data-login-role="admin" id="tabLoginAdmin" style="justify-content: center;">
                👑 แอดมิน (Admin)
              </button>
            </div>

            <form id="formCuteLogin" novalidate>
              <div class="form-group">
                <label for="loginUsername" class="form-label">ชื่อผู้ใช้ / อีเมล</label>
                <input type="text" id="loginUsername" class="form-input" placeholder="tech.wichai" value="wichai.tech">
                <div class="form-error-feedback"></div>
              </div>

              <div class="form-group">
                <label for="loginPassword" class="form-label">รหัสผ่าน</label>
                <input type="password" id="loginPassword" class="form-input" placeholder="••••••••" value="password123">
                <div class="form-error-feedback"></div>
              </div>

              <button type="submit" class="btn btn-primary btn-block" style="padding: 12px; margin-top: 6px;">
                เข้าสู่ระบบ (จำลอง)
              </button>
            </form>

            <div style="margin-top: 18px; padding-top: 14px; border-top: 1px dashed var(--border-color); text-align: center;">
              <div style="font-size: 0.78rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 8px;">
                คลิกเพื่อทดสอบเข้าสู่ระบบทันที:
              </div>
              <div style="display: flex; gap: 8px; justify-content: center; flex-wrap: wrap;">
                <button type="button" class="saas-chip" id="btnQuickLoginTech">
                  🔧 ช่างวิชัย
                </button>
                <button type="button" class="saas-chip" id="btnQuickLoginAdmin">
                  👑 แอดมินณภัทร
                </button>
                <button type="button" class="saas-chip" id="btnQuickLogout" style="color: var(--error); border-color: #FECACA;">
                  🚪 ออกจากระบบ
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      <!-- ===================================================================
           SCREEN 4: เปิดใบรับซ่อมใหม่ (Create New Job)
           =================================================================== -->
      <section id="screenNewJob" class="screen-view">
        <div class="screen-header-back">
          <button class="back-btn" id="btnBackFromNewJob">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
            <span>กลับ</span>
          </button>
          <h2 class="screen-title">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="16"></line>
              <line x1="8" y1="12" x2="16" y2="12"></line>
            </svg>
            <span>เปิดใบรับซ่อมใหม่</span>
          </h2>
        </div>
        <p class="page-subtitle" style="margin-top: -8px; margin-bottom: 18px;">บันทึกข้อมูลลูกค้ารับเครื่องเข้าและระบุอาการเสียเบื้องต้น</p>

        <div class="card">
          <div class="card-body">
            <form id="formCreateJob" action="process.php" method="POST" novalidate>
              <div class="form-group">
                <label for="newCustomerName" class="form-label">ชื่อ-นามสกุล ลูกค้า <span class="required-mark">*</span></label>
                <input type="text" id="newCustomerName" name="customer_name" class="form-input" placeholder="คุณสมศรี เจริญสุข">
                <div class="form-error-feedback"></div>
              </div>

              <div class="form-group">
                <label for="newCustomerPhone" class="form-label">เบอร์โทรศัพท์ <span class="required-mark">*</span></label>
                <input type="tel" id="newCustomerPhone" name="customer_phone" class="form-input" placeholder="081-234-5678" maxlength="12">
                <div class="form-error-feedback"></div>
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                <div class="form-group">
                  <label for="newDeviceType" class="form-label">ประเภท</label>
                  <select id="newDeviceType" name="device_type" class="form-select">
                    <option value="Laptop">โน้ตบุ๊ก</option>
                    <option value="Desktop PC">พีซีตั้งโต๊ะ</option>
                    <option value="Mac">MacBook</option>
                  </select>
                </div>
                <div class="form-group">
                  <label for="newSerialNo" class="form-label">Serial Number</label>
                  <input type="text" id="newSerialNo" name="serial_no" class="form-input" placeholder="SN-XXXX">
                </div>
              </div>

              <div class="form-group">
                <label for="newDeviceModel" class="form-label">ยี่ห้อ / รุ่น <span class="required-mark">*</span></label>
                <input type="text" id="newDeviceModel" name="device_model" class="form-input" placeholder="Dell Inspiron 15">
                <div class="form-error-feedback"></div>
              </div>

              <div class="form-group">
                <label for="newSymptoms" class="form-label">อาการเสีย <span class="required-mark">*</span></label>
                <textarea id="newSymptoms" name="symptoms" class="form-textarea" rows="2" placeholder="ระบุอาการให้ละเอียด"></textarea>
                <div class="form-error-feedback"></div>
              </div>

              <div class="form-group">
                <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                  <input type="checkbox" id="newOfferLoanCheckbox" name="offer_loan" value="yes" style="width: 18px; height: 18px;">
                  <span style="font-size: 0.85rem;">เสนอสิทธิ์ยืมอุปกรณ์สำรองระหว่างรอซ่อม</span>
                </label>
              </div>

              <button type="submit" class="btn btn-primary btn-block" style="padding: 12px;" id="btnSubmitCreateJob">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="display:inline-block; vertical-align:middle; margin-right:6px;">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
                <span>บันทึกและส่งข้อมูลไปยัง PHP Server</span>
              </button>
            </form>
          </div>
        </div>
      </section>

    </main>

    <!-- Bottom Navigation Bar for Mobile (Strict Order: 1. ลูกค้า 2. ช่างซ่อม 3. แดชบอร์ด 4. เข้าสู่ระบบ) -->
    <nav class="bottom-nav" aria-label="เมนูหลักด้านล่างสำหรับมือถือ">
      <button class="bottom-nav-item active" data-target="screenTrack">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <span>ลูกค้า</span>
      </button>

      <button class="bottom-nav-item" data-target="screenTechUpdate">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
        </svg>
        <span>ช่างซ่อม</span>
      </button>

      <button class="bottom-nav-item" data-target="screenDashboard">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <rect x="3" y="3" width="7" height="9"></rect>
          <rect x="14" y="3" width="7" height="5"></rect>
          <rect x="14" y="12" width="7" height="9"></rect>
          <rect x="3" y="16" width="7" height="5"></rect>
        </svg>
        <span>แดชบอร์ด</span>
      </button>

      <button class="bottom-nav-item" data-target="screenLogin">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
          <circle cx="12" cy="7" r="4"></circle>
        </svg>
        <span>เข้าสู่ระบบ</span>
      </button>
    </nav>

  </div> <!-- /app-container -->

  <!-- =====================================================================
       MODALS & DIALOGS
       ===================================================================== -->

  <!-- 1. Confirmation Modal for Approval -->
  <div class="modal-overlay" id="modalConfirmApprove" role="dialog" aria-modal="true">
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title">ยืนยันการอนุมัติการซ่อม</h3>
        <button class="icon-button-header btn-close-modal" data-modal="modalConfirmApprove" aria-label="ปิด" style="color:var(--text-primary); border-color:var(--border-color); background:transparent;">✕</button>
      </div>
      <div class="modal-body">
        <div style="text-align: center; margin-bottom: 14px;">
          <div style="width: 52px; height: 52px; background: #DCFCE7; color: #16A34A; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 10px;">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <p style="font-size: 0.95rem; font-weight: 700; color: var(--text-primary); margin-bottom: 4px;">
            ต้องการอนุมัติการซ่อมและอะไหล่ตามใบเสนอราคาใช่หรือไม่?
          </p>
          <p style="font-size: 0.84rem; color: var(--text-secondary);">
            ยอดรวมประเมิน: <strong id="modalApproveAmount" style="color: var(--primary);">3,000 บาท</strong>
          </p>
        </div>
        <p style="font-size: 0.78rem; color: var(--text-muted); text-align: center;">
          * เมื่อยืนยัน ช่างซ่อมจะเริ่มดำเนินการสั่งอะไหล่และซ่อมอุปกรณ์ของท่านทันที
        </p>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary btn-close-modal" data-modal="modalConfirmApprove">ยกเลิก</button>
        <button type="button" class="btn btn-primary" id="btnExecuteApprove">
          ยืนยันอนุมัติ (จำลอง)
        </button>
      </div>
    </div>
  </div>

  <!-- 2. Confirmation Modal for Rejection -->
  <div class="modal-overlay" id="modalConfirmReject" role="dialog" aria-modal="true">
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title">ยืนยันการปฏิเสธการซ่อม</h3>
        <button class="icon-button-header btn-close-modal" data-modal="modalConfirmReject" aria-label="ปิด" style="color:var(--text-primary); border-color:var(--border-color); background:transparent;">✕</button>
      </div>
      <div class="modal-body">
        <div style="text-align: center; margin-bottom: 14px;">
          <div style="width: 52px; height: 52px; background: #FEE2E2; color: #DC2626; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 10px;">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </div>
          <p style="font-size: 0.95rem; font-weight: 700; color: var(--text-primary); margin-bottom: 4px;">
            ท่านต้องการปฏิเสธใบเสนอราคานี้ใช่หรือไม่?
          </p>
          <p style="font-size: 0.84rem; color: var(--text-secondary);">
            เจ้าหน้าที่และช่างซ่อมจะติดต่อกลับเพื่อแจ้งทางเลือกหรือเตรียมส่งคืนอุปกรณ์
          </p>
        </div>
        <div class="form-group" style="text-align: left;">
          <label class="form-label" style="font-size: 0.82rem;">ระบุเหตุผลเพิ่มเติม (ถ้ามี):</label>
          <textarea id="rejectReasonInput" class="form-textarea" rows="2" placeholder="เช่น ค่าใช้จ่ายสูงเกินงบประมาณ..."></textarea>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary btn-close-modal" data-modal="modalConfirmReject">ยกเลิก</button>
        <button type="button" class="btn btn-outline-danger" id="btnExecuteReject">
          ยืนยันปฏิเสธ (จำลอง)
        </button>
      </div>
    </div>
  </div>

  <!-- 3. QR Code Scanner Modal -->
  <div class="modal-overlay" id="modalQrScanner" role="dialog" aria-modal="true">
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title">สแกน QR Code ใบรับเครื่อง</h3>
        <button class="icon-button-header btn-close-modal" data-modal="modalQrScanner" aria-label="ปิด" style="color:var(--text-primary); border-color:var(--border-color); background:transparent;">✕</button>
      </div>
      <div class="modal-body" style="text-align: center;">
        <div style="width: 190px; height: 190px; margin: 0 auto 16px; border: 2px dashed var(--primary); border-radius: var(--radius-card); position: relative; display: flex; align-items: center; justify-content: center; background: #0F172A; overflow: hidden;">
          <div style="position: absolute; width: 100%; height: 3px; background: #38BDF8; top: 0; box-shadow: 0 0 10px #38BDF8; animation: scanLine 2s infinite linear;"></div>
          <svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="#60A5FA" stroke-width="1.6">
            <rect x="3" y="3" width="7" height="7"></rect>
            <rect x="14" y="3" width="7" height="7"></rect>
            <rect x="3" y="14" width="7" height="7"></rect>
            <rect x="14" y="14" width="7" height="7"></rect>
          </svg>
        </div>
        <p style="font-size: 0.84rem; color: var(--text-secondary); margin-bottom: 12px;">
          (จำลองกล้องสแกน QR Code จากใบรับงานซ่อม)
        </p>
        <div style="display: flex; flex-direction: column; gap: 8px;">
          <button class="btn btn-primary btn-block btn-sim-scan" data-code="REP-2026-0891">
            สแกนพบ: REP-2026-0891 (MacBook Pro)
          </button>
          <button class="btn btn-secondary btn-block btn-sim-scan" data-code="REP-2026-0892">
            สแกนพบ: REP-2026-0892 (ASUS ROG Strix)
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- 4. Photo Lightbox Modal -->
  <div class="modal-overlay" id="modalPhotoViewer" role="dialog" aria-modal="true">
    <div class="modal-content" style="max-width: 480px;">
      <div class="modal-header">
        <h3 class="modal-title" id="lightboxTitle">ภาพถ่ายสภาพเครื่อง</h3>
        <button class="icon-button-header btn-close-modal" data-modal="modalPhotoViewer" aria-label="ปิด" style="color:var(--text-primary); border-color:var(--border-color); background:transparent;">✕</button>
      </div>
      <div class="modal-body" style="padding: 14px;">
        <img id="lightboxImage" src="" alt="ภาพถ่ายอุปกรณ์" style="width: 100%; height: auto; max-height: 330px; object-fit: contain; border-radius: var(--radius-md); background: #0F172A;">
        <p id="lightboxCaption" style="font-size: 0.84rem; color: var(--text-secondary); margin-top: 8px; text-align: center;"></p>
        <div id="lightboxThumbStrip" class="media-gallery-preview" style="margin-top: 10px; justify-content: center; display: flex; gap: 6px;"></div>
      </div>
    </div>
  </div>

  <!-- 5. Loan Digital Signature Modal -->
  <div class="modal-overlay" id="modalLoanSignature" role="dialog" aria-modal="true">
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title">สัญญายืมอุปกรณ์สำรอง & ลงนาม</h3>
        <button class="icon-button-header btn-close-modal" data-modal="modalLoanSignature" aria-label="ปิด" style="color:var(--text-primary); border-color:var(--border-color); background:transparent;">✕</button>
      </div>
      <div class="modal-body">
        <div style="background: #EFF6FF; border: 1px solid #BFDBFE; padding: 10px 14px; border-radius: var(--radius-md); font-size: 0.82rem; color: #1E40AF; margin-bottom: 12px;">
          📝 <strong>เงื่อนไขการยืม:</strong> ผู้ยืมตกลงดูแลรักษาอุปกรณ์ให้อยู่ในสภาพสมบูรณ์ และจะนำมาส่งคืนในวันที่มารับเครื่องซ่อม
        </div>

        <div style="font-size: 0.86rem; margin-bottom: 10px;">
          อุปกรณ์ที่ขอยืม: <strong id="modalLoanItemName">Adapter 96W</strong>
        </div>

        <label class="form-label">ลงลายมือชื่อดิจิทัล (เซ็นในกรอบด้านล่าง) *</label>
        <div class="signature-box">
          <canvas id="signatureCanvas" width="380" height="140"></canvas>
          <div class="signature-actions">
            <button type="button" class="btn btn-sm btn-secondary" id="btnClearSignature">ล้างลายเซ็น</button>
          </div>
        </div>
        <div class="form-error-feedback" id="signatureFeedback"></div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary btn-close-modal" data-modal="modalLoanSignature">ยกเลิก</button>
        <button type="button" class="btn btn-primary" id="btnConfirmLoanAgreement">
          ยืนยันการยืมอุปกรณ์ (จำลอง)
        </button>
      </div>
    </div>
  </div>

  <!-- 6. LINE Notification Preview Modal -->
  <div class="modal-overlay" id="modalLineNotification" role="dialog" aria-modal="true">
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title">จำลองข้อความ LINE Notification</h3>
        <button class="icon-button-header btn-close-modal" data-modal="modalLineNotification" aria-label="ปิด" style="color:var(--text-primary); border-color:var(--border-color); background:transparent;">✕</button>
      </div>
      <div class="modal-body">
        <div style="background: #FFFFFF; border-radius: var(--radius-card); border: 1.5px solid #BBF7D0; overflow: hidden; box-shadow: var(--shadow-sm);">
          <div style="background: #06C755; color: #FFFFFF; padding: 12px 14px; font-size: 0.88rem; font-weight: 700; display: flex; align-items: center; gap: 8px;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF">
              <path d="M12 2C6.48 2 2 5.92 2 10.75c0 2.98 1.74 5.61 4.41 7.15-.19.68-.7 2.45-.8 2.83-.13.48.18.47.38.34.15-.1 2.38-1.57 3.32-2.22.88.16 1.78.25 2.69.25 5.52 0 10-3.92 10-8.75S17.52 2 12 2z"/>
            </svg>
            <span>REPAIR TRACKER • แจ้งเตือนสถานะ</span>
          </div>
          <div id="mockLineMessageBody" style="padding: 16px; font-size: 0.86rem; line-height: 1.6;"></div>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-primary btn-close-modal" data-modal="modalLineNotification">ปิดหน้าต่าง</button>
      </div>
    </div>
  </div>

  <!-- Toast Container -->
  <div class="toast-container" id="toastContainer" aria-live="polite"></div>

  <!-- Keyframe animation for QR scanner -->
  <style>
    @keyframes scanLine {
      0% { top: 5%; }
      50% { top: 90%; }
      100% { top: 5%; }
    }
  </style>

  <!-- JavaScript Files -->
  <script src="js/mock-data.js"></script>
  <script src="js/validation.js"></script>
  <script src="js/app.js"></script>
</body>
</html>
