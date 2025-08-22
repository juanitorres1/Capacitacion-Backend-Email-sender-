# Script simple para probar emails con admin
Write-Host "=== TEST EMAILS CON ADMIN ===" -ForegroundColor Green

# 1. Login como admin
Write-Host "Login admin..." -ForegroundColor Cyan
$loginResponse = Invoke-RestMethod -Uri "http://localhost:3000/auth/login" -Method Post -ContentType "application/json" -Body '{"email":"admin@example.com","password":"admin123"}'

$token = $loginResponse.access_token
$headers = @{ Authorization = "Bearer $token" }
Write-Host "Token obtenido: OK" -ForegroundColor Green

# 2. Enviar email simple
Write-Host "`nEnviando email..." -ForegroundColor Cyan
try {
    $emailResponse = Invoke-RestMethod -Uri "http://localhost:3000/emails/send" -Method Post -Headers $headers -ContentType "application/json" -Body '{"to":"jt2355070@gmail.com","subject":"Test Admin","text":"Email de prueba desde admin"}'
    Write-Host "Email enviado: OK" -ForegroundColor Green
    Write-Host "Respuesta:" $emailResponse
} catch {
    Write-Host "Error:" $_.Exception.Message -ForegroundColor Red
}

# 3. Ver estadísticas
Write-Host "`nVerificando stats..." -ForegroundColor Cyan
try {
    $stats = Invoke-RestMethod -Uri "http://localhost:3000/admins/stats" -Method Get -Headers $headers
    Write-Host "Stats: OK" -ForegroundColor Green
    Write-Host "Usuario con más emails:" $stats.name "(" $stats.emailsSent "emails)"
} catch {
    Write-Host "Error stats:" $_.Exception.Message -ForegroundColor Red
}

Write-Host "`n=== TEST COMPLETADO ===" -ForegroundColor Green