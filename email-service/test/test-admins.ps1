# Script para probar endpoints de administrador
Write-Host "=== PRUEBAS DE ENDPOINTS DE ADMINISTRADOR ===" -ForegroundColor Green

# 0. Registrar usuario admin (si no existe)
try {
    $registerAdminResponse = Invoke-RestMethod -Uri "http://localhost:3000/auth/register" `
      -Method Post `
      -ContentType "application/json" `
      -Body '{
        "name": "Admin User",
        "email": "admin@example.com",
        "password": "admin123"
      }'
    Write-Host "Usuario admin registrado:"
    $registerAdminResponse
} catch {
    Write-Host "Usuario admin ya existe, continuando..." -ForegroundColor Yellow
}

# 1. Registrar usuario regular para pruebas
try {
    $registerUserResponse = Invoke-RestMethod -Uri "http://localhost:3000/auth/register" `
      -Method Post `
      -ContentType "application/json" `
      -Body '{
        "name": "Regular User",
        "email": "user@example.com",
        "password": "user123"
      }'
    Write-Host "Usuario regular registrado:"
    $registerUserResponse
} catch {
    Write-Host "Usuario regular ya existe, continuando..." -ForegroundColor Yellow
}

Write-Host "`n--- LOGIN COMO ADMIN ---" -ForegroundColor Cyan

# 2. Login como admin para obtener el token
$loginResponse = Invoke-RestMethod -Uri "http://localhost:3000/auth/login" `
  -Method Post `
  -ContentType "application/json" `
  -Body '{"email":"admin@example.com","password":"admin123"}'

$adminToken = $loginResponse.access_token
Write-Host "Token de admin obtenido:" $adminToken

# 3. Preparar headers con token de admin
$adminHeaders = @{ Authorization = "Bearer $adminToken" }

Write-Host "`n--- PRUEBA 1: OBTENER LISTA DE ADMINS ---" -ForegroundColor Cyan

# 4. Obtener lista de administradores
try {
    $adminsListResponse = Invoke-RestMethod -Uri "http://localhost:3000/admins/list" `
      -Method Get `
      -Headers $adminHeaders

    Write-Host "Lista de administradores:" -ForegroundColor Green
    $adminsListResponse | ConvertTo-Json -Depth 3
} catch {
    Write-Host "Error al obtener lista de admins:" $_.Exception.Message -ForegroundColor Red
}

Write-Host "`n--- PRUEBA 2: OBTENER ESTADÍSTICAS DE USUARIOS ---" -ForegroundColor Cyan

# 5. Obtener estadísticas de usuarios
try {
    $statsResponse = Invoke-RestMethod -Uri "http://localhost:3000/admins/stats" `
      -Method Get `
      -Headers $adminHeaders

    Write-Host "Estadísticas de usuarios:" -ForegroundColor Green
    $statsResponse | ConvertTo-Json -Depth 3
} catch {
    Write-Host "Error al obtener estadísticas:" $_.Exception.Message -ForegroundColor Red
}

Write-Host "`n--- PRUEBA 3: CAMBIAR ROL DE USUARIO ---" -ForegroundColor Cyan

# 6. Intentar cambiar el rol del usuario regular a admin (necesitas el ID del usuario)
# Primero, obtenemos el ID del usuario regular (asumiendo que es ID 2, ajusta según tu DB)
$targetUserId = 2

try {
    $changeRoleResponse = Invoke-RestMethod -Uri "http://localhost:3000/admins/users/$targetUserId/role" `
      -Method Put `
      -Headers $adminHeaders `
      -ContentType "application/json" `
      -Body '{"role": "admin"}'

    Write-Host "Rol cambiado exitosamente:" -ForegroundColor Green
    $changeRoleResponse | ConvertTo-Json -Depth 3
} catch {
    Write-Host "Error al cambiar rol:" $_.Exception.Message -ForegroundColor Red
}

Write-Host "`n--- PRUEBA 4: VERIFICAR CAMBIO DE ROL ---" -ForegroundColor Cyan

# 7. Verificar que el cambio se aplicó obteniendo la nueva lista de admins
try {
    $updatedAdminsResponse = Invoke-RestMethod -Uri "http://localhost:3000/admins/list" `
      -Method Get `
      -Headers $adminHeaders

    Write-Host "Lista actualizada de administradores:" -ForegroundColor Green
    $updatedAdminsResponse | ConvertTo-Json -Depth 3
} catch {
    Write-Host "Error al obtener lista actualizada:" $_.Exception.Message -ForegroundColor Red
}

Write-Host "`n--- PRUEBA 5: ACCESO SIN PERMISOS DE ADMIN ---" -ForegroundColor Cyan

# 8. Probar acceso con usuario regular (sin permisos de admin)
try {
    $regularUserLogin = Invoke-RestMethod -Uri "http://localhost:3000/auth/login" `
      -Method Post `
      -ContentType "application/json" `
      -Body '{"email":"user@example.com","password":"user123"}'

    $regularUserToken = $regularUserLogin.access_token
    $regularUserHeaders = @{ Authorization = "Bearer $regularUserToken" }

    # Intentar acceder a endpoint de admin con usuario regular
    $unauthorizedResponse = Invoke-RestMethod -Uri "http://localhost:3000/admins/list" `
      -Method Get `
      -Headers $regularUserHeaders

    Write-Host "¡ADVERTENCIA! Usuario regular pudo acceder a endpoints de admin" -ForegroundColor Red
} catch {
    Write-Host "Correcto: Usuario regular no puede acceder a endpoints de admin" -ForegroundColor Green
    Write-Host "Error esperado:" $_.Exception.Message -ForegroundColor Yellow
}

Write-Host "`n=== PRUEBAS COMPLETADAS ===" -ForegroundColor Green