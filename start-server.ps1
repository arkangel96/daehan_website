$ErrorActionPreference = "Stop"
Set-Location -LiteralPath $PSScriptRoot

$port = 8080
$prefix = "http://127.0.0.1:$port/"
$root = (Get-Location).Path
$url = "${prefix}index.html"

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)

try {
  $listener.Start()
} catch {
  Write-Host "Could not start server on port $port."
  Write-Host $_.Exception.Message
  Write-Host ""
  Write-Host "Another program may already be using that port."
  Write-Host "Try closing other servers, then run this again."
  Pause
  exit 1
}

Write-Host "Serving: $root"
Write-Host "Open:   $url"
Write-Host "Press Ctrl+C to stop."
Write-Host ""

Start-Process $url

$mime = @{
  ".html" = "text/html; charset=utf-8"
  ".htm"  = "text/html; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".svg"  = "image/svg+xml"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".gif"  = "image/gif"
  ".ico"  = "image/x-icon"
  ".txt"  = "text/plain; charset=utf-8"
  ".xml"  = "application/xml; charset=utf-8"
  ".map"  = "application/json"
  ".woff" = "font/woff"
  ".woff2"= "font/woff2"
}

while ($listener.IsListening) {
  $context = $listener.GetContext()
  $request = $context.Request
  $response = $context.Response

  try {
    $rel = [Uri]::UnescapeDataString($request.Url.AbsolutePath.TrimStart("/"))
    if ([string]::IsNullOrWhiteSpace($rel)) { $rel = "index.html" }
    $rel = $rel -replace "/", [IO.Path]::DirectorySeparatorChar
    $path = [IO.Path]::GetFullPath((Join-Path $root $rel))

    if (-not $path.StartsWith($root, [StringComparison]::OrdinalIgnoreCase)) {
      $response.StatusCode = 403
      $bytes = [Text.Encoding]::UTF8.GetBytes("Forbidden")
    } elseif (-not (Test-Path -LiteralPath $path -PathType Leaf)) {
      $response.StatusCode = 404
      $bytes = [Text.Encoding]::UTF8.GetBytes("Not found: $rel")
      Write-Host "404 $rel"
    } else {
      $ext = [IO.Path]::GetExtension($path).ToLowerInvariant()
      $response.StatusCode = 200
      $response.ContentType = $(if ($mime.ContainsKey($ext)) { $mime[$ext] } else { "application/octet-stream" })
      $bytes = [IO.File]::ReadAllBytes($path)
      Write-Host "200 $rel"
    }

    $response.ContentLength64 = $bytes.Length
    $response.OutputStream.Write($bytes, 0, $bytes.Length)
  } catch {
    try {
      $response.StatusCode = 500
      $err = [Text.Encoding]::UTF8.GetBytes($_.Exception.Message)
      $response.ContentLength64 = $err.Length
      $response.OutputStream.Write($err, 0, $err.Length)
    } catch {}
    Write-Host "ERR $($_.Exception.Message)"
  } finally {
    try { $response.OutputStream.Close() } catch {}
  }
}
