/**
 * validation.js
 * ยูทิลิตี้สำหรับตรวจสอบความถูกต้องของฟอร์ม (Form Validation Engine)
 * แสดง Error Message แบบเข้าใจง่าย รองรับการตรวจเบอร์โทรศัพท์, Tracking ID, และข้อมูลจำเป็น
 */

const Validator = {
  // ตรวจสอบว่ามีค่าหรือไม่
  isRequired(value) {
    if (value === null || value === undefined) return false;
    return String(value).trim().length > 0;
  },

  // ตรวจสอบเบอร์โทรศัพท์มือถือไทย (เช่น 0812345678 หรือ 081-234-5678)
  isValidThaiPhone(value) {
    if (!value) return false;
    const cleanNumber = String(value).replace(/[^0-9]/g, '');
    return /^(0[689]\d{8})$/.test(cleanNumber);
  },

  // ตรวจสอบรูปแบบ Tracking ID (เช่น REP-2026-0891) หรือยอมรับขั้นต่ำ 4 ตัวอักษร
  isValidTrackingId(value) {
    if (!value) return false;
    const clean = String(value).trim().toUpperCase();
    return /^REP-\d{4}-\d{3,5}$/i.test(clean) || clean.length >= 4;
  },

  // ตรวจสอบว่าช่องค้นหา (Track Input) กรอกเป็น Tracking ID หรือ เบอร์โทรที่ถูกต้อง
  isValidSearchQuery(value) {
    if (!value) return false;
    const clean = String(value).trim();
    if (clean.length < 3) return false;
    // อาจเป็นเบอร์โทร หรือ Tracking ID
    return true;
  },

  // จัดฟอร์แมตเบอร์โทรให้อัตโนมัติขณะพิมพ์ (e.g. 081-234-5678)
  formatThaiPhone(value) {
    const numbers = String(value).replace(/\D/g, '').substring(0, 10);
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 6) return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
    return `${numbers.slice(0, 3)}-${numbers.slice(3, 6)}-${numbers.slice(6, 10)}`;
  },

  // ตรวจสอบจำนวนเงิน (ต้องเป็นตัวเลข >= 0)
  isValidPrice(value) {
    if (value === '' || value === null) return false;
    const num = Number(value);
    return !isNaN(num) && num >= 0;
  },

  // Helper สำหรับผูกการแสดงผล Error ข้อความใต้ Input
  showError(inputElement, errorMessage) {
    if (!inputElement) return;
    inputElement.classList.add('input-error');
    inputElement.setAttribute('aria-invalid', 'true');

    let feedbackEl = inputElement.parentElement.querySelector('.form-error-feedback');
    if (!feedbackEl) {
      feedbackEl = document.createElement('div');
      feedbackEl.className = 'form-error-feedback';
      feedbackEl.setAttribute('role', 'alert');
      inputElement.parentElement.appendChild(feedbackEl);
    }
    feedbackEl.textContent = errorMessage;
    feedbackEl.style.display = 'block';
  },

  clearError(inputElement) {
    if (!inputElement) return;
    inputElement.classList.remove('input-error');
    inputElement.removeAttribute('aria-invalid');
    const feedbackEl = inputElement.parentElement.querySelector('.form-error-feedback');
    if (feedbackEl) {
      feedbackEl.textContent = '';
      feedbackEl.style.display = 'none';
    }
  },

  // เคลียร์ Error ทั้งหมดใน Form
  clearAllErrors(formElement) {
    if (!formElement) return;
    const errorInputs = formElement.querySelectorAll('.input-error');
    errorInputs.forEach(input => input.classList.remove('input-error'));
    const feedbacks = formElement.querySelectorAll('.form-error-feedback');
    feedbacks.forEach(el => {
      el.textContent = '';
      el.style.display = 'none';
    });
  }
};
