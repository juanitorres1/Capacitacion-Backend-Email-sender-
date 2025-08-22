# 0. Registrar un usuario (si no existe)
try {
    $registerResponse = Invoke-RestMethod -Uri "http://localhost:3000/auth/register" `
      -Method Post `
      -ContentType "application/json" `
      -Body '{
        "name": "Towers",
        "email": "juanignaciot640@gmail.com",
        "password": "123456"
      }'
    Write-Host "Usuario registrado:"
    $registerResponse
} catch {
    Write-Host "Usuario ya existe, continuando..."
}

# 1. Login para obtener el token
$loginResponse = Invoke-RestMethod -Uri "http://localhost:3000/auth/login" `
  -Method Post `
  -ContentType "application/json" `
  -Body '{"email":"juanignaciot640@gmail.com","password":"123456"}'

$token = $loginResponse.access_token
Write-Host "Token obtenido:" $token

# 2. Preparar headers
$headers = @{ Authorization = "Bearer $token" }

# 3. Llamar al endpoint de envío de emails (corregido: "body" -> "text")
$emailResponse = Invoke-RestMethod -Uri "http://localhost:3000/emails/send" `
  -Method Post `
  -Headers $headers `
  -ContentType "application/json" `
  -Body '{
    "to": "jt2355070@gmail.com",
    "subject": "Prueba desde el script",
    "text": "Hola! Este es un correo enviado con token automático."
  }'

Write-Host "Respuesta del servidor:"
$emailResponse