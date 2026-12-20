# Laboratorio 1: Firebase Auth

**Desarrollo Web 1 (ESIT)**  
Docente: Vladimir Mate — jvmate@innovacion.gob.sv  
Estudiante: Mauro Jose Lara Tejada — maurojoselara@gmail.com  
Periodo: 27 de julio al 02 de agosto · Fecha límite: 02 de agosto

## Checklist

- [x] Registro e inicio de sesión con Firebase Authentication.
- [x] Panel protegido y cierre de sesión.
- [x] Diseño adaptable con HTML5, CSS3 y JavaScript ES Modules.

## Estructura

```text
index.html
registro.html
dashboard.html
css/styles.css
js/app.js
README.md
```

## Flujo

El usuario inicia sesión o crea una cuenta; Firebase lo autentica y lo lleva al panel. El panel muestra su correo y redirige al inicio si no hay sesión. Al cerrar sesión, vuelve al inicio.

Antes de ejecutar, sustituye los valores `TU_*` de `firebaseConfig` en `js/app.js` por la configuración de tu proyecto Firebase y habilita el proveedor Correo electrónico/Contraseña.
