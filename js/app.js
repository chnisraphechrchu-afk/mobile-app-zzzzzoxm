/**
 * app.js
 * Controller หลักสำหรับระบบติดตามงานซ่อมคอมพิวเตอร์ (Repair Tracker System)
 * ธีม: Modern Premium SaaS Dashboard (Blue Gradient)
 * 
 * คุณสมบัติ:
 * - ปรับปรุง Responsive เต็มรูปแบบ 100% Mobile First & Desktop Dashboard
 * - ลำดับเมนูตรงตามข้อกำหนด: 1. ลูกค้า 2. ช่างซ่อม 3. แดชบอร์ดและรายงาน 4. เข้าสู่ระบบ (อยู่ท้ายสุดเสมอ)
 * - Animated Progress Bar แสดงความคืบหน้ารวมของงานซ่อม
 * - Skeleton Loading จำลองการค้นหาแบบมีชีวิตชีวา
 * - Interactive Confirmation Modals สำหรับการอนุมัติ / ปฏิเสธ
 * - Dynamic Stepper Timeline & Live Quotation Calculation
 * - Mock Data & LocalStorage Persistence
 * - ชัดเจนตามข้อกำหนด: แจ้งเตือนโหมดจำลอง (Frontend Demo) เสมอ
 */

(function () {
  'use strict';

  // State Management ของระบบ
  const AppState = {
    currentScreen: 'screenTrack',
    currentRole: 'customer', // customer, technician, admin, login
    loggedInUser: null,
    selectedJobId: 'REP-2026-0891',
    jobs: [],
    signatureCanvas: null,
    signatureCtx: null,
    isDrawing: false,
    isSearching: false
  };

  // DOM Elements Cache
  const DOM = {
    appContainer: document.getElementById('appContainer'),
    brandHomeLink: document.getElementById('brandHomeLink'),
    btnShowLinePreview: document.getElementById('btnShowLinePreview'),
    userHeaderArea: document.getElementById('userHeaderArea'),
    btnHeaderLogin: document.getElementById('btnHeaderLogin'),
    toastContainer: document.getElementById('toastContainer'),
    
    // Screens & Navigation
    screens: document.querySelectorAll('.screen-view'),
    desktopNavLinks: document.querySelectorAll('.desktop-nav-link'),
    roleButtons: document.querySelectorAll('.role-tab-btn'),
    bottomNavItems: document.querySelectorAll('.bottom-nav-item'),

    // Screen 1: Track Status
    formSearchJob: document.getElementById('formSearchJob'),
    trackInput: document.getElementById('trackInput'),
    searchFeedback: document.getElementById('searchFeedback'),
    btnOpenQrScanner: document.getElementById('btnOpenQrScanner'),
    btnSubmitSearch: document.getElementById('btnSubmitSearch'),
    searchSkeletonLoader: document.getElementById('searchSkeletonLoader'),
    searchResultContainer: document.getElementById('searchResultContainer'),
    recentJobsList: document.getElementById('recentJobsList'),
    chipButtons: document.querySelectorAll('.saas-chip'),
    mockTotalCountBadge: document.getElementById('mockTotalCountBadge'),

    // Screen 2: Repair Detail
    btnBackToTrack: document.getElementById('btnBackToTrack'),
    detailJobId: document.getElementById('detailJobId'),
    detailReceiveDate: document.getElementById('detailReceiveDate'),
    detailPhotoStrip: document.getElementById('detailPhotoStrip'),
    photoCountBadge: document.getElementById('photoCountBadge'),
    btnViewAllPhotos: document.getElementById('btnViewAllPhotos'),
    stepperTimeline: document.getElementById('stepperTimeline'),
    detailQuotationStatusBadge: document.getElementById('detailQuotationStatusBadge'),
    quotationItemsList: document.getElementById('quotationItemsList'),
    quotationTotalAmount: document.getElementById('quotationTotalAmount'),
    quotationActionArea: document.getElementById('quotationActionArea'),
    btnApproveQuotation: document.getElementById('btnApproveQuotation'),
    btnRejectQuotation: document.getElementById('btnRejectQuotation'),
    loanSectionCard: document.getElementById('loanSectionCard'),
    loanItemName: document.getElementById('loanItemName'),
    loanActionArea: document.getElementById('loanActionArea'),
    btnOpenLoanSignModal: document.getElementById('btnOpenLoanSignModal'),

    // Screen 3: Technician Job Update
    btnBackToDashboard: document.getElementById('btnBackToDashboard'),
    techScreenTitle: document.getElementById('techScreenTitle'),
    techCustomerName: document.getElementById('techCustomerName'),
    techCustomerPhone: document.getElementById('techCustomerPhone'),
    techDeviceModel: document.getElementById('techDeviceModel'),
    techSymptomText: document.getElementById('techSymptomText'),
    formTechUpdate: document.getElementById('formTechUpdate'),
    techStatusSelect: document.getElementById('techStatusSelect'),
    techNotesInput: document.getElementById('techNotesInput'),
    techPhotosPreview: document.getElementById('techPhotosPreview'),
    btnMockAddPhoto: document.getElementById('btnMockAddPhoto'),
    btnMockAttachFile: document.getElementById('btnMockAttachFile'),
    techPartsTableBody: document.getElementById('techPartsTableBody'),
    btnAddPartRow: document.getElementById('btnAddPartRow'),
    techCalculatedTotal: document.getElementById('techCalculatedTotal'),
    techLoanStatusText: document.getElementById('techLoanStatusText'),
    btnTechMarkReturned: document.getElementById('btnTechMarkReturned'),
    btnTechSaveAndNotify: document.getElementById('btnTechSaveAndNotify'),

    // Screen 7: Login
    tabLoginTech: document.getElementById('tabLoginTech'),
    tabLoginAdmin: document.getElementById('tabLoginAdmin'),
    formCuteLogin: document.getElementById('formCuteLogin'),
    loginUsername: document.getElementById('loginUsername'),
    loginPassword: document.getElementById('loginPassword'),
    btnQuickLoginTech: document.getElementById('btnQuickLoginTech'),
    btnQuickLoginAdmin: document.getElementById('btnQuickLoginAdmin'),
    btnQuickLogout: document.getElementById('btnQuickLogout'),

    // Screen 4: New Job
    btnBackFromNewJob: document.getElementById('btnBackFromNewJob'),
    formCreateJob: document.getElementById('formCreateJob'),
    newCustomerName: document.getElementById('newCustomerName'),
    newCustomerPhone: document.getElementById('newCustomerPhone'),
    newDeviceType: document.getElementById('newDeviceType'),
    newDeviceModel: document.getElementById('newDeviceModel'),
    newSerialNo: document.getElementById('newSerialNo'),
    newSymptoms: document.getElementById('newSymptoms'),
    newOfferLoanCheckbox: document.getElementById('newOfferLoanCheckbox'),

    // Screen 5: Dashboard
    statTotalJobs: document.getElementById('statTotalJobs'),
    statPendingJobs: document.getElementById('statPendingJobs'),
    statCompletedJobs: document.getElementById('statCompletedJobs'),
    statTotalRevenue: document.getElementById('statTotalRevenue'),
    dashStatusFilter: document.getElementById('dashStatusFilter'),
    dashSearchInput: document.getElementById('dashSearchInput'),
    dashJobsListContainer: document.getElementById('dashJobsListContainer'),
    btnResetMockData: document.getElementById('btnResetMockData'),
    btnDashNewJob: document.getElementById('btnDashNewJob'),

    // Modals & Dialogs
    modalConfirmApprove: document.getElementById('modalConfirmApprove'),
    modalApproveAmount: document.getElementById('modalApproveAmount'),
    btnExecuteApprove: document.getElementById('btnExecuteApprove'),

    modalConfirmReject: document.getElementById('modalConfirmReject'),
    rejectReasonInput: document.getElementById('rejectReasonInput'),
    btnExecuteReject: document.getElementById('btnExecuteReject'),

    modalQrScanner: document.getElementById('modalQrScanner'),
    modalPhotoViewer: document.getElementById('modalPhotoViewer'),
    lightboxImage: document.getElementById('lightboxImage'),
    lightboxCaption: document.getElementById('lightboxCaption'),
    lightboxThumbStrip: document.getElementById('lightboxThumbStrip'),
    modalLoanSignature: document.getElementById('modalLoanSignature'),
    signatureCanvas: document.getElementById('signatureCanvas'),
    btnClearSignature: document.getElementById('btnClearSignature'),
    btnConfirmLoanAgreement: document.getElementById('btnConfirmLoanAgreement'),
    signatureFeedback: document.getElementById('signatureFeedback'),
    modalLineNotification: document.getElementById('modalLineNotification'),
    mockLineMessageBody: document.getElementById('mockLineMessageBody')
  };

  /* =========================================================================
     1. INITIALIZATION
     ========================================================================= */

  function initApp() {
    AppState.jobs = getMockJobs();
    initSignatureCanvas();

    const savedUser = localStorage.getItem('repair_tracker_logged_in_user');
    if (savedUser) {
      try {
        AppState.loggedInUser = JSON.parse(savedUser);
      } catch (e) {
        AppState.loggedInUser = null;
      }
    }
    updateUserHeaderUI();

    bindEvents();

    renderSearchResult(AppState.jobs[0]);
    renderRecentJobsList();
    renderDashboard();
  }

  /* =========================================================================
     2. NAVIGATION & SCREEN SWITCHING (Synchronizing All 3 Navigation Bars)
     ========================================================================= */

  function switchScreen(targetScreenId) {
    AppState.currentScreen = targetScreenId;

    // Show active screen view
    DOM.screens.forEach(screen => {
      if (screen.id === targetScreenId) {
        screen.classList.add('active');
      } else {
        screen.classList.remove('active');
      }
    });

    // Map screen to active nav key (customer, tech, dash, login)
    let navKey = 'customer';
    if (targetScreenId === 'screenTrack' || targetScreenId === 'screenDetail') {
      navKey = 'customer';
    } else if (targetScreenId === 'screenTechUpdate') {
      navKey = 'tech';
    } else if (targetScreenId === 'screenDashboard' || targetScreenId === 'screenNewJob') {
      navKey = 'dash';
    } else if (targetScreenId === 'screenLogin') {
      navKey = 'login';
    }

    // 1. Sync Desktop Header Navigation
    DOM.desktopNavLinks.forEach(link => {
      const target = link.getAttribute('data-nav-target');
      if (
        (navKey === 'customer' && target === 'screenTrack') ||
        (navKey === 'tech' && target === 'screenTechUpdate') ||
        (navKey === 'dash' && target === 'screenDashboard') ||
        (navKey === 'login' && target === 'screenLogin')
      ) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // 2. Sync Mobile Secondary Role Bar
    DOM.roleButtons.forEach(btn => {
      const role = btn.getAttribute('data-role');
      if (
        (navKey === 'customer' && role === 'customer') ||
        (navKey === 'tech' && role === 'technician') ||
        (navKey === 'dash' && role === 'admin') ||
        (navKey === 'login' && role === 'login')
      ) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // 3. Sync Mobile Bottom Navigation
    DOM.bottomNavItems.forEach(item => {
      const target = item.getAttribute('data-target');
      if (
        (navKey === 'customer' && target === 'screenTrack') ||
        (navKey === 'tech' && target === 'screenTechUpdate') ||
        (navKey === 'dash' && target === 'screenDashboard') ||
        (navKey === 'login' && target === 'screenLogin')
      ) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setRole(role) {
    AppState.currentRole = role;

    if (role === 'customer') {
      switchScreen('screenTrack');
      showToast('มุมมองลูกค้า (Public Track Portal)', 'info');
    } else if (role === 'technician') {
      const targetJobId = AppState.selectedJobId || (AppState.jobs && AppState.jobs[0] ? AppState.jobs[0].id : 'REP-2026-0891');
      openTechUpdateScreen(targetJobId);
      showToast('มุมมองช่างซ่อม (Staff Workspace)', 'info');
    } else if (role === 'admin') {
      switchScreen('screenDashboard');
      renderDashboard();
      showToast('แดชบอร์ดและรายงาน (Dashboard & Reports)', 'info');
    } else if (role === 'login') {
      switchScreen('screenLogin');
    }
  }

  function updateUserHeaderUI() {
    if (AppState.loggedInUser) {
      DOM.userHeaderArea.innerHTML = `
        <button class="user-status-pill" id="btnHeaderUserLogged" title="คลิกเพื่อออกจากระบบ">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
          <span>${escapeHtml(AppState.loggedInUser.name)}</span>
          <span style="font-size: 0.7rem; opacity: 0.8;">(ออก)</span>
        </button>
      `;
      document.getElementById('btnHeaderUserLogged').addEventListener('click', handleLogout);
    } else {
      DOM.userHeaderArea.innerHTML = `
        <button class="user-status-pill" id="btnHeaderLogin">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
          <span>เข้าสู่ระบบ</span>
        </button>
      `;
      document.getElementById('btnHeaderLogin').addEventListener('click', () => {
        setRole('login');
      });
    }
  }

  /* =========================================================================
     3. SCREEN 1: SEARCH & TRACK STATUS (With Progress Bar & Skeleton Loader)
     ========================================================================= */

  function calculateProgressPercent(statusKey) {
    switch (statusKey) {
      case 'RECEIVED': return 20;
      case 'CHECKING': return 40;
      case 'WAITING_PARTS': return 60;
      case 'REPAIRING': return 80;
      case 'COMPLETED': return 100;
      case 'DELIVERED': return 100;
      case 'CANCELLED': return 0;
      default: return 20;
    }
  }

  function handleSearchSubmit(e) {
    if (e) e.preventDefault();
    const query = DOM.trackInput.value.trim();

    Validator.clearError(DOM.trackInput);

    if (!Validator.isRequired(query)) {
      Validator.showError(DOM.trackInput, 'กรุณากรอก Tracking ID หรือ เบอร์โทรศัพท์');
      return;
    }

    // แสดง Skeleton Loading เพื่อความลื่นไหล
    DOM.searchSkeletonLoader.style.display = 'block';
    DOM.searchResultContainer.style.opacity = '0.3';

    setTimeout(() => {
      DOM.searchSkeletonLoader.style.display = 'none';
      DOM.searchResultContainer.style.opacity = '1';

      const cleanQuery = query.toLowerCase().replace(/[^a-z0-9]/g, '');
      const foundJob = AppState.jobs.find(job => {
        const matchId = job.id.toLowerCase().replace(/[^a-z0-9]/g, '').includes(cleanQuery);
        const matchPhone = job.customerPhone.replace(/[^0-9]/g, '').includes(cleanQuery);
        return matchId || matchPhone;
      });

      if (foundJob) {
        renderSearchResult(foundJob);
        showToast(`ค้นพบงานซ่อม: ${foundJob.id}`, 'success');
      } else {
        DOM.searchResultContainer.innerHTML = `
          <div class="card" style="border-left: 4px solid var(--error); text-align: center; padding: 24px;">
            <div style="font-size: 2rem; margin-bottom: 8px;">🔍❓</div>
            <div style="font-weight: 700; color: var(--error); margin-bottom: 4px;">ไม่พบข้อมูลงานซ่อมในระบบ</div>
            <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 12px;">
              กรุณาตรวจสอบรหัสซ่อมหรือเบอร์โทรศัพท์อีกครั้งนะคะ
            </p>
            <div style="font-size: 0.78rem; color: var(--text-muted);">
              ตัวอย่างรหัสทดสอบ: <strong>REP-2026-0891</strong> หรือ <strong>081-456-7890</strong>
            </div>
          </div>
        `;
      }
    }, 280);
  }

  function renderSearchResult(job) {
    const statusDef = MOCK_STATUSES[job.currentStatus] || MOCK_STATUSES.RECEIVED;
    const laptopThumbUrl = (job.photos && job.photos[0]) ? job.photos[0].url : 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80';
    const percent = calculateProgressPercent(job.currentStatus);

    DOM.searchResultContainer.innerHTML = `
      <div class="search-result-card-saas">
        <div class="result-header-row">
          <img src="${laptopThumbUrl}" alt="${escapeHtml(job.deviceModel)}" class="result-device-thumb">
          <div class="result-device-info">
            <div class="result-tracking-tag">รหัส: ${job.id}</div>
            <div class="result-model-name">อุปกรณ์: ${escapeHtml(job.deviceModel)}</div>
            <span class="status-badge status-${job.currentStatus}">
              <span class="status-dot"></span>
              <span>${statusDef.label}</span>
            </span>
          </div>
        </div>

        <!-- Progress Bar (มี Gradient & Animation ตามข้อกำหนด) -->
        <div class="progress-container">
          <div class="progress-header">
            <span class="progress-label">ความคืบหน้ารวม</span>
            <span class="progress-percent">${percent}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${percent}%;"></div>
          </div>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--border-color);">
          <span style="font-size: 0.78rem; color: var(--text-secondary);">
            รับเครื่อง: ${job.receiveDate ? job.receiveDate.split(' ')[0] : '-'}
          </span>
          <a class="result-view-more-link" id="btnLinkToDetail" data-id="${job.id}">
            <span>ดูรายละเอียดเพิ่มเติม</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </a>
        </div>
      </div>
    `;

    document.getElementById('btnLinkToDetail').addEventListener('click', () => {
      openJobDetailScreen(job.id);
    });
  }

  function renderRecentJobsList() {
    DOM.mockTotalCountBadge.textContent = `${AppState.jobs.length} รายการ`;
    DOM.recentJobsList.innerHTML = AppState.jobs.map(job => {
      const statusDef = MOCK_STATUSES[job.currentStatus] || MOCK_STATUSES.RECEIVED;
      return `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--border-color); cursor: pointer;" class="recent-job-row" data-id="${job.id}">
          <div>
            <strong style="color: var(--primary); font-family: var(--font-mono); font-size: 0.9rem;">${job.id}</strong>
            <div style="font-size: 0.82rem; font-weight: 600; color: var(--text-primary);">${escapeHtml(job.deviceModel)}</div>
            <div style="font-size: 0.74rem; color: var(--text-muted);">${job.receiveDate}</div>
          </div>
          <div>
            <span class="status-badge status-${job.currentStatus}" style="font-size: 0.74rem;">
              ${statusDef.label}
            </span>
          </div>
        </div>
      `;
    }).join('');

    DOM.recentJobsList.querySelectorAll('.recent-job-row').forEach(row => {
      row.addEventListener('click', () => {
        openJobDetailScreen(row.getAttribute('data-id'));
      });
    });
  }

  /* =========================================================================
     4. SCREEN 2: REPAIR STATUS DETAIL
     ========================================================================= */

  function openJobDetailScreen(jobId) {
    const job = AppState.jobs.find(j => j.id === jobId);
    if (!job) return;

    AppState.selectedJobId = jobId;

    // Header & Summary Bar
    DOM.detailJobId.textContent = job.id;
    DOM.detailReceiveDate.textContent = job.receiveDate ? job.receiveDate.split(' ')[0] : '12 มี.ค. 2026';

    // 3 Photos Strip
    DOM.photoCountBadge.textContent = job.photos.length;
    if (job.photos[0]) document.getElementById('photoThumb1').src = job.photos[0].url;
    if (job.photos[1]) document.getElementById('photoThumb2').src = job.photos[1].url;

    // Stepper Timeline
    renderStepperTimelineSaaS(job);

    // Quotation Section
    renderQuotationSectionSaaS(job);

    // Loan Section
    renderLoanSectionSaaS(job);

    switchScreen('screenDetail');
  }

  function renderStepperTimelineSaaS(job) {
    DOM.stepperTimeline.innerHTML = job.timeline.map((item) => {
      const isCompleted = item.completed;
      const isActive = item.active;
      let itemClass = '';
      let icon = item.step;

      if (isCompleted) {
        itemClass = 'completed';
        icon = '✓';
      } else if (isActive) {
        itemClass = 'active';
        icon = '●';
      }

      return `
        <li class="timeline-saas-item ${itemClass}">
          <div class="timeline-bubble">${icon}</div>
          <div class="timeline-saas-title">
            ${item.step}. ${escapeHtml(item.title)}
          </div>
          ${item.description ? `<div class="timeline-saas-desc">${escapeHtml(item.description)}</div>` : ''}
          ${item.timestamp ? `<div style="font-size: 0.74rem; color: var(--text-muted); margin-top: 2px;">${item.timestamp} ${item.operator ? `• โดย ${escapeHtml(item.operator)}` : ''}</div>` : ''}
        </li>
      `;
    }).join('');
  }

  function renderQuotationSectionSaaS(job) {
    const q = job.quotation;
    let total = 0;

    // Badge สถานะใบเสนอราคา
    if (q.status === 'APPROVED') {
      DOM.detailQuotationStatusBadge.className = 'status-badge status-COMPLETED';
      DOM.detailQuotationStatusBadge.textContent = 'อนุมัติแล้ว ✓';
    } else if (q.status === 'REJECTED') {
      DOM.detailQuotationStatusBadge.className = 'status-badge status-CANCELLED';
      DOM.detailQuotationStatusBadge.textContent = 'ปฏิเสธ';
    } else {
      DOM.detailQuotationStatusBadge.className = 'status-badge status-WAITING_PARTS';
      DOM.detailQuotationStatusBadge.textContent = 'รอลูกค้าอนุมัติ';
    }

    DOM.quotationItemsList.innerHTML = q.items.map(item => {
      const lineTotal = item.cost * (item.qty || 1);
      total += lineTotal;
      return `
        <div class="quotation-item-line">
          <div>
            <div style="font-weight: 500;">${escapeHtml(item.name)}</div>
            <div style="font-size: 0.75rem; color: var(--text-secondary);">${formatMoney(item.cost)} ฿ x ${item.qty || 1}</div>
          </div>
          <strong style="color: var(--text-primary); font-family: var(--font-mono);">${formatMoney(lineTotal)} ฿</strong>
        </div>
      `;
    }).join('');

    DOM.quotationTotalAmount.textContent = `${formatMoney(total)} บาท`;

    // Action Buttons Area
    if (q.status === 'APPROVED') {
      DOM.quotationActionArea.innerHTML = `
        <div style="background: var(--success-bg); color: var(--success-dark); border: 1px solid var(--success-border); padding: 12px; border-radius: var(--radius-md); text-align: center; font-size: 0.88rem; font-weight: 600;">
          ✓ ท่านได้อนุมัติการซ่อมและอะไหล่เรียบร้อยแล้ว (${q.approvedAt || 'เมื่อสักครู่'})
        </div>
      `;
    } else if (q.status === 'REJECTED') {
      DOM.quotationActionArea.innerHTML = `
        <div style="background: var(--error-bg); color: var(--error-dark); border: 1px solid var(--error-border); padding: 12px; border-radius: var(--radius-md); text-align: center; font-size: 0.88rem; font-weight: 600;">
          ✕ ปฏิเสธใบเสนอราคา (ช่างซ่อมจะติดต่อกลับเพื่อปรึกษาทางเลือกค่ะ)
        </div>
      `;
    } else {
      DOM.quotationActionArea.innerHTML = `
        <button type="button" class="btn btn-primary btn-block" id="btnTriggerApproveModal">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <span>อนุมัติการซ่อม &amp; อะไหล่</span>
        </button>
        <button type="button" class="btn btn-outline-danger btn-block" id="btnTriggerRejectModal">
          <span>ปฏิเสธการซ่อม</span>
        </button>
      `;

      DOM.quotationActionArea.querySelector('#btnTriggerApproveModal').addEventListener('click', () => {
        DOM.modalApproveAmount.textContent = `${formatMoney(total)} บาท`;
        openModal('modalConfirmApprove');
      });

      DOM.quotationActionArea.querySelector('#btnTriggerRejectModal').addEventListener('click', () => {
        openModal('modalConfirmReject');
      });
    }
  }

  function handleConfirmApproveExecution() {
    const job = AppState.jobs.find(j => j.id === AppState.selectedJobId);
    if (!job) return;

    job.quotation.status = 'APPROVED';
    job.quotation.approvedAt = new Date().toLocaleString('th-TH');

    if (job.currentStatus === 'WAITING_PARTS') {
      job.currentStatus = 'REPAIRING';
      const step3 = job.timeline.find(t => t.step === 3);
      if (step3) { step3.completed = true; step3.active = false; }
      const step4 = job.timeline.find(t => t.step === 4);
      if (step4) { step4.active = true; step4.timestamp = 'เริ่มดำเนินการซ่อมแล้ว'; }
    }

    saveMockJobs(AppState.jobs);
    closeModal('modalConfirmApprove');
    renderQuotationSectionSaaS(job);
    renderStepperTimelineSaaS(job);
    renderSearchResult(job);

    showToast('⚠️ โหมดจำลอง: อนุมัติการซ่อมใน Mock Data เรียบร้อย (ไม่มีการส่ง Database จริง)', 'warning', 5500);
  }

  function handleConfirmRejectExecution() {
    const job = AppState.jobs.find(j => j.id === AppState.selectedJobId);
    if (!job) return;

    job.quotation.status = 'REJECTED';
    saveMockJobs(AppState.jobs);
    closeModal('modalConfirmReject');
    renderQuotationSectionSaaS(job);

    showToast('⚠️ โหมดจำลอง: บันทึกการปฏิเสธใน Mock Data แล้ว (ไม่มีการเชื่อมต่อ Backend จริง)', 'warning', 5000);
  }

  function renderLoanSectionSaaS(job) {
    const loan = job.loanEquipment;
    if (!loan || !loan.eligible) {
      DOM.loanSectionCard.style.display = 'none';
      return;
    }

    DOM.loanSectionCard.style.display = 'flex';
    DOM.loanItemName.textContent = loan.itemName || 'Adapter 96W';

    if (loan.status === 'BORROWED') {
      DOM.loanActionArea.innerHTML = `
        <span style="font-size: 0.8rem; color: var(--success); font-weight: 700;">✓ ส่งมอบและลงนามแล้ว</span>
      `;
    } else {
      DOM.loanActionArea.innerHTML = `
        <button type="button" class="btn btn-outline-primary btn-sm" id="btnOpenLoanSignModal">
          Request / อนุมัติยืมอุปกรณ์
        </button>
      `;
      DOM.loanActionArea.querySelector('#btnOpenLoanSignModal').addEventListener('click', () => {
        openLoanSignatureModal(job);
      });
    }
  }

  /* =========================================================================
     5. SCREEN 3: TECHNICIAN JOB UPDATE
     ========================================================================= */

  function openTechUpdateScreen(jobId) {
    if (!AppState.jobs || AppState.jobs.length === 0) {
      AppState.jobs = (typeof getMockJobs === 'function') ? getMockJobs() : [];
    }

    let job = null;
    if (jobId) {
      job = AppState.jobs.find(j => j.id === jobId);
    }
    if (!job && AppState.selectedJobId) {
      job = AppState.jobs.find(j => j.id === AppState.selectedJobId);
    }
    if (!job && AppState.jobs && AppState.jobs.length > 0) {
      job = AppState.jobs[0];
    }

    if (job) {
      AppState.selectedJobId = job.id;

      if (DOM.techScreenTitle) DOM.techScreenTitle.textContent = `จัดการงานซ่อม #${job.id}`;
      if (DOM.techCustomerName) DOM.techCustomerName.textContent = job.customerName;
      if (DOM.techCustomerPhone) DOM.techCustomerPhone.textContent = job.customerPhone ? maskPhoneNumber(job.customerPhone) : '081-XXX-XXXX';
      if (DOM.techDeviceModel) DOM.techDeviceModel.textContent = job.deviceModel;
      if (DOM.techSymptomText) DOM.techSymptomText.textContent = job.symptom;

      if (DOM.techStatusSelect) DOM.techStatusSelect.value = job.currentStatus;
      if (DOM.techNotesInput) DOM.techNotesInput.value = job.technicianNotes || 'ตรวจพบ IC ชิปเซ็ตช็อต';

      if (job.photos && DOM.techPhotosPreview) renderTechPhotos(job.photos);
      if (job.quotation && job.quotation.items && DOM.techPartsTableBody) renderTechPartsTable(job.quotation.items);

      if (DOM.techLoanStatusText) {
        if (job.loanEquipment && job.loanEquipment.status === 'BORROWED') {
          DOM.techLoanStatusText.textContent = `ยืมอยู่: ${job.loanEquipment.itemName || 'Notebook #02'}`;
          if (DOM.btnTechMarkReturned) DOM.btnTechMarkReturned.style.display = 'inline-block';
        } else {
          DOM.techLoanStatusText.textContent = 'ไม่มีอุปกรณ์ที่ยืมอยู่';
          if (DOM.btnTechMarkReturned) DOM.btnTechMarkReturned.style.display = 'none';
        }
      }
    }

    switchScreen('screenTechUpdate');
  }

  function renderTechPhotos(photos) {
    DOM.techPhotosPreview.innerHTML = photos.map(p => `
      <img src="${p.url}" alt="${escapeHtml(p.caption)}" class="strip-photo-thumb" style="width: 68px; height: 68px;">
    `).join('');
  }

  function renderTechPartsTable(items) {
    DOM.techPartsTableBody.innerHTML = '';
    items.forEach((item, index) => {
      addPartTableRow(item.name, item.cost, item.qty || 1, index + 1);
    });
    calculateTechTotal();
  }

  function addPartTableRow(name = 'Mainboard Chip IC', cost = 1200, qty = 1, rowNum = 1) {
    const tr = document.createElement('tr');
    tr.className = 'part-row';
    tr.innerHTML = `
      <td style="color: var(--text-secondary); font-weight: 600;">${rowNum}</td>
      <td>
        <input type="text" class="form-input part-name" value="${escapeHtml(name)}" placeholder="รายการอะไหล่">
      </td>
      <td>
        <input type="number" class="form-input part-cost" value="${cost}" min="0" step="50" style="text-align: right;">
      </td>
      <td>
        <input type="number" class="form-input part-qty" value="${qty}" min="1" max="99" style="text-align: center;">
      </td>
      <td style="text-align: center;">
        <button type="button" class="btn-icon-del" title="ลบ">✕</button>
      </td>
    `;

    const costInput = tr.querySelector('.part-cost');
    const qtyInput = tr.querySelector('.part-qty');
    const delBtn = tr.querySelector('.btn-icon-del');

    costInput.addEventListener('input', calculateTechTotal);
    qtyInput.addEventListener('input', calculateTechTotal);
    delBtn.addEventListener('click', () => {
      tr.remove();
      calculateTechTotal();
    });

    DOM.techPartsTableBody.appendChild(tr);
    calculateTechTotal();
  }

  function calculateTechTotal() {
    let grandTotal = 0;
    const rows = DOM.techPartsTableBody.querySelectorAll('.part-row');
    rows.forEach(row => {
      const c = parseFloat(row.querySelector('.part-cost').value) || 0;
      const q = parseInt(row.querySelector('.part-qty').value, 10) || 1;
      grandTotal += (c * q);
    });
    DOM.techCalculatedTotal.textContent = `${formatMoney(grandTotal)} บาท`;
    return grandTotal;
  }

  function handleTechSaveUpdate(e) {
    e.preventDefault();
    const job = AppState.jobs.find(j => j.id === AppState.selectedJobId);
    if (!job) return;

    const oldStatus = job.currentStatus;
    const newStatus = DOM.techStatusSelect.value;
    const newNotes = DOM.techNotesInput.value.trim();

    const updatedParts = [];
    DOM.techPartsTableBody.querySelectorAll('.part-row').forEach(row => {
      const name = row.querySelector('.part-name').value.trim();
      const cost = parseFloat(row.querySelector('.part-cost').value) || 0;
      const qty = parseInt(row.querySelector('.part-qty').value, 10) || 1;
      if (name) updatedParts.push({ name, cost, qty });
    });

    job.currentStatus = newStatus;
    job.technicianNotes = newNotes;
    job.quotation.items = updatedParts;

    syncTimelineWithStatus(job, newStatus);
    saveMockJobs(AppState.jobs);

    showToast('⚠️ โหมดจำลอง: บันทึกข้อมูลและจำลองการแจ้งเตือนสำเร็จ (ยังไม่มี Backend จริง)', 'warning', 5000);
    showLineNotificationModal(job, oldStatus, newStatus);
  }

  function syncTimelineWithStatus(job, statusKey) {
    const statusDef = MOCK_STATUSES[statusKey];
    if (!statusDef || statusDef.stepIndex < 0) return;
    const targetStep = statusDef.stepIndex;

    job.timeline.forEach(step => {
      if (step.step < targetStep) {
        step.completed = true;
        step.active = false;
      } else if (step.step === targetStep) {
        step.completed = false;
        step.active = true;
        step.timestamp = 'อัปเดตล่าสุด';
      } else {
        step.completed = false;
        step.active = false;
      }
    });
  }

  function showLineNotificationModal(job, oldStatus, newStatus) {
    const statusDef = MOCK_STATUSES[newStatus];
    const totalAmount = job.quotation.items.reduce((sum, item) => sum + (item.cost * (item.qty || 1)), 0);

    DOM.mockLineMessageBody.innerHTML = `
      <div style="font-weight: 700; color: #06C755; margin-bottom: 6px;">
        📢 แจ้งเตือนสถานะงานซ่อมคอมพิวเตอร์
      </div>
      <div>เรียน <strong>${maskCustomerName(job.customerName)}</strong></div>
      <div style="margin: 6px 0;">หมายเลขติดตามงาน: <strong>${job.id}</strong></div>
      <div>อุปกรณ์: <strong>${escapeHtml(job.deviceModel)}</strong></div>
      <hr style="border: none; border-top: 1px dashed #CBD5E1; margin: 8px 0;">
      <div>สถานะ: <strong style="color: ${statusDef.color};">${statusDef.label}</strong></div>
      <div style="font-size: 0.82rem; color: var(--text-secondary); margin-top: 4px;">
        ${job.technicianNotes ? `บันทึกช่าง: "${escapeHtml(job.technicianNotes)}"` : ''}
      </div>
      ${totalAmount > 0 ? `<div style="margin-top: 6px; font-size: 0.84rem;">ยอดประเมินรวม: <strong>${formatMoney(totalAmount)} บาท</strong></div>` : ''}
    `;

    openModal('modalLineNotification');
  }

  /* =========================================================================
     6. SCREEN 7: LOGIN & AUTHENTICATION (Always Last Position)
     ========================================================================= */

  function handleLoginSubmit(e) {
    e.preventDefault();
    Validator.clearAllErrors(DOM.formCuteLogin);

    let hasError = false;
    if (!Validator.isRequired(DOM.loginUsername.value)) {
      Validator.showError(DOM.loginUsername, 'กรุณาระบุชื่อผู้ใช้หรืออีเมล');
      hasError = true;
    }
    if (!Validator.isRequired(DOM.loginPassword.value)) {
      Validator.showError(DOM.loginPassword, 'กรุณาระบุรหัสผ่าน');
      hasError = true;
    }
    if (hasError) return;

    const username = DOM.loginUsername.value.trim();
    const isTech = DOM.tabLoginTech.classList.contains('active');

    performMockLogin(
      isTech ? 'ช่างซ่อม' : 'ผู้ดูแลระบบ',
      username.includes('@') ? username.split('@')[0] : username,
      isTech ? 'technician' : 'admin'
    );
  }

  function performMockLogin(title, name, role) {
    const user = { title, name, role };
    AppState.loggedInUser = user;
    localStorage.setItem('repair_tracker_logged_in_user', JSON.stringify(user));
    updateUserHeaderUI();

    showToast(`เข้าสู่ระบบในบทบาท ${user.title}: ${user.name} สำเร็จ (จำลอง)`, 'success', 4000);

    if (role === 'technician') {
      setRole('technician');
    } else {
      setRole('admin');
    }
  }

  function handleLogout() {
    AppState.loggedInUser = null;
    localStorage.removeItem('repair_tracker_logged_in_user');
    updateUserHeaderUI();
    showToast('ออกจากระบบเรียบร้อยแล้ว', 'info');
    setRole('customer');
  }

  /* =========================================================================
     7. DIGITAL SIGNATURE CANVAS & LOAN
     ========================================================================= */

  function initSignatureCanvas() {
    const canvas = DOM.signatureCanvas;
    if (!canvas) return;

    AppState.signatureCanvas = canvas;
    AppState.signatureCtx = canvas.getContext('2d');
    const ctx = AppState.signatureCtx;
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#2563EB';

    function resizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0) {
        canvas.width = rect.width;
        canvas.height = 140;
        ctx.lineWidth = 2.5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = '#2563EB';
      }
    }
    window.addEventListener('resize', resizeCanvas);

    function getCoords(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return { x: clientX - rect.left, y: clientY - rect.top };
    }

    function startDraw(e) {
      e.preventDefault();
      AppState.isDrawing = true;
      const c = getCoords(e);
      ctx.beginPath();
      ctx.moveTo(c.x, c.y);
    }

    function draw(e) {
      if (!AppState.isDrawing) return;
      e.preventDefault();
      const c = getCoords(e);
      ctx.lineTo(c.x, c.y);
      ctx.stroke();
    }

    function endDraw(e) {
      if (AppState.isDrawing) {
        AppState.isDrawing = false;
        ctx.closePath();
      }
    }

    canvas.addEventListener('mousedown', startDraw);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', endDraw);
    canvas.addEventListener('mouseleave', endDraw);

    canvas.addEventListener('touchstart', startDraw, { passive: false });
    canvas.addEventListener('touchmove', draw, { passive: false });
    canvas.addEventListener('touchend', endDraw);

    DOM.btnClearSignature.addEventListener('click', clearSignature);
  }

  function clearSignature() {
    if (!AppState.signatureCtx || !AppState.signatureCanvas) return;
    AppState.signatureCtx.clearRect(0, 0, AppState.signatureCanvas.width, AppState.signatureCanvas.height);
    DOM.signatureFeedback.textContent = '';
    DOM.signatureFeedback.style.display = 'none';
  }

  function openLoanSignatureModal(job) {
    clearSignature();
    DOM.modalLoanItemName.textContent = job.loanEquipment.itemName || 'Adapter 96W';
    openModal('modalLoanSignature');
  }

  function handleConfirmLoanAgreement() {
    const job = AppState.jobs.find(j => j.id === AppState.selectedJobId);
    if (!job) return;

    const canvas = AppState.signatureCanvas;
    const blank = document.createElement('canvas');
    blank.width = canvas.width;
    blank.height = canvas.height;
    if (canvas.toDataURL() === blank.toDataURL()) {
      DOM.signatureFeedback.textContent = 'กรุณาเซ็นชื่อลงในกรอบก่อนนะคะ';
      DOM.signatureFeedback.style.display = 'block';
      return;
    }

    job.loanEquipment.status = 'BORROWED';
    job.loanEquipment.borrowDate = new Date().toLocaleString('th-TH');
    job.loanEquipment.signatureDataUrl = canvas.toDataURL();
    saveMockJobs(AppState.jobs);

    closeModal('modalLoanSignature');
    renderLoanSectionSaaS(job);

    showToast('⚠️ โหมดจำลอง: บันทึกการยินยอมยืมอุปกรณ์และลายเซ็นใน Mock Data เรียบร้อยแล้ว (ไม่มี Backend)', 'warning', 5500);
  }

  /* =========================================================================
     8. DASHBOARD & NEW JOB
     ========================================================================= */

  function renderDashboard() {
    const jobs = AppState.jobs;
    DOM.statTotalJobs.textContent = jobs.length;
    DOM.statPendingJobs.textContent = jobs.filter(j => ['RECEIVED', 'CHECKING', 'WAITING_PARTS'].includes(j.currentStatus)).length;
    DOM.statCompletedJobs.textContent = jobs.filter(j => ['COMPLETED', 'DELIVERED'].includes(j.currentStatus)).length;

    let revenue = 0;
    jobs.forEach(j => {
      j.quotation.items.forEach(i => revenue += (i.cost * (i.qty || 1)));
    });
    DOM.statTotalRevenue.textContent = `${formatMoney(revenue)} ฿`;

    filterAndRenderDashboardJobs();
  }

  function filterAndRenderDashboardJobs() {
    const statusFilter = DOM.dashStatusFilter.value;
    const query = DOM.dashSearchInput.value.trim().toLowerCase();

    const filtered = AppState.jobs.filter(job => {
      const matchStatus = statusFilter === 'ALL' || job.currentStatus === statusFilter;
      const matchText = job.id.toLowerCase().includes(query) ||
                        job.customerName.toLowerCase().includes(query) ||
                        job.deviceModel.toLowerCase().includes(query);
      return matchStatus && matchText;
    });

    if (filtered.length === 0) {
      DOM.dashJobsListContainer.innerHTML = '<div style="text-align:center; padding:20px; color:var(--text-secondary);">ไม่พบรายการที่ค้นหา</div>';
      return;
    }

    DOM.dashJobsListContainer.innerHTML = filtered.map(job => {
      const statusDef = MOCK_STATUSES[job.currentStatus] || MOCK_STATUSES.RECEIVED;
      const totalCost = job.quotation.items.reduce((s, i) => s + (i.cost * (i.qty || 1)), 0);

      return `
        <div class="card" style="margin-bottom: 12px; border-left: 4px solid ${statusDef.color};">
          <div class="card-body" style="padding: 14px 18px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 4px;">
              <strong style="color: var(--primary); font-family: var(--font-mono); font-size: 0.95rem;">${job.id}</strong>
              <span class="status-badge status-${job.currentStatus}" style="font-size:0.74rem;">${statusDef.label}</span>
            </div>
            <div style="font-size:0.88rem; font-weight:600; color:var(--text-primary);">${escapeHtml(job.deviceModel)}</div>
            <div style="font-size:0.78rem; color:var(--text-secondary); margin-bottom:10px;">
              ${escapeHtml(job.customerName)} (${job.customerPhone}) • รวม: ${formatMoney(totalCost)} ฿
            </div>
            <div style="display:flex; gap:8px;">
              <button type="button" class="btn btn-secondary btn-sm btn-dash-view" data-id="${job.id}">👁️ ลูกค้า</button>
              <button type="button" class="btn btn-primary btn-sm btn-dash-edit" data-id="${job.id}">🔧 ช่างซ่อม</button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    DOM.dashJobsListContainer.querySelectorAll('.btn-dash-view').forEach(btn => {
      btn.addEventListener('click', () => openJobDetailScreen(btn.getAttribute('data-id')));
    });
    DOM.dashJobsListContainer.querySelectorAll('.btn-dash-edit').forEach(btn => {
      btn.addEventListener('click', () => openTechUpdateScreen(btn.getAttribute('data-id')));
    });
  }

  function handleCreateJobSubmit(e) {
    Validator.clearAllErrors(DOM.formCreateJob);

    let hasError = false;
    if (!Validator.isRequired(DOM.newCustomerName.value)) {
      Validator.showError(DOM.newCustomerName, 'กรุณาระบุชื่อลูกค้า');
      hasError = true;
    }
    if (!Validator.isRequired(DOM.newCustomerPhone.value)) {
      Validator.showError(DOM.newCustomerPhone, 'กรุณาระบุเบอร์โทร');
      hasError = true;
    }
    if (!Validator.isRequired(DOM.newDeviceModel.value)) {
      Validator.showError(DOM.newDeviceModel, 'กรุณาระบุยี่ห้อ/รุ่น');
      hasError = true;
    }
    if (!Validator.isRequired(DOM.newSymptoms.value)) {
      Validator.showError(DOM.newSymptoms, 'กรุณาระบุอาการเสีย');
      hasError = true;
    }
    if (hasError) {
      e.preventDefault();
      return;
    }

    // หากเปิดผ่าน Web Server เช่น XAMPP (http: หรือ https:) ให้ส่ง Form POST ไปยัง PHP Handler (process.php)
    if (window.location.protocol.startsWith('http')) {
      // ให้เบราว์เซอร์ส่ง HTTP POST ตาม action="process.php" ของ Form โดยตรง
      return;
    }

    // กรณีเปิดแบบ Local File (file://) จำลองการบันทึกใน Mock Data
    e.preventDefault();

    const newId = `REP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newJob = {
      id: newId,
      customerName: DOM.newCustomerName.value.trim(),
      customerPhone: Validator.formatThaiPhone(DOM.newCustomerPhone.value.trim()),
      deviceType: DOM.newDeviceType.value,
      deviceModel: DOM.newDeviceModel.value.trim(),
      serialNumber: DOM.newSerialNo.value.trim() || 'SN-UNKNOWN',
      symptom: DOM.newSymptoms.value.trim(),
      receiveDate: new Date().toLocaleDateString('th-TH') + ' ' + new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }),
      currentStatus: 'RECEIVED',
      photos: [
        {
          url: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=400&q=80',
          caption: 'รูปแรกรับเข้าระบบ'
        }
      ],
      timeline: [
        { step: 1, title: 'รับเรื่องส่งซ่อม', timestamp: 'เมื่อสักครู่', completed: true },
        { step: 2, title: 'ตรวจเช็กอาการ', timestamp: 'รอดำเนินการ', completed: false, active: true },
        { step: 3, title: 'รออะไหล่', timestamp: 'รอดำเนินการ', completed: false },
        { step: 4, title: 'กำลังซ่อม', timestamp: 'รอดำเนินการ', completed: false },
        { step: 5, title: 'ซ่อมเสร็จสิ้น', timestamp: 'รอดำเนินการ', completed: false }
      ],
      quotation: {
        status: 'PENDING',
        items: [{ name: 'ค่าบริการตรวจเช็กอาการ', cost: 300, qty: 1 }],
        approvedAt: null
      },
      loanEquipment: {
        eligible: DOM.newOfferLoanCheckbox.checked,
        itemName: 'Adapter USB-C 65W สำรอง',
        itemCode: 'LOAN-ADP-065',
        status: DOM.newOfferLoanCheckbox.checked ? 'AVAILABLE' : 'NONE'
      }
    };

    AppState.jobs.unshift(newJob);
    saveMockJobs(AppState.jobs);

    DOM.formCreateJob.reset();
    showToast(`⚠️ โหมดจำลอง: สร้างใบรับซ่อม ${newId} บันทึกลง Mock Data แล้ว`, 'warning', 5000);
    openJobDetailScreen(newId);
    renderRecentJobsList();
    renderDashboard();
  }

  /* =========================================================================
     9. LIGHTBOX & MODALS
     ========================================================================= */

  function openLightbox(photos, startIndex = 0) {
    if (!photos || photos.length === 0) return;
    const p = photos[startIndex];
    DOM.lightboxImage.src = p.url;
    DOM.lightboxCaption.textContent = p.caption || `ภาพที่ ${startIndex + 1}`;
    openModal('modalPhotoViewer');
  }

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.add('active');
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.remove('active');
  }

  /* =========================================================================
     10. TOAST
     ========================================================================= */

  function showToast(message, type = 'info', duration = 3800) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <span>${escapeHtml(message)}</span>
      <button style="background:none; border:none; color:#fff; cursor:pointer; margin-left:8px;" aria-label="ปิด">✕</button>
    `;

    toast.querySelector('button').addEventListener('click', () => toast.remove());
    DOM.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  /* =========================================================================
     11. EVENT BINDING (Exact Order: 1. ลูกค้า 2. ช่างซ่อม 3. แดชบอร์ด 4. เข้าสู่ระบบ)
     ========================================================================= */

  function bindEvents() {
    DOM.brandHomeLink.addEventListener('click', () => switchScreen('screenTrack'));

    DOM.btnShowLinePreview.addEventListener('click', () => {
      const currentJob = AppState.jobs.find(j => j.id === AppState.selectedJobId) || AppState.jobs[0];
      showLineNotificationModal(currentJob, currentJob.currentStatus, currentJob.currentStatus);
    });

    // 1. Desktop Navigation Links (Ordered: 1. ลูกค้า 2. ช่างซ่อม 3. แดชบอร์ดและรายงาน 4. เข้าสู่ระบบ)
    DOM.desktopNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        const targetScreen = link.getAttribute('data-nav-target');
        if (targetScreen === 'screenTechUpdate') {
          const targetId = AppState.selectedJobId || (AppState.jobs && AppState.jobs[0] ? AppState.jobs[0].id : 'REP-2026-0891');
          openTechUpdateScreen(targetId);
        } else if (targetScreen === 'screenDashboard') {
          switchScreen('screenDashboard');
          renderDashboard();
        } else {
          switchScreen(targetScreen);
        }
      });
    });

    // 2. Mobile Secondary Role Buttons
    DOM.roleButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        setRole(btn.getAttribute('data-role'));
      });
    });

    // 3. Mobile Bottom Navigation Items
    DOM.bottomNavItems.forEach(item => {
      item.addEventListener('click', () => {
        const target = item.getAttribute('data-target');
        if (target === 'screenTechUpdate') {
          const targetId = AppState.selectedJobId || (AppState.jobs && AppState.jobs[0] ? AppState.jobs[0].id : 'REP-2026-0891');
          openTechUpdateScreen(targetId);
        } else if (target === 'screenDashboard') {
          switchScreen('screenDashboard');
          renderDashboard();
        } else {
          switchScreen(target);
        }
      });
    });

    // Screen 1 Events
    DOM.formSearchJob.addEventListener('submit', handleSearchSubmit);

    DOM.chipButtons.forEach(chip => {
      chip.addEventListener('click', () => {
        DOM.trackInput.value = chip.getAttribute('data-search');
        handleSearchSubmit();
      });
    });

    DOM.btnOpenQrScanner.addEventListener('click', () => openModal('modalQrScanner'));

    document.querySelectorAll('.btn-sim-scan').forEach(btn => {
      btn.addEventListener('click', () => {
        DOM.trackInput.value = btn.getAttribute('data-code');
        closeModal('modalQrScanner');
        handleSearchSubmit();
      });
    });

    // Screen 2 Events
    DOM.btnBackToTrack.addEventListener('click', () => switchScreen('screenTrack'));

    DOM.btnViewAllPhotos.addEventListener('click', () => {
      const job = AppState.jobs.find(j => j.id === AppState.selectedJobId);
      if (job) openLightbox(job.photos, 0);
    });

    // Dialog Confirmation Triggers
    DOM.btnExecuteApprove.addEventListener('click', handleConfirmApproveExecution);
    DOM.btnExecuteReject.addEventListener('click', handleConfirmRejectExecution);

    DOM.btnConfirmLoanAgreement.addEventListener('click', handleConfirmLoanAgreement);

    // Screen 3 Events
    DOM.btnBackToDashboard.addEventListener('click', () => {
      switchScreen('screenDashboard');
      renderDashboard();
    });

    DOM.btnAddPartRow.addEventListener('click', () => {
      const rowNum = DOM.techPartsTableBody.querySelectorAll('.part-row').length + 1;
      addPartTableRow('', 500, 1, rowNum);
    });

    DOM.formTechUpdate.addEventListener('submit', handleTechSaveUpdate);

    DOM.btnMockAddPhoto.addEventListener('click', () => {
      const job = AppState.jobs.find(j => j.id === AppState.selectedJobId);
      if (job) {
        job.photos.push({
          url: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=400&q=80',
          caption: 'รูปชิ้นส่วนขณะตรวจซ่อม'
        });
        saveMockJobs(AppState.jobs);
        renderTechPhotos(job.photos);
        showToast('แนบรูปภาพประกอบการซ่อมเรียบร้อย', 'info');
      }
    });

    DOM.btnMockAttachFile.addEventListener('click', () => DOM.btnMockAddPhoto.click());

    DOM.btnTechMarkReturned.addEventListener('click', () => {
      const job = AppState.jobs.find(j => j.id === AppState.selectedJobId);
      if (job && job.loanEquipment) {
        job.loanEquipment.status = 'RETURNED';
        saveMockJobs(AppState.jobs);
        DOM.techLoanStatusText.textContent = 'ส่งคืนอุปกรณ์เรียบร้อยแล้ว';
        DOM.btnTechMarkReturned.style.display = 'none';
        showToast('บันทึกรับคืนอุปกรณ์ใน Mock Data เรียบร้อยแล้ว', 'success');
      }
    });

    // Screen 7 Login Events
    DOM.tabLoginTech.addEventListener('click', () => {
      DOM.tabLoginTech.classList.add('active');
      DOM.tabLoginAdmin.classList.remove('active');
      DOM.loginUsername.value = 'wichai.tech';
    });

    DOM.tabLoginAdmin.addEventListener('click', () => {
      DOM.tabLoginAdmin.classList.add('active');
      DOM.tabLoginTech.classList.remove('active');
      DOM.loginUsername.value = 'naphat.admin';
    });

    DOM.formCuteLogin.addEventListener('submit', handleLoginSubmit);

    DOM.btnQuickLoginTech.addEventListener('click', () => {
      performMockLogin('ช่างซ่อม', 'ช่างวิชัย รวดเร็ว', 'technician');
    });

    DOM.btnQuickLoginAdmin.addEventListener('click', () => {
      performMockLogin('ผู้ดูแลระบบ', 'ณภัทร แอดมิน', 'admin');
    });

    DOM.btnQuickLogout.addEventListener('click', handleLogout);

    // Screen 4 & 5 Events
    DOM.btnBackFromNewJob.addEventListener('click', () => switchScreen('screenDashboard'));
    DOM.formCreateJob.addEventListener('submit', handleCreateJobSubmit);
    DOM.newCustomerPhone.addEventListener('input', (e) => {
      e.target.value = Validator.formatThaiPhone(e.target.value);
    });

    DOM.dashStatusFilter.addEventListener('change', filterAndRenderDashboardJobs);
    DOM.dashSearchInput.addEventListener('input', filterAndRenderDashboardJobs);
    DOM.btnResetMockData.addEventListener('click', () => {
      if (confirm('ต้องการคืนค่า Mock Data เป็นค่าเริ่มต้นหรือไม่?')) {
        AppState.jobs = resetMockJobs();
        renderRecentJobsList();
        renderDashboard();
        showToast('คืนค่า Mock Data เป็นค่าเริ่มต้นเรียบร้อย', 'info');
      }
    });
    DOM.btnDashNewJob.addEventListener('click', () => switchScreen('screenNewJob'));

    // Modal close buttons
    document.querySelectorAll('.btn-close-modal').forEach(btn => {
      btn.addEventListener('click', () => closeModal(btn.getAttribute('data-modal')));
    });

    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) overlay.classList.remove('active');
      });
    });
  }

  /* =========================================================================
     12. HELPER UTILITIES
     ========================================================================= */

  function formatMoney(amount) {
    return Number(amount || 0).toLocaleString('th-TH');
  }

  function maskPhoneNumber(phone) {
    if (!phone) return '-';
    const clean = phone.replace(/\D/g, '');
    if (clean.length === 10) {
      return `${clean.slice(0, 3)}-XXX-${clean.slice(7)}`;
    }
    return phone;
  }

  function maskCustomerName(fullName) {
    if (!fullName) return 'ลูกค้า';
    const parts = fullName.trim().split(' ');
    if (parts.length > 1) {
      return `${parts[0]} ${parts[1].charAt(0)}.`;
    }
    return fullName;
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  document.addEventListener('DOMContentLoaded', initApp);

})();
