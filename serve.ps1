# serve.ps1 — tiny static file server for local testing (no install needed)
# Usage:  powershell -ExecutionPolicy Bypass -File .\serve.ps1
#         then open http://localhost:8787

param(
  [int]$Port = 8787
)

$root = $PSScriptRoot
if (-not $root) { $root = (Get-Location).Path }

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")

try {
  $listener.Start()
} catch {
  Write-Host "Cannot start server on port $Port : $($_.Exception.Message)" -ForegroundColor Red
  exit 1
}

Write-Host "Serving $root"
Write-Host "Open http://localhost:$Port  (Ctrl+C to stop)"

$mimeMap = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".svg"  = "image/svg+xml"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".ico"  = "image/x-icon"
}

while ($listener.IsListening) {
  $context = $listener.GetContext()
  $request = $context.Request
  $response = $context.Response

  try {
    $path = [System.Uri]::UnescapeDataString($request.Url.LocalPath).TrimStart('/')
    if ([string]::IsNullOrWhiteSpace($path)) { $path = "index.html" }

    $full = Join-Path $root $path
    if ((Test-Path $full -PathType Leaf) -and ($full.StartsWith($root))) {
      $bytes = [System.IO.File]::ReadAllBytes($full)
      $ext = [System.IO.Path]::GetExtension($full).ToLowerInvariant()
      $type = $mimeMap[$ext]
      if (-not $type) { $type = "application/octet-stream" }

      $response.ContentType = $type
      $response.Headers.Add("Cache-Control", "no-store")
      $response.ContentLength64 = $bytes.Length
      $response.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $response.StatusCode = 404
      $body = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
      $response.ContentType = "text/plain; charset=utf-8"
      $response.OutputStream.Write($body, 0, $body.Length)
    }
  } catch {
    $response.StatusCode = 500
  } finally {
    $response.Close()
  }
}
