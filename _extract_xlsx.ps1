Add-Type -AssemblyName System.IO.Compression.FileSystem
$path = "c:\Users\usuario\Desktop\APP Novedades\Equipos y bombas de PTC-CD.xlsx"
$zip = [System.IO.Compression.ZipFile]::OpenRead($path)

# First get shared strings
$ssEntry = $zip.Entries | Where-Object { $_.FullName -eq "xl/sharedStrings.xml" }
$sharedStrings = @()
if ($ssEntry) {
    $stream = $ssEntry.Open()
    $reader = New-Object System.IO.StreamReader($stream)
    $ssXml = $reader.ReadToEnd()
    $reader.Close()
    $stream.Close()
    # Extract all <t> values
    $matches = [regex]::Matches($ssXml, '<t[^>]*>([^<]*)</t>')
    foreach ($m in $matches) {
        $sharedStrings += $m.Groups[1].Value
    }
}

# Get workbook to find sheet names
$wbEntry = $zip.Entries | Where-Object { $_.FullName -eq "xl/workbook.xml" }
if ($wbEntry) {
    $stream = $wbEntry.Open()
    $reader = New-Object System.IO.StreamReader($stream)
    $wbContent = $reader.ReadToEnd()
    $reader.Close()
    $stream.Close()
    Write-Output "=== WORKBOOK SHEETS ==="
    $sheetMatches = [regex]::Matches($wbContent, 'name="([^"]+)"')
    foreach ($sm in $sheetMatches) {
        Write-Output "  Sheet: $($sm.Groups[1].Value)"
    }
}

# List all sheet files
$sheets = $zip.Entries | Where-Object { $_.FullName -like "xl/worksheets/sheet*.xml" } | Sort-Object Name
foreach ($sheet in $sheets) {
    Write-Output ""
    Write-Output "=== $($sheet.FullName) ==="
    $stream = $sheet.Open()
    $reader = New-Object System.IO.StreamReader($stream)
    $content = $reader.ReadToEnd()
    $reader.Close()
    $stream.Close()
    
    # Parse rows
    $rowMatches = [regex]::Matches($content, '<row[^>]*>(.*?)</row>', 'Singleline')
    foreach ($row in $rowMatches) {
        $cellValues = @()
        $cellMatches = [regex]::Matches($row.Groups[1].Value, '<c\s+r="([^"]+)"[^>]*(?:t="([^"]*)")?[^>]*>(?:.*?<v>([^<]*)</v>)?.*?</c>', 'Singleline')
        foreach ($cell in $cellMatches) {
            $ref = $cell.Groups[1].Value
            $type = $cell.Groups[2].Value
            $val = $cell.Groups[3].Value
            if ($type -eq "s" -and $val -ne "") {
                $idx = [int]$val
                if ($idx -lt $sharedStrings.Count) {
                    $val = $sharedStrings[$idx]
                }
            }
            $cellValues += "$ref=$val"
        }
        if ($cellValues.Count -gt 0) {
            Write-Output ($cellValues -join " | ")
        }
    }
}

$zip.Dispose()
