$filePath = "C:\Users\stellaren\sound-asset-hub\index.html"
$bytes = [System.IO.File]::ReadAllBytes($filePath)
$content = [Convert]::ToBase64String($bytes)
$body = @{
    message = "Update form to FormSubmit for QQ email"
    content = $content
    sha = "1e7bb110d1c4e6076bd54da778c12ec387f102da"
} | ConvertTo-Json -Depth 3
$body | Out-File -FilePath "C:\Users\stellaren\sound-asset-hub\upload_payload.json" -Encoding UTF8 -NoNewline
$size = (Get-Item "C:\Users\stellaren\sound-asset-hub\upload_payload.json").Length
Write-Output "Payload ready, size: $size bytes"
