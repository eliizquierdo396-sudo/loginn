document. getElementById( 'formularioLogin'). addEventListener('submit', function (event) {
event.preventDefault(); // Evita que el formulario se envie automáticamente
// Obtener valores
const usuario = document.getElementById( 'usuario' ).value;
const contrasena = document.getElementById(' contrasena' ).value;
// Validación básica
if （usuario ==="admin' && contrasena ==='12345'） ｛
alert('Inicio de sesin exitoso. ¡Bienvenido!');
// Aqui podrias redirigir a otra página:
window. location.href = "login.html";
} else f
alert( 'Usuario o contraseña incorrectos. Intenta nuevamente. ');
｝
}) ;