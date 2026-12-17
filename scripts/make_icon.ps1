param(
    [string]$TopText = "አል-ወጂዝ",
    [string]$BottomText = "በአቡ ሙጃሂድ ፉአድ",
    [string]$FontName = "Ebrima"
)

Add-Type -AssemblyName System.Drawing

$iconPath = (Resolve-Path 'assets\images\icon.png').Path
$fgPath = (Resolve-Path 'assets\images\android-icon-foreground.png').Path
$splashPath = (Resolve-Path 'assets\images\splash-icon.png').Path

function Draw-IslamicStar([System.Drawing.Graphics]$g, [System.Drawing.Brush]$brush, [float]$cx, [float]$cy, [float]$r) {
    $state = $g.Save()
    $g.TranslateTransform($cx, $cy)
    $g.FillRectangle($brush, -$r, -$r, 2 * $r, 2 * $r)
    $g.RotateTransform(45)
    $g.FillRectangle($brush, -$r, -$r, 2 * $r, 2 * $r)
    $g.Restore($state)
}

function Draw-VectorKitabEmblem([System.Drawing.Graphics]$g, [float]$cx, [float]$cy, [float]$size, [System.Drawing.Color]$goldBright, [System.Drawing.Color]$goldDeep) {
    $ptTop = New-Object System.Drawing.PointF($cx, ($cy - $size * 0.5))
    $ptBot = New-Object System.Drawing.PointF($cx, ($cy + $size * 0.5))
    $goldBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush($ptTop, $ptBot, $goldBright, $goldDeep)
    $goldPen = New-Object System.Drawing.Pen($goldBright, [float]([Math]::Max(3, $size * 0.025)))
    $goldPen.LineJoin = [System.Drawing.Drawing2D.LineJoin]::Round

    # Crescent at top of dome
    $cSize = [float]($size * 0.16)
    $cY = [float]($cy - $size * 0.42)
    $g.FillEllipse($goldBrush, [float]($cx - $cSize * 0.5), $cY, $cSize, $cSize)
    $cutBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 16, 72, 42))
    $g.FillEllipse($cutBrush, [float]($cx - $cSize * 0.25), [float]($cY - $cSize * 0.12), [float]($cSize * 0.9), [float]($cSize * 0.9))
    $cutBrush.Dispose()

    # Mosque arch / dome silhouette behind book
    $archW = [float]($size * 0.54)
    $archH = [float]($size * 0.42)
    $archPath = New-Object System.Drawing.Drawing2D.GraphicsPath
    $archPath.AddArc([float]($cx - $archW * 0.5), [float]($cy - $size * 0.26), $archW, $archH, 180, 180)
    $g.DrawPath($goldPen, $archPath)
    $archPath.Dispose()

    # Open Kitab (Left & Right pages)
    $pageBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 253, 246, 224))
    $coverBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 142, 92, 34))
    $linePen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(140, 120, 90, 40), [float]([Math]::Max(2, $size * 0.012)))

    $bw = [float]($size * 0.40)
    $bh = [float]($size * 0.34)
    $by = [float]($cy - $size * 0.02)

    [System.Drawing.PointF[]]$coverPts = @(
        (New-Object System.Drawing.PointF([float]($cx - $bw - $size * 0.04), [float]($by + $size * 0.04))),
        (New-Object System.Drawing.PointF($cx, [float]($by + $size * 0.09))),
        (New-Object System.Drawing.PointF([float]($cx + $bw + $size * 0.04), [float]($by + $size * 0.04))),
        (New-Object System.Drawing.PointF([float]($cx + $bw + $size * 0.04), [float]($by + $bh + $size * 0.04))),
        (New-Object System.Drawing.PointF($cx, [float]($by + $bh + $size * 0.09))),
        (New-Object System.Drawing.PointF([float]($cx - $bw - $size * 0.04), [float]($by + $bh + $size * 0.04)))
    )
    $g.FillPolygon($coverBrush, $coverPts)
    $g.DrawPolygon($goldPen, $coverPts)

    [System.Drawing.PointF[]]$leftPts = @(
        (New-Object System.Drawing.PointF([float]($cx - $bw), $by)),
        (New-Object System.Drawing.PointF([float]($cx - $size * 0.01), [float]($by + $size * 0.05))),
        (New-Object System.Drawing.PointF([float]($cx - $size * 0.01), [float]($by + $bh + $size * 0.05))),
        (New-Object System.Drawing.PointF([float]($cx - $bw), [float]($by + $bh)))
    )
    $g.FillPolygon($pageBrush, $leftPts)

    [System.Drawing.PointF[]]$rightPts = @(
        (New-Object System.Drawing.PointF([float]($cx + $size * 0.01), [float]($by + $size * 0.05))),
        (New-Object System.Drawing.PointF([float]($cx + $bw), $by)),
        (New-Object System.Drawing.PointF([float]($cx + $bw), [float]($by + $bh))),
        (New-Object System.Drawing.PointF([float]($cx + $size * 0.01), [float]($by + $bh + $size * 0.05)))
    )
    $g.FillPolygon($pageBrush, $rightPts)

    for ($i = 1; $i -le 4; $i++) {
        $ly = [float]($by + ($bh * ($i / 5.0)))
        $g.DrawLine($linePen, [float]($cx - $bw * 0.85), $ly, [float]($cx - $size * 0.05), [float]($ly + $size * 0.035))
        $g.DrawLine($linePen, [float]($cx + $size * 0.05), [float]($ly + $size * 0.035), [float]($cx + $bw * 0.85), $ly)
    }

    $standPen = New-Object System.Drawing.Pen($goldDeep, [float]([Math]::Max(5, $size * 0.045)))
    $standPen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
    $standPen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
    $g.DrawLine($standPen, [float]($cx - $bw * 0.55), [float]($by + $bh + $size * 0.04), [float]($cx + $bw * 0.45), [float]($by + $bh + $size * 0.22))
    $g.DrawLine($standPen, [float]($cx + $bw * 0.55), [float]($by + $bh + $size * 0.04), [float]($cx - $bw * 0.45), [float]($by + $bh + $size * 0.22))

    $standPen.Dispose()
    $linePen.Dispose()
    $coverBrush.Dispose()
    $pageBrush.Dispose()
    $goldPen.Dispose()
    $goldBrush.Dispose()
}

function Build-AmharicIcon([string]$outPath, [double]$scaleFactor, [bool]$transparentBg) {
    $size = 1024
    $canvas = New-Object System.Drawing.Bitmap($size, $size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($canvas)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    if ($transparentBg) {
        $g.Clear([System.Drawing.Color]::Transparent)
    } else {
        $g.Clear([System.Drawing.Color]::FromArgb(255, 10, 50, 30))
    }

    $emblemDia = [int][Math]::Round($size * $scaleFactor)
    $emblemX = [int](($size - $emblemDia) / 2)
    $emblemY = [int](($size - $emblemDia) / 2)

    $glowPath = New-Object System.Drawing.Drawing2D.GraphicsPath
    $glowPath.AddEllipse($emblemX, $emblemY, $emblemDia, $emblemDia)
    $pgb = New-Object System.Drawing.Drawing2D.PathGradientBrush($glowPath)
    $pgb.CenterColor = [System.Drawing.Color]::FromArgb(255, 22, 96, 56)
    $pgb.SurroundColors = @([System.Drawing.Color]::FromArgb(255, 10, 50, 30))
    $g.FillEllipse($pgb, $emblemX, $emblemY, $emblemDia, $emblemDia)
    $pgb.Dispose()
    $glowPath.Dispose()

    $goldBright = [System.Drawing.Color]::FromArgb(255, 255, 224, 112)
    $goldDeep = [System.Drawing.Color]::FromArgb(255, 204, 148, 36)

    $outerPen = New-Object System.Drawing.Pen($goldBright, [float]([Math]::Max(6, $emblemDia * 0.018)))
    $g.DrawEllipse($outerPen, $emblemX, $emblemY, $emblemDia, $emblemDia)
    $outerPen.Dispose()

    $inset = [int][Math]::Round($emblemDia * 0.034)
    $innerPen = New-Object System.Drawing.Pen($goldDeep, [float]([Math]::Max(3, $emblemDia * 0.007)))
    $g.DrawEllipse($innerPen, $emblemX + $inset, $emblemY + $inset, $emblemDia - 2 * $inset, $emblemDia - 2 * $inset)
    $innerPen.Dispose()

    $starBrush = New-Object System.Drawing.SolidBrush($goldBright)
    $starR = [float]($emblemDia * 0.022)
    Draw-IslamicStar $g $starBrush ([float]($emblemX + $emblemDia * 0.13)) ([float]($size / 2)) $starR
    Draw-IslamicStar $g $starBrush ([float]($emblemX + $emblemDia * 0.87)) ([float]($size / 2)) $starR
    $starBrush.Dispose()

    # Clean vector Kitab & dome centerpiece
    Draw-VectorKitabEmblem $g ([float]($size / 2)) ([float]($size / 2)) ([float]($emblemDia * 0.36)) $goldBright $goldDeep

    $outlinePen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(250, 4, 22, 12), [float]([Math]::Max(7, $emblemDia * 0.022)))
    $outlinePen.LineJoin = [System.Drawing.Drawing2D.LineJoin]::Round

    $p1 = New-Object System.Drawing.Point(0, $emblemY)
    $p2 = New-Object System.Drawing.Point(0, ($emblemY + $emblemDia))
    $goldBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush($p1, $p2, $goldBright, $goldDeep)

    $sf = New-Object System.Drawing.StringFormat
    $sf.Alignment = [System.Drawing.StringAlignment]::Center
    $sf.LineAlignment = [System.Drawing.StringAlignment]::Center

    $topSize = if ($TopText.Length -gt 10) { [float]($emblemDia * 0.088) } else { [float]($emblemDia * 0.118) }
    $topFamily = New-Object System.Drawing.FontFamily($FontName)
    $topRect = New-Object System.Drawing.RectangleF(($emblemX + $emblemDia * 0.10), ($emblemY + $emblemDia * 0.10), ($emblemDia * 0.80), ($emblemDia * 0.22))
    $gpTop = New-Object System.Drawing.Drawing2D.GraphicsPath
    $gpTop.AddString($TopText, $topFamily, [int][System.Drawing.FontStyle]::Bold, $topSize, $topRect, $sf)
    $g.DrawPath($outlinePen, $gpTop)
    $g.FillPath($goldBrush, $gpTop)
    $gpTop.Dispose()

    $botSize = if ($BottomText.Length -gt 18) { [float]($emblemDia * 0.056) } else { [float]($emblemDia * 0.068) }
    $botRect = New-Object System.Drawing.RectangleF(($emblemX + $emblemDia * 0.12), ($emblemY + $emblemDia * 0.69), ($emblemDia * 0.76), ($emblemDia * 0.21))
    $gpBot = New-Object System.Drawing.Drawing2D.GraphicsPath
    $gpBot.AddString($BottomText, $topFamily, [int][System.Drawing.FontStyle]::Bold, $botSize, $botRect, $sf)
    $g.DrawPath($outlinePen, $gpBot)
    $g.FillPath($goldBrush, $gpBot)
    $gpBot.Dispose()

    $topFamily.Dispose()
    $sf.Dispose()
    $goldBrush.Dispose()
    $outlinePen.Dispose()
    $g.Dispose()
    $canvas.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $canvas.Dispose()
}

Build-AmharicIcon $fgPath 0.62 $false
Build-AmharicIcon $iconPath 0.90 $false
Build-AmharicIcon $splashPath 0.92 $true

Write-Output "Generated clean vector Amharic icons & splash for: $TopText / $BottomText"
