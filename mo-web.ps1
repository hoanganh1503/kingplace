# Kingplace — Local Web Server + Persistent Book Sync API (không cần Node.js hay Python)
param(
    [int]$Port = 8080,
    [switch]$NoBrowser,
    [switch]$Lan
)

[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$root = [System.IO.Path]::GetFullPath((Split-Path -Parent $MyInvocation.MyCommand.Path))
$booksRoot = [System.IO.Path]::GetFullPath((Join-Path $root "books"))
$utf8NoBom = New-Object System.Text.UTF8Encoding $false
$prefix = "http://localhost:$Port/"

function Get-LanIPv4 {
    try {
        $ifaces = [System.Net.NetworkInformation.NetworkInterface]::GetAllNetworkInterfaces()
        foreach ($ni in $ifaces) {
            if ($ni.OperationalStatus -ne [System.Net.NetworkInformation.OperationalStatus]::Up) { continue }
            if ($ni.NetworkInterfaceType -eq [System.Net.NetworkInformation.NetworkInterfaceType]::Loopback) { continue }
            if ($ni.Name -match 'vEthernet|WSL|Loopback|Virtual|VMware|VirtualBox|Hyper-V') { continue }
            $ipProps = $ni.GetIPProperties()
            foreach ($ua in $ipProps.UnicastAddresses) {
                if ($ua.Address.AddressFamily -eq [System.Net.Sockets.AddressFamily]::InterNetwork) {
                    $ip = $ua.Address.ToString()
                    if ($ip -notlike '127.*' -and $ip -notlike '169.254.*') {
                        return $ip
                    }
                }
            }
        }
    } catch {}
    return $null
}

$lanIp = Get-LanIPv4
$lanListening = $false

$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".webp" = "image/webp"
    ".gif"  = "image/gif"
    ".svg"  = "image/svg+xml"
    ".ico"  = "image/x-icon"
    ".pdf"  = "application/pdf"
}

function Send-JsonResponse {
    param(
        $Response,
        [int]$StatusCode,
        $Payload
    )
    $Response.StatusCode = $StatusCode
    $Response.ContentType = "application/json; charset=utf-8"
    $Response.Headers["Cache-Control"] = "no-store"
    $json = ConvertTo-Json -InputObject $Payload -Depth 6 -Compress
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
    $Response.ContentLength64 = $bytes.Length
    $Response.OutputStream.Write($bytes, 0, $bytes.Length)
}

$listener = New-Object System.Net.HttpListener
if ($Lan) {
    try {
        $listener.Prefixes.Add("http://+:$Port/")
        $listener.Start()
        $lanListening = $true
    } catch {
        try { $listener.Close() } catch {}
        $listener = New-Object System.Net.HttpListener
        $listener.Prefixes.Add($prefix)
        $listener.Start()
        Write-Host "[Luu y] Khong the mo cong LAN (can chay file mo-web-dien-thoai.bat voi quyen Administrator lan dau)." -ForegroundColor Yellow
    }
} else {
    $listener.Prefixes.Add($prefix)
    $listener.Start()
}

Write-Host "Kingplace dang chay tai: $prefix" -ForegroundColor Green
if ($lanListening -and $lanIp) {
    Write-Host "Mo tren dien thoai (cung Wi-Fi): http://${lanIp}:$Port/" -ForegroundColor Cyan
}
Write-Host "API luu sach cuc bo: ${prefix}api/health" -ForegroundColor DarkCyan
Write-Host "Nhan Ctrl+C de dung server." -ForegroundColor Yellow

if (-not $NoBrowser) {
    Start-Process $prefix
}

try {
    while ($listener.IsListening) {
        $ctx = $listener.GetContext()
        $req = $ctx.Request
        $res = $ctx.Response

        try {
            $absPath = $req.Url.AbsolutePath
            $method = $req.HttpMethod.ToUpperInvariant()

            # ================================================================
            # Local API: Persistent Ebook Sync to books/
            # ================================================================
            if ($absPath -eq "/api/health" -and $method -eq "GET") {
                Send-JsonResponse -Response $res -StatusCode 200 -Payload @{
                    ok = $true
                    mode = "kingplace-local"
                    canSaveToDisk = $true
                }
                continue
            }

            if ($absPath -eq "/api/network-info" -and $method -eq "GET") {
                Send-JsonResponse -Response $res -StatusCode 200 -Payload @{
                    ok = $true
                    port = $Port
                    lanIp = $lanIp
                    lanUrl = if ($lanIp) { "http://${lanIp}:$Port/" } else { $null }
                    lanListening = $lanListening
                }
                continue
            }

            if ($absPath -eq "/api/book/init" -and $method -eq "POST") {
                $reader = New-Object System.IO.StreamReader($req.InputStream, [System.Text.Encoding]::UTF8)
                $rawBody = $reader.ReadToEnd()
                $reader.Dispose()

                $body = $rawBody | ConvertFrom-Json
                $bookId = [string]$body.id
                if (-not ($bookId -match '^[a-z0-9][a-z0-9\-]{1,90}$')) {
                    Send-JsonResponse -Response $res -StatusCode 400 -Payload @{ ok = $false; error = "Invalid book id slug" }
                    continue
                }

                $bookDir = [System.IO.Path]::GetFullPath((Join-Path $booksRoot $bookId))
                if (-not $bookDir.StartsWith($booksRoot, [System.StringComparison]::OrdinalIgnoreCase)) {
                    Send-JsonResponse -Response $res -StatusCode 403 -Payload @{ ok = $false; error = "Forbidden path" }
                    continue
                }

                [System.IO.Directory]::CreateDirectory($bookDir) | Out-Null

                $tocList = if ($body.toc) { @($body.toc) } else { @(@{ title = "Trang đầu"; page = 1; level = 1 }) }
                $metaObj = [ordered]@{
                    title       = if ($body.title) { [string]$body.title } else { $bookId }
                    author      = if ($body.author) { [string]$body.author } else { "Tài liệu tải lên" }
                    publisher   = if ($body.publisher) { [string]$body.publisher } else { "Kingplace File Studio" }
                    subject     = if ($body.subject) { [string]$body.subject } else { "Tài liệu học tập" }
                    description = if ($body.description) { [string]$body.description } else { "" }
                    toc         = $tocList
                }
                $metaPath = Join-Path $bookDir "meta.json"
                $metaJson = ConvertTo-Json -InputObject $metaObj -Depth 6
                [System.IO.File]::WriteAllText($metaPath, $metaJson, $utf8NoBom)

                Send-JsonResponse -Response $res -StatusCode 200 -Payload @{ ok = $true; id = $bookId }
                continue
            }

            if ($absPath -eq "/api/book/page" -and $method -eq "POST") {
                $bookId = [string]$req.QueryString["id"]
                $pageRaw = [string]$req.QueryString["page"]
                $ext = ([string]$req.QueryString["ext"]).ToLowerInvariant()
                if ([string]::IsNullOrWhiteSpace($ext)) { $ext = "png" }

                $pageNum = 0
                $validPage = [int]::TryParse($pageRaw, [ref]$pageNum)
                if (-not ($bookId -match '^[a-z0-9][a-z0-9\-]{1,90}$') -or -not $validPage -or $pageNum -lt 1 -or $pageNum -gt 2000 -or ($ext -notin @("png", "jpg", "webp"))) {
                    Send-JsonResponse -Response $res -StatusCode 400 -Payload @{ ok = $false; error = "Invalid page parameters" }
                    continue
                }

                $bookDir = [System.IO.Path]::GetFullPath((Join-Path $booksRoot $bookId))
                if (-not $bookDir.StartsWith($booksRoot, [System.StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path -LiteralPath $bookDir -PathType Container)) {
                    Send-JsonResponse -Response $res -StatusCode 404 -Payload @{ ok = $false; error = "Book folder not initialized" }
                    continue
                }

                $fileName = ("page-{0:D3}.{1}" -f $pageNum, $ext)
                $outPath = Join-Path $bookDir $fileName
                $fs = [System.IO.File]::Create($outPath)
                try {
                    $req.InputStream.CopyTo($fs)
                } finally {
                    $fs.Flush()
                    $fs.Dispose()
                }

                Send-JsonResponse -Response $res -StatusCode 200 -Payload @{ ok = $true; file = $fileName }
                continue
            }

            if ($absPath -eq "/api/book/finalize" -and $method -eq "POST") {
                $scanScript = Join-Path $root "cap-nhat-sach.ps1"
                if (Test-Path -LiteralPath $scanScript) {
                    & $scanScript | Out-Null
                }
                Send-JsonResponse -Response $res -StatusCode 200 -Payload @{ ok = $true }
                continue
            }

            # ================================================================
            # Static File Server
            # ================================================================
            $rawPath = [System.Uri]::UnescapeDataString($absPath.TrimStart('/'))
            if ([string]::IsNullOrWhiteSpace($rawPath)) { $rawPath = "index.html" }

            $fullPath = [System.IO.Path]::GetFullPath((Join-Path $root $rawPath))
            if (-not $fullPath.StartsWith($root, [System.StringComparison]::OrdinalIgnoreCase)) {
                $res.StatusCode = 403
                continue
            }

            if (Test-Path -LiteralPath $fullPath -PathType Leaf) {
                $ext = [System.IO.Path]::GetExtension($fullPath).ToLowerInvariant()
                $res.ContentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
                if ($rawPath -ieq "books/catalog.js") {
                    $res.Headers["Cache-Control"] = "no-store"
                }
                $bytes = [System.IO.File]::ReadAllBytes($fullPath)
                $res.ContentLength64 = $bytes.Length
                $res.OutputStream.Write($bytes, 0, $bytes.Length)
            } else {
                $res.StatusCode = 404
                $msg = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
                $res.ContentLength64 = $msg.Length
                $res.OutputStream.Write($msg, 0, $msg.Length)
            }
        } catch {
            try {
                Send-JsonResponse -Response $res -StatusCode 500 -Payload @{
                    ok = $false
                    error = $_.Exception.Message
                }
            } catch {}
        } finally {
            try { $res.Close() } catch {}
        }
    }
} finally {
    $listener.Stop()
}
