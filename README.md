# 📚 Lector Web de Cómics y Libros (PDF / CBZ)

Este proyecto es una prueba técnica de un lector web desarrollado con HTML5, CSS y JavaScript (Vanilla) usando Vite. Permite visualizar libros en PDF y cómics en formato CBZ directamente desde el navegador, sin necesidad de backend.

El objetivo principal es probar la viabilidad de un lector de lectura digital en la web, como parte de un proyecto más grande tipo red social para coleccionistas de lectura (cómics, mangas y libros).

---

## 🚀 Tecnologías utilizadas

- HTML5 – Estructura del contenido  
- CSS3 – Estilos y diseño responsivo  
- JavaScript (Vanilla) – Lógica del lector  
- Vite – Entorno de desarrollo rápido  
- JSZip – Lectura real de archivos CBZ  
- Browser APIs (File, Blob, URL.createObjectURL)  

---

## ✨ Funcionalidades

### 📄 Lector de PDF
- Selección de archivos PDF locales
- Visualización directa dentro de la página mediante iframe
- Limpieza del visor y liberación de memoria

### 🖼️ Lector de Cómics (CBZ)
- Soporte real para archivos .cbz
- Extracción automática de imágenes desde el ZIP
- Orden correcto de páginas por nombre (001.jpg, 002.jpg, etc.)
- Visualización en scroll vertical
- Contador de páginas
- Soporte alterno para imágenes sueltas (modo prueba)

### 🧭 Interfaz
- Navegación por pestañas (PDF / CBZ)
- Diseño responsivo para escritorio y dispositivos móviles
- Estilo oscuro optimizado para lectura
- Carga perezosa de imágenes (lazy loading)

---

## 📁 Estructura del proyecto

/
├─ index.html
├─ package.json
├─ public/
└─ src/
   ├─ main.js
   ├─ style.css
   └─ assets/

---

## 🧪 Cómo probar el proyecto

1. Instalar dependencias:
npm install

2. Ejecutar en modo desarrollo:
npm run dev

3. Probar el lector:
- PDF: selecciona cualquier archivo .pdf
- CBZ: selecciona un archivo .cbz con imágenes dentro

Tip: un archivo CBZ es simplemente un ZIP que contiene imágenes (001.jpg, 002.jpg, etc.) y se renombra con la extensión .cbz.

---

## 🎯 Alcance del proyecto

Este lector es una base funcional pensada para integrarse posteriormente en una aplicación más completa que incluya listas de lectura, guardado de progreso, perfiles de usuario, feed social, notificaciones y uso de capacidades del dispositivo como cámara o sensores.

---

## 🔒 Consideraciones técnicas

- Los archivos nunca se suben a un servidor
- Todo el procesamiento se realiza localmente en el navegador
- Se liberan recursos correctamente para evitar fugas de memoria
- Compatible con navegadores modernos

---

## 📌 Estado del proyecto

Funcional – Fase de pruebas  
Próximas mejoras:
- Modo página (anterior / siguiente)
- Guardado de progreso de lectura
- Índice de páginas
- Integración como PWA

---

## 👨‍💻 Autor

Jesús Orlando Delgado Azar  
Estudiante de Desarrollo de Software  
Proyecto académico – Desarrollo Multiplataforma

---

## 📄 Licencia

Proyecto de uso académico y educativo.