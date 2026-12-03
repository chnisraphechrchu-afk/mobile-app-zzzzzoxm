<?php
/**
 * ==============================================================================
 * equipment.php — ค้นหารายการ "อุปกรณ์สำรองให้ยืม" จาก PHP Array
 * ==============================================================================
 * โจทย์: เพิ่มช่องค้นหารายการจากข้อมูลใน PHP Array (ไม่ใช้ฐานข้อมูล)
 *        และต้องค้นจาก "ชื่อ" แบบไม่ต้องพิมพ์ครบทั้งคำ (Partial Search)
 *
 * แนวทางที่เลือกใช้:
 *   - เก็บข้อมูลใน PHP Array (data/loan_inventory.php) แทนตาราง MySQL
 *   - ค้นหาด้วยฟังก์ชันใน includes/search_functions.php (mb_stripos)
 *   - ใช้ HTTP GET (?q=...&status=...) เพื่อให้ "แชร์ลิงก์ผลค้นหา" ได้
 *   - ทำงานได้แม้ปิด JavaScript (Progressive Enhancement)
 *
 * ความปลอดภัย:
 *   - จำกัดความยาวคำค้น 50 ตัวอักษร และจำกัดจำนวนคำ 5 คำ
 *   - ตรวจค่า status ด้วย Whitelist (array_key_exists)
 *   - แสดงผลทุกจุดด้วย htmlspecialchars() ผ่านฟังก์ชัน e()
 *   - ไม่มี SQL / ไม่มี eval / ไม่รับชื่อไฟล์จากผู้ใช้
 * ==============================================================================
 */

declare(strict_types=1);

require_once __DIR__ . '/includes/search_functions.php';

/** @var array<int, array<string, mixed>> $inventory */
$inventory = require __DIR__ . '/data/loan_inventory.php';
if (!is_array($inventory)) {
    $inventory = [];
}

/* ------------------------------------------------------------------------------
   1) รับคำค้น (GET) + ทำความสะอาดข้อมูล
   ------------------------------------------------------------------------------ */
$rawQuery = isset($_GET['q']) ? (string) $_GET['q'] : '';
$collapsed = preg_replace('/\s+/u', ' ', $rawQuery);
$query = trim((string) ($collapsed ?? $rawQuery));

// จำกัดความยาวเพื่อกันการป่วนระบบ (และให้ URL อ่านง่าย)
if (mb_strlen($query, 'UTF-8') > 50) {
    $query = mb_substr($query, 0, 50, 'UTF-8');
}

$keywords = split_keywords($query);

/* ------------------------------------------------------------------------------
   2) ตัวกรองสถานะ (Whitelist เท่านั้น)
   ------------------------------------------------------------------------------ */
$statusOptions = [
    'all' => 'ทั้งหมด',
    'available' => 'พร้อมให้ยืม',
    'unavailable' => 'ไม่ว่าง / ซ่อมบำรุง',
];

$status = isset($_GET['status']) ? (string) $_GET['status'] : 'all';
if (!array_key_exists($status, $statusOptions)) {
    $status = 'all';
}

/* ------------------------------------------------------------------------------
   3) ค้นหา + กรอง (ทั้งหมดทำบน PHP Array — ไม่มี SQL)
   ------------------------------------------------------------------------------ */
$startTime = microtime(true);

$results = array_values(array_filter($inventory, static function (array $item) use ($keywords, $status): bool {
    $isAvailable = !empty($item['available']);

    if ($status === 'available' && !$isAvailable) {
        return false;
    }
    if ($status === 'unavailable' && $isAvailable) {
        return false;
    }

    return item_matches_keywords($item, $keywords);
}));

// เรียงลำดับ: ของที่พร้อมให้ยืมขึ้นก่อน แล้วเรียงตามชื่อ
usort($results, static function (array $a, array $b): int {
    $aAvailable = !empty($a['available']) ? 1 : 0;
    $bAvailable = !empty($b['available']) ? 1 : 0;

    if ($aAvailable !== $bAvailable) {
        return $bAvailable <=> $aAvailable;
    }

    return strcmp((string) $a['name'], (string) $b['name']);
});

$elapsedMs = (microtime(true) - $startTime) * 1000;

$totalItems = count($inventory);
$availableTotal = count(array_filter($inventory, static function (array $item): bool {
    return !empty($item['available']);
}));
$resultCount = count($results);

/* ------------------------------------------------------------------------------
   4) ตัวช่วยสร้าง HTML ของการ์ด 1 รายการ
   ------------------------------------------------------------------------------ */

/**
 * @param array<string, mixed> $item
 * @param string[]             $keywords
 */
function render_inventory_card(array $item, array $keywords): string
{
    $isAvailable = !empty($item['available']);
    $itemStatus = (string) ($item['status'] ?? 'available');

    $pillClass = 'ok';
    $pillText = 'พร้อมให้ยืม';

    if (!$isAvailable) {
        if ($itemStatus === 'maintenance') {
            $pillClass = 'fix';
            $pillText = 'ซ่อมบำรุง';
        } else {
            $pillClass = 'busy';
            $pillText = 'ถูกยืมอยู่';
        }
    }

    $note = trim((string) ($item['note'] ?? ''));
    if (!empty($item['current_job_id'])) {
        $note = trim($note . ' • ผูกกับงาน ' . (string) $item['current_job_id']);
    }

    $deposit = (int) ($item['deposit'] ?? 0);
    $depositText = $deposit > 0
        ? 'มัดจำ ' . number_format($deposit) . ' ฿'
        : 'ไม่ต้องมัดจำ';

    ob_start();
    ?>
    <article class="inventory-card">
      <div class="inventory-icon" aria-hidden="true"><?= e($item['icon'] ?? '📦') ?></div>

      <div class="inventory-body">
        <h3 class="inventory-title"><?= highlight_keywords((string) $item['name'], $keywords) ?></h3>

        <div class="inventory-meta">
          <span class="inventory-code"><?= highlight_keywords((string) $item['code'], $keywords) ?></span>
          <span><?= e($item['brand'] ?? '') ?> · <?= e($item['category'] ?? '') ?></span>
        </div>

        <div class="inventory-footer">
          <span class="status-pill <?= e($pillClass) ?>">
            <span class="dot" aria-hidden="true"></span><?= e($pillText) ?>
          </span>
          <span class="deposit-text">
            <?= e($depositText) ?> · ยืมได้ <?= (int) ($item['max_days'] ?? 0) ?> วัน
          </span>
        </div>

        <?php if (!$isAvailable && $note !== ''): ?>
          <p class="inventory-note"><?= e($note) ?></p>
        <?php endif; ?>
      </div>
    </article>
    <?php

    return (string) ob_get_clean();
}

/* ------------------------------------------------------------------------------
   5) ข้อมูลประกอบหน้าจอ
   ------------------------------------------------------------------------------ */
$quickKeywords = ['note', 'adapter', 'จอ', 'dell', 'keyboard'];

$filters = [
    'all' => ['label' => $statusOptions['all'], 'count' => $totalItems],
    'available' => ['label' => $statusOptions['available'], 'count' => $availableTotal],
    'unavailable' => ['label' => $statusOptions['unavailable'], 'count' => $totalItems - $availableTotal],
];

// โค้ดตัวอย่างที่แสดงในการ์ดอธิบาย (escape ก่อนแสดงผล)
$snippet = <<<'PHP'
$haystack = mb_strtolower($item['name'] . ' ' . $item['brand'], 'UTF-8');
$isMatch  = mb_stripos($haystack, $keyword, 0, 'UTF-8') !== false;
// mb_stripos() = ค้นหาแบบ substring + ไม่สนตัวพิมพ์ => พิมพ์แค่บางส่วนก็เจอ
PHP;
?>
<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <meta name="description" content="ค้นหาอุปกรณ์สำรองให้ยืม จากข้อมูล PHP Array แบบไม่ต้องพิมพ์ครบทั้งคำ">
  <title>ค้นหาอุปกรณ์สำรอง • Repair Tracker System</title>

  <!-- Google Fonts (ชุดเดียวกับหน้าหลัก เพื่อความสม่ำเสมอของ UI) -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Prompt:wght@300;400;500;600;700&display=swap" rel="stylesheet">

  <!-- CSS เดิมของโปรเจกต์ (ไม่แก้ไข) -->
  <link rel="stylesheet" href="css/main.css">
  <link rel="stylesheet" href="css/components.css">
  <link rel="stylesheet" href="css/responsive.css">
  <!-- CSS ที่เพิ่มใหม่เฉพาะหน้านี้ -->
  <link rel="stylesheet" href="css/search-page.css">
</head>
<body>

  <!-- Global Simulation Banner (คงรูปแบบเดิมของโปรเจกต์) -->
  <aside class="simulation-banner" role="banner">
    <div class="simulation-banner-content">
      <span class="simulation-tag">PHP Array</span>
      <span>⚡ ค้นหาด้วย PHP + mb_stripos() จาก Array โดยตรง • ไม่ใช้ฐานข้อมูล • ข้อมูลเป็นชุดจำลอง</span>
    </div>
  </aside>

  <div class="app-container">
    <main class="app-content">

      <!-- Sub-page Header (สไตล์เดียวกับหน้าจอรายละเอียดงานซ่อม) -->
      <div class="screen-saas-header-navy">
        <a class="btn-saas-back-glass" href="index.php">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
          <span>กลับ</span>
        </a>
        <h2>อุปกรณ์สำรอง</h2>
        <div style="width: 48px;" aria-hidden="true"></div>
      </div>

      <!-- ============================ ช่องค้นหา ============================ -->
      <section class="search-hero-saas">
        <div class="search-hero-title-row">
          <h2>ค้นหาอุปกรณ์สำรองให้ยืม</h2>
        </div>
        <p class="search-hero-subtitle">
          พิมพ์เพียงบางส่วนของชื่อก็ค้นเจอ (ไม่ต้องพิมพ์ครบคำ) รองรับทั้งภาษาไทยและอังกฤษ
        </p>

        <form action="equipment.php" method="get" role="search">
          <div class="search-input-field <?= $query !== '' ? 'has-clear' : '' ?>">
            <label for="equipmentSearch" class="sr-only" style="display:none;">ค้นหาชื่ออุปกรณ์</label>
            <input
              type="search"
              id="equipmentSearch"
              name="q"
              class="form-input"
              value="<?= e($query) ?>"
              placeholder="เช่น note, adapter, จอ, dell"
              maxlength="50"
              autocomplete="off"
              aria-describedby="searchHelp"
            >
            <?php if ($query !== ''): ?>
              <a class="search-clear" href="<?= e(build_query_url('equipment.php', ['status' => $status])) ?>" aria-label="ล้างคำค้นหา">&times;</a>
            <?php endif; ?>
            <input type="hidden" name="status" value="<?= e($status) ?>">
          </div>

          <div class="search-action-grid">
            <a class="btn btn-outline-primary" href="equipment.php">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M3 6h18"></path>
                <path d="M8 12h13"></path>
                <path d="M13 18h8"></path>
              </svg>
              <span>ล้างคำค้นหา</span>
            </a>
            <button type="submit" class="btn btn-primary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <span>ค้นหา</span>
            </button>
          </div>

          <p class="search-help-text" id="searchHelp">
            ค้นจาก <strong>ชื่อ / รหัส / ยี่ห้อ / หมวดหมู่ / คำพ้อง</strong> —
            ไม่สนตัวพิมพ์เล็ก-ใหญ่ และพิมพ์ต่อกันได้หลายคำ เช่น <code>adapter apple</code>
          </p>
        </form>

        <!-- ปุ่มทดสอบคำค้นแบบบางส่วน -->
        <div class="quick-chips-saas">
          <div class="quick-chips-title">ลองกดคำค้นตัวอย่าง (ค้นแบบบางส่วน):</div>
          <div class="chip-group-saas">
            <?php foreach ($quickKeywords as $keyword): ?>
              <a class="saas-chip"
                 href="<?= e(build_query_url('equipment.php', ['q' => $keyword, 'status' => $status])) ?>">
                <?= e($keyword) ?>
              </a>
            <?php endforeach; ?>
          </div>
        </div>
      </section>

      <!-- ============================ ตัวกรองสถานะ ============================ -->
      <nav class="filter-row" aria-label="กรองตามสถานะอุปกรณ์">
        <?php foreach ($filters as $filterKey => $filter): ?>
          <a class="filter-pill <?= $status === $filterKey ? 'active' : '' ?>"
             href="<?= e(build_query_url('equipment.php', ['q' => $query, 'status' => $filterKey === 'all' ? '' : $filterKey])) ?>"
             <?= $status === $filterKey ? 'aria-current="true"' : '' ?>>
            <span><?= e($filter['label']) ?></span>
            <span class="count"><?= (int) $filter['count'] ?></span>
          </a>
        <?php endforeach; ?>
      </nav>

      <!-- ============================ สรุปผลการค้นหา ============================ -->
      <div class="result-bar">
        <p class="result-bar-text">
          <?php if ($query !== ''): ?>
            พบ <strong><?= $resultCount ?></strong> รายการ
            สำหรับคำค้น <span class="query-text">“<?= e($query) ?>”</span>
          <?php else: ?>
            อุปกรณ์ทั้งหมด <strong><?= $resultCount ?></strong> รายการ
          <?php endif; ?>
          <?php if (count($keywords) > 1): ?>
            <span style="color: var(--text-muted);">(ค้นด้วย <?= count($keywords) ?> คำ)</span>
          <?php endif; ?>
        </p>
        <span class="query-time">PHP Array • <?= number_format($elapsedMs, 2) ?> ms</span>
      </div>

      <!-- ============================ ผลลัพธ์ ============================ -->
      <?php if ($resultCount > 0): ?>
        <div class="inventory-list">
          <?php foreach ($results as $item): ?>
            <?= render_inventory_card($item, $keywords) ?>
          <?php endforeach; ?>
        </div>
      <?php else: ?>
        <div class="empty-result" role="status">
          <span class="emoji" aria-hidden="true">🔍</span>
          <h3>ไม่พบอุปกรณ์ที่ตรงกับคำค้น</h3>
          <p>
            ลองพิมพ์สั้นลง เช่น <strong>note</strong> หรือ <strong>adap</strong>
            หรือเลือกดูอุปกรณ์ทั้งหมด
          </p>
          <div class="suggestion-row">
            <a class="saas-chip" href="equipment.php">ดูทั้งหมด</a>
            <?php foreach (array_slice($quickKeywords, 0, 3) as $keyword): ?>
              <a class="saas-chip"
                 href="<?= e(build_query_url('equipment.php', ['q' => $keyword])) ?>">
                <?= e($keyword) ?>
              </a>
            <?php endforeach; ?>
          </div>
        </div>
      <?php endif; ?>

      <!-- ============================ คำอธิบายการทำงาน ============================ -->
      <div class="card search-note-card">
        <div class="card-header">
          <h3 class="card-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="16" x2="12" y2="12"></line>
              <line x1="12" y1="8" x2="12.01" y2="8"></line>
            </svg>
            <span>หน้านี้ทำงานอย่างไร (ไม่ใช้ฐานข้อมูล)</span>
          </h3>
          <span class="status-badge" style="background:#EFF6FF; color:#1D4ED8; border-color:#BFDBFE; font-weight:700;">
            PHP <?= e(PHP_VERSION) ?>
          </span>
        </div>
        <div class="card-body">
          <ul class="search-note-list">
            <li>ข้อมูลเก็บใน <code>data/loan_inventory.php</code> (PHP Array) ทำหน้าที่แทนตาราง MySQL</li>
            <li>ช่องค้นหาส่งค่าแบบ <code>GET</code> ไปที่ <code>equipment.php?q=...</code> แล้วกรองบนเซิร์ฟเวอร์</li>
            <li>ใช้ <code>mb_stripos()</code> ค้นแบบ substring จึงไม่ต้องพิมพ์ครบทั้งคำ และไม่สนตัวพิมพ์</li>
            <li>พิมพ์หลายคำได้ (คั่นด้วยช่องว่าง) ระบบจะต้องเจอ <strong>ทุกคำ</strong> ถึงจะแสดงผล</li>
            <li>คำที่ค้นเจอจะถูกไฮไลต์ด้วย <code>&lt;mark&gt;</code> และ escape HTML ทุกจุดก่อนแสดงผล</li>
            <li>ใช้งานได้แม้ปิด JavaScript เพราะประมวลผลฝั่ง PHP ทั้งหมด</li>
          </ul>

          <details>
            <summary>ดูโค้ดหลักที่ใช้ค้นหา (PHP)</summary>
            <pre class="code-block"><?= e($snippet) ?></pre>
          </details>
        </div>
      </div>

      <p style="margin: 16px 2px 0; font-size: 0.74rem; line-height: 1.6; color: var(--text-muted);">
        * ข้อมูลทั้งหมดเป็นชุดจำลองเพื่อสาธิตการทำงานของช่องค้นหา (Prototype) —
        การขอยืมจริงต้องติดต่อเจ้าหน้าที่ที่สาขา และยังไม่มีการบันทึกลงฐานข้อมูล
      </p>

    </main>
  </div>

</body>
</html>
