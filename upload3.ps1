$filePath = "C:\Users\stellaren\sound-asset-hub\index.html"
$bytes = [System.IO.File]::ReadAllBytes($filePath)
$content = [Convert]::ToBase64String($bytes)
$body = @{
    message = "Fix form: use mailto for reliable email delivery"
    content = $content
    sha = "59368b8a3821ea0b0875095e0d8966ef99ee8c2f"
} | ConvertTo-Json -Depth 3
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText("C:\Users\stellaren\sound-asset-hub\upload_payload.json", $body, $utf8NoBom)
Write-Output "Done"
