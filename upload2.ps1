$filePath = "C:\Users\stellaren\sound-asset-hub\index.html"
$bytes = [System.IO.File]::ReadAllBytes($filePath)
$content = [Convert]::ToBase64String($bytes)
$body = @{
    message = "Update form to FormSubmit for QQ email"
    content = $content
    sha = "1e7bb110d1c4e6076bd54da778c12ec387f102da"
} | ConvertTo-Json -Depth 3
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText("C:\Users\stellaren\sound-asset-hub\upload_payload.json", $body, $utf8NoBom)
Write-Output "Done"
