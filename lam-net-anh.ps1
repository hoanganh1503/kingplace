# StudyHub — Làm nét ảnh sách Ebook (2x Upscale + Unsharp Mask + Ink Clarity)
param(
    [Parameter(Mandatory = $true)]
    [string]$FolderPath,
    [string]$SingleFile = "",
    [string]$TestOutFile = ""
)

$csharpCode = @"
using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public static class PageSharpener
{
    private static byte Clamp(double v)
    {
        if (v < 0) return 0;
        if (v > 255) return 255;
        return (byte)(v + 0.5);
    }

    public static void ProcessPage(string inputPath, string outputPath, bool isCover)
    {
        Bitmap src = null;
        Bitmap up = null;
        try
        {
            using (var tmp = new Bitmap(inputPath))
            {
                src = new Bitmap(tmp.Width, tmp.Height, PixelFormat.Format24bppRgb);
                using (var g0 = Graphics.FromImage(src))
                {
                    g0.DrawImage(tmp, 0, 0, tmp.Width, tmp.Height);
                }
            }

            // Skip re-upscaling if already high-res (> 1200px wide)
            double scale = (src.Width < 1100) ? (isCover ? 1.5 : 2.0) : 1.0;
            int w = (int)Math.Round(src.Width * scale);
            int h = (int)Math.Round(src.Height * scale);

            up = new Bitmap(w, h, PixelFormat.Format24bppRgb);
            using (var g = Graphics.FromImage(up))
            {
                g.CompositingMode = CompositingMode.SourceCopy;
                g.CompositingQuality = CompositingQuality.HighQuality;
                g.InterpolationMode = InterpolationMode.HighQualityBicubic;
                g.SmoothingMode = SmoothingMode.HighQuality;
                g.PixelOffsetMode = PixelOffsetMode.HighQuality;
                using (var attr = new ImageAttributes())
                {
                    attr.SetWrapMode(WrapMode.TileFlipXY);
                    g.DrawImage(src, new Rectangle(0, 0, w, h), 0, 0, src.Width, src.Height, GraphicsUnit.Pixel, attr);
                }
            }

            // Lock bits for fast Unsharp Mask + subtle ink clarity
            Rectangle rect = new Rectangle(0, 0, w, h);
            BitmapData data = up.LockBits(rect, ImageLockMode.ReadWrite, PixelFormat.Format24bppRgb);
            int stride = data.Stride;
            int totalBytes = stride * h;
            byte[] pixels = new byte[totalBytes];
            Marshal.Copy(data.Scan0, pixels, 0, totalBytes);

            // Separable 5-tap Gaussian blur [1, 4, 6, 4, 1] / 16
            byte[] horiz = new byte[totalBytes];
            byte[] blurred = new byte[totalBytes];

            for (int y = 0; y < h; y++)
            {
                int row = y * stride;
                for (int x = 0; x < w; x++)
                {
                    int xm2 = (x >= 2 ? x - 2 : 0) * 3;
                    int xm1 = (x >= 1 ? x - 1 : 0) * 3;
                    int x0  = x * 3;
                    int xp1 = (x + 1 < w ? x + 1 : w - 1) * 3;
                    int xp2 = (x + 2 < w ? x + 2 : w - 1) * 3;

                    for (int c = 0; c < 3; c++)
                    {
                        int sum = pixels[row + xm2 + c]
                                + (pixels[row + xm1 + c] << 2)
                                + pixels[row + x0 + c] * 6
                                + (pixels[row + xp1 + c] << 2)
                                + pixels[row + xp2 + c];
                        horiz[row + x0 + c] = (byte)((sum + 8) >> 4);
                    }
                }
            }

            for (int y = 0; y < h; y++)
            {
                int ym2 = (y >= 2 ? y - 2 : 0) * stride;
                int ym1 = (y >= 1 ? y - 1 : 0) * stride;
                int y0  = y * stride;
                int yp1 = (y + 1 < h ? y + 1 : h - 1) * stride;
                int yp2 = (y + 2 < h ? y + 2 : h - 1) * stride;

                for (int x = 0; x < w; x++)
                {
                    int x3 = x * 3;
                    for (int c = 0; c < 3; c++)
                    {
                        int sum = horiz[ym2 + x3 + c]
                                + (horiz[ym1 + x3 + c] << 2)
                                + horiz[y0  + x3 + c] * 6
                                + (horiz[yp1 + x3 + c] << 2)
                                + horiz[yp2 + x3 + c];
                        blurred[y0 + x3 + c] = (byte)((sum + 8) >> 4);
                    }
                }
            }

            double amount = isCover ? 0.45 : 0.90;
            int threshold = isCover ? 6 : 4;

            // Precompute subtle ink clarity LUT for text pages
            byte[] lut = new byte[256];
            for (int i = 0; i < 256; i++)
            {
                if (isCover)
                {
                    lut[i] = (byte)i;
                }
                else
                {
                    // Levels: black=18, white=246, slight darkening gamma=0.92 for sharper dark ink
                    double norm = (i - 18.0) / (246.0 - 18.0);
                    if (norm < 0.0) norm = 0.0;
                    if (norm > 1.0) norm = 1.0;
                    double curved = Math.Pow(norm, 0.92);
                    lut[i] = Clamp(curved * 255.0);
                }
            }

            for (int y = 0; y < h; y++)
            {
                int row = y * stride;
                for (int x = 0; x < w; x++)
                {
                    int idx = row + x * 3;
                    for (int c = 0; c < 3; c++)
                    {
                        int orig = pixels[idx + c];
                        int diff = orig - blurred[idx + c];
                        double sharp = (Math.Abs(diff) >= threshold) ? (orig + diff * amount) : orig;
                        byte s = Clamp(sharp);
                        pixels[idx + c] = lut[s];
                    }
                }
            }

            Marshal.Copy(pixels, 0, data.Scan0, totalBytes);
            up.UnlockBits(data);
            up.Save(outputPath, ImageFormat.Png);
        }
        finally
        {
            if (src != null) src.Dispose();
            if (up != null) up.Dispose();
        }
    }
}
"@

Add-Type -TypeDefinition $csharpCode -ReferencedAssemblies System.Drawing

if ($SingleFile -and $TestOutFile) {
    [PageSharpener]::ProcessPage($SingleFile, $TestOutFile, $false)
    Write-Output "Processed single test file -> $TestOutFile"
    exit 0
}

$files = Get-ChildItem -Path $FolderPath -Filter '*.png' -File | Sort-Object Name
$total = $files.Count
$count = 0
foreach ($f in $files) {
    $count++
    $isCover = ($f.Name -eq 'page-001.png')
    $tmpOut = $f.FullName + '.tmp.png'
    [PageSharpener]::ProcessPage($f.FullName, $tmpOut, $isCover)
    Move-Item -LiteralPath $tmpOut -Destination $f.FullName -Force
    if (($count % 20) -eq 0 -or $count -eq $total) {
        Write-Output "Sharpened $count / $total pages..."
    }
}
Write-Output "Done sharpening $total pages in $FolderPath"
