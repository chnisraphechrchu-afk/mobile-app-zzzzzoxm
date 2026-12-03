<?php
/**
 * ==============================================================================
 * includes/search_functions.php
 * ฟังก์ชันค้นหาข้อมูลจาก PHP Array (ไม่ใช้ฐานข้อมูล / ไม่มี SQL)
 * ------------------------------------------------------------------------------
 * แนวคิดการค้นหา "แบบไม่ต้องพิมพ์ครบทั้งคำ" (Partial / Substring Search)
 *   1) normalize ข้อความ: ตัดช่องว่างซ้ำ + แปลงเป็นตัวพิมพ์เล็ก (รองรับภาษาไทย)
 *   2) แยกคำค้นด้วยช่องว่าง -> ได้หลายคำ และต้องเจอ "ทุกคำ" (AND)
 *   3) ใช้ mb_stripos() ซึ่งค้นหาแบบ substring + ไม่สนตัวพิมพ์เล็ก/ใหญ่
 *   4) ไฮไลต์คำที่เจอด้วย <mark> โดย escape HTML ก่อนทุกครั้ง (กัน XSS)
 *
 * หมายเหตุ: ไฟล์นี้ถูกเรียกใช้จาก equipment.php เท่านั้น
 * ==============================================================================
 */

declare(strict_types=1);

if (!function_exists('e')) {
    /**
     * Escape ข้อความก่อนแสดงผลทุกครั้ง (XSS Prevention)
     */
    function e($value): string
    {
        return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
    }
}

if (!function_exists('normalize_search_text')) {
    /**
     * ปรับข้อความให้อยู่ในรูปเดียวกัน เพื่อใช้เทียบแบบไม่สนตัวพิมพ์
     */
    function normalize_search_text(string $text): string
    {
        $collapsed = preg_replace('/\s+/u', ' ', trim($text));
        $text = $collapsed ?? $text;

        return mb_strtolower($text, 'UTF-8');
    }
}

if (!function_exists('split_keywords')) {
    /**
     * แยกคำค้นออกเป็นรายคำ เช่น "adapter apple" -> ['adapter', 'apple']
     * จำกัดจำนวนคำเพื่อกันการป่วนระบบ (สูงสุด 5 คำ)
     *
     * @return string[]
     */
    function split_keywords(string $query, int $limit = 5): array
    {
        $normalized = normalize_search_text($query);
        if ($normalized === '') {
            return [];
        }

        $parts = preg_split('/\s+/u', $normalized) ?: [];
        $parts = array_values(array_filter($parts, static function (string $part): bool {
            return $part !== '';
        }));

        return array_slice($parts, 0, $limit);
    }
}

if (!function_exists('text_contains')) {
    /**
     * ตรวจว่าข้อความ (haystack) มีคำค้น (needle) อยู่หรือไม่
     * ใช้ mb_stripos() เพื่อรองรับภาษาไทย (หลายไบต์) และไม่สนตัวพิมพ์
     */
    function text_contains(string $haystack, string $needle): bool
    {
        if ($needle === '') {
            return true;
        }

        return mb_stripos($haystack, $needle, 0, 'UTF-8') !== false;
    }
}

if (!function_exists('build_search_haystack')) {
    /**
     * รวมทุกฟิลด์ที่ต้องการค้นหาเข้าด้วยกันเป็นข้อความเดียว
     * (ชื่อ, รหัส, ยี่ห้อ, หมวดหมู่, คำพ้อง, หมายเหตุ)
     */
    function build_search_haystack(array $item): string
    {
        $keywords = $item['keywords'] ?? [];
        if (!is_array($keywords)) {
            $keywords = [(string) $keywords];
        }

        $parts = [
            (string) ($item['name'] ?? ''),
            (string) ($item['code'] ?? ''),
            (string) ($item['brand'] ?? ''),
            (string) ($item['category'] ?? ''),
            (string) ($item['note'] ?? ''),
            implode(' ', $keywords),
        ];

        return normalize_search_text(implode(' ', $parts));
    }
}

if (!function_exists('item_matches_keywords')) {
    /**
     * ตรวจว่ารายการ 1 รายการตรงกับคำค้นทุกคำหรือไม่ (AND)
     *
     * @param string[] $keywords
     */
    function item_matches_keywords(array $item, array $keywords): bool
    {
        if ($keywords === []) {
            return true;
        }

        $haystack = build_search_haystack($item);
        foreach ($keywords as $keyword) {
            if (!text_contains($haystack, $keyword)) {
                return false;
            }
        }

        return true;
    }
}

if (!function_exists('highlight_keywords')) {
    /**
     * ไฮไลต์คำค้นด้วย <mark> ภายในข้อความที่ escape แล้ว
     *
     * @param string[] $keywords
     */
    function highlight_keywords(string $text, array $keywords): string
    {
        $escaped = e($text);
        if ($keywords === []) {
            return $escaped;
        }

        // ตัดอักขระที่อาจทำให้ pattern เพี้ยน แล้วเก็บความยาวไว้เรียงคำยาวก่อน
        $safeKeywords = [];
        foreach ($keywords as $keyword) {
            $cleaned = preg_replace('/[<>"\'&]/u', '', $keyword);
            $cleaned = trim((string) $cleaned);
            if ($cleaned !== '') {
                $safeKeywords[$cleaned] = mb_strlen($cleaned, 'UTF-8');
            }
        }

        if ($safeKeywords === []) {
            return $escaped;
        }

        arsort($safeKeywords);
        $pattern = '/(' . implode('|', array_map(static function (string $key): string {
            return preg_quote($key, '/');
        }, array_keys($safeKeywords))) . ')/iu';

        $highlighted = preg_replace($pattern, '<mark class="search-hit">$1</mark>', $escaped);

        return $highlighted ?? $escaped;
    }
}

if (!function_exists('build_query_url')) {
    /**
     * สร้าง URL ของหน้านี้โดยคงพารามิเตอร์เดิมไว้ (เช่น status) และแทนที่ค่าที่ต้องการ
     */
    function build_query_url(string $baseUrl, array $params): string
    {
        $clean = [];
        foreach ($params as $key => $value) {
            if ($value === null || $value === '') {
                continue;
            }
            $clean[$key] = $value;
        }

        return $clean === [] ? $baseUrl : $baseUrl . '?' . http_build_query($clean);
    }
}
