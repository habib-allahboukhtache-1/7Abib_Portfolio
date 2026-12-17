# Generates public/og.jpg (1200x630) from the hero photograph.
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

$w = 1200; $h = 630
$canvas = New-Object System.Drawing.Bitmap($w, $h)
$g = [System.Drawing.Graphics]::FromImage($canvas)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic

$ivory = [System.Drawing.ColorTranslator]::FromHtml("#F5F2EB")
$ink = [System.Drawing.ColorTranslator]::FromHtml("#252522")
$bronze = [System.Drawing.ColorTranslator]::FromHtml("#A18A68")
$muted = [System.Drawing.ColorTranslator]::FromHtml("#858276")

$g.Clear($ivory)

# Photograph on the right, cropped to fill
$photo = [System.Drawing.Image]::FromFile((Resolve-Path "public/images/hero-architecture.jpg"))
$targetW = 520
$scale = [Math]::Max($targetW / $photo.Width, $h / $photo.Height)
$srcW = [int]($targetW / $scale)
$srcH = [int]($h / $scale)
$srcX = [int](($photo.Width - $srcW) * 0.62)
$srcY = [int](($photo.Height - $srcH) * 0.5)
$dest = New-Object System.Drawing.Rectangle(($w - $targetW), 0, $targetW, $h)
$src = New-Object System.Drawing.Rectangle($srcX, $srcY, $srcW, $srcH)
$g.DrawImage($photo, $dest, $src, [System.Drawing.GraphicsUnit]::Pixel)
$photo.Dispose()

# Warm tone
$warm = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(24, 161, 138, 104))
$g.FillRectangle($warm, $dest)
$warm.Dispose()

# Fade the photograph into the page
$fadeW = 220
$fadeRect = New-Object System.Drawing.Rectangle(($w - $targetW), 0, $fadeW, $h)
$fade = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
  $fadeRect,
  [System.Drawing.Color]::FromArgb(255, 245, 242, 235),
  [System.Drawing.Color]::FromArgb(0, 245, 242, 235),
  [System.Drawing.Drawing2D.LinearGradientMode]::Horizontal
)
$g.FillRectangle($fade, $fadeRect)
$fade.Dispose()

# Type
$serif = New-Object System.Drawing.Font("Georgia", 46, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$g.DrawString("HABIB", $serif, (New-Object System.Drawing.SolidBrush($ink)), 66, 62)
$habibWidth = $g.MeasureString("HABIB", $serif).Width
$g.FillRectangle((New-Object System.Drawing.SolidBrush($bronze)), 66 + $habibWidth - 4, 96, 7, 7)

$rule = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(110, 161, 138, 104))
$g.FillRectangle($rule, 240, 72, 34, 1)

$mono = New-Object System.Drawing.Font("Consolas", 15, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$g.DrawString("ENSIA / AI ENGINEERING / ALGERIA", $mono, (New-Object System.Drawing.SolidBrush($muted)), 240, 64)

$display = New-Object System.Drawing.Font("Georgia", 82, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$displayItalic = New-Object System.Drawing.Font("Georgia", 82, [System.Drawing.FontStyle]::Italic, [System.Drawing.GraphicsUnit]::Pixel)
$g.DrawString("I build things", $display, (New-Object System.Drawing.SolidBrush($ink)), 60, 178)
$g.DrawString("worth using.", $displayItalic, (New-Object System.Drawing.SolidBrush($ink)), 60, 274)

$body = New-Object System.Drawing.Font("Segoe UI", 20, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$g.DrawString("Software engineering, artificial intelligence,", $body, (New-Object System.Drawing.SolidBrush($muted)), 64, 426)
$g.DrawString("and thoughtfully crafted digital products.", $body, (New-Object System.Drawing.SolidBrush($muted)), 64, 454)

$g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(60, 37, 37, 34))), 64, 540, 560, 1)
$small = New-Object System.Drawing.Font("Consolas", 13, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$g.DrawString("PORTFOLIO  /  HABIB ALLAH BOUKHTACHE", $small, (New-Object System.Drawing.SolidBrush($muted)), 64, 558)

$g.Dispose()
$canvas.Save((Join-Path (Get-Location) "public/og.jpg"), [System.Drawing.Imaging.ImageFormat]::Jpeg)
$canvas.Dispose()
Write-Output "og.jpg written"
