# StudyHub — Quét tự động thư mục books/ để cập nhật books/catalog.js
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$booksDir = Join-Path $root "books"
$catalogPath = Join-Path $booksDir "catalog.js"

$validExts = @(".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp")
$catalog = @()

$folders = Get-ChildItem -Path $booksDir -Directory | Sort-Object Name

foreach ($folder in $folders) {
    $images = Get-ChildItem -Path $folder.FullName -File |
        Where-Object { $validExts -contains $_.Extension.ToLower() } |
        Sort-Object { [regex]::Replace($_.Name, '\d+', { param($m) $m.Value.PadLeft(10, '0') }) }

    if ($images.Count -eq 0) { continue }

    $relFolder = "books/" + [System.Uri]::EscapeDataString($folder.Name)
    $pagePaths = @()
    foreach ($img in $images) {
        $pagePaths += ($relFolder + "/" + [System.Uri]::EscapeDataString($img.Name))
    }

    $metaPath = Join-Path $folder.FullName "meta.json"
    $meta = $null
    if (Test-Path -LiteralPath $metaPath) {
        try {
            $meta = Get-Content -LiteralPath $metaPath -Raw -Encoding UTF8 | ConvertFrom-Json
        } catch {}
    }

    $bookObj = [ordered]@{
        id          = $folder.Name
        title       = if ($meta -and $meta.title) { $meta.title } else { $folder.Name }
        author      = if ($meta -and $meta.author) { $meta.author } else { "Nguồn tự cấp" }
        publisher   = if ($meta -and $meta.publisher) { $meta.publisher } else { "Thư viện cá nhân" }
        subject     = if ($meta -and $meta.subject) { $meta.subject } else { "Tài liệu học tập" }
        description = if ($meta -and $meta.description) { $meta.description } else { "" }
        sourceType  = "builtin"
        cover       = $pagePaths[0]
        pages       = $pagePaths
        toc         = if ($meta -and $meta.toc) { @($meta.toc) } else { @(@{ title = "Trang đầu"; page = 1; level = 1 }) }
    }

    $catalog += $bookObj
    Write-Host ("  + " + $bookObj.title + " (" + $pagePaths.Count + " trang)") -ForegroundColor Green
}

$json = ConvertTo-Json -InputObject @($catalog) -Depth 6
$jsContent = @"
/**
 * StudyHub — Built-in Books Catalog
 * Tự động tạo bởi cap-nhat-sach.bat
 */
(function () {
  window.BOOK_CATALOG = $json;
})();
"@

[System.IO.File]::WriteAllText($catalogPath, $jsContent, (New-Object System.Text.UTF8Encoding $false))
Write-Host ""
Write-Host ("Da cap nhat thanh cong " + $catalog.Count + " cuon sach vao books/catalog.js!") -ForegroundColor Cyan
