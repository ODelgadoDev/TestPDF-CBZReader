import './style.css';
import JSZip from 'jszip';

/* ==========================================================
   1) TABS
   ========================================================== */
const tabPdf = document.getElementById('tabPdf');
const tabImg = document.getElementById('tabImg');

const sectionPdf = document.getElementById('sectionPdf');
const sectionImg = document.getElementById('sectionImg');

function showPdf() {
  tabPdf.classList.add('active');
  tabImg.classList.remove('active');
  sectionPdf.classList.remove('hidden');
  sectionImg.classList.add('hidden');
}

function showImg() {
  tabImg.classList.add('active');
  tabPdf.classList.remove('active');
  sectionImg.classList.remove('hidden');
  sectionPdf.classList.add('hidden');
}

tabPdf.addEventListener('click', showPdf);
tabImg.addEventListener('click', showImg);

/* ==========================================================
   2) PDF
   ========================================================== */
const pdfInput = document.getElementById('pdfInput');
const pdfViewer = document.getElementById('pdfViewer');
const pdfEmpty = document.getElementById('pdfEmpty');
const clearPdf = document.getElementById('clearPdf');

let pdfObjectUrl = null;

pdfInput.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;

  if (pdfObjectUrl) URL.revokeObjectURL(pdfObjectUrl);

  pdfObjectUrl = URL.createObjectURL(file);
  pdfViewer.src = pdfObjectUrl;

  pdfViewer.style.display = 'block';
  pdfEmpty.style.display = 'none';
});

clearPdf.addEventListener('click', () => {
  pdfInput.value = '';
  if (pdfObjectUrl) URL.revokeObjectURL(pdfObjectUrl);
  pdfObjectUrl = null;

  pdfViewer.src = '';
  pdfViewer.style.display = 'none';
  pdfEmpty.style.display = 'grid';
});

/* ==========================================================
   3) LECTOR CBZ (ZIP) + fallback a imágenes sueltas
   ========================================================== */
const imgInput = document.getElementById('imgInput');
const imgReader = document.getElementById('imgReader');
const imgEmpty = document.getElementById('imgEmpty');
const pageCount = document.getElementById('pageCount');

const clearImgs = document.getElementById('clearImgs');
const sortImgs = document.getElementById('sortImgs');

/**
 * Para evitar fugas de memoria:
 * - cuando creamos Object URLs para imágenes, debemos revocarlas.
 */
let imgUrls = [];

/**
 * Guardamos los “items” (páginas) como objetos:
 * { name: string, url: string }
 * Esto nos permite:
 * - ordenar por nombre
 * - re-renderizar sin volver a leer el archivo
 */
let pages = [];

/**
 * Limpia la vista y revoca URLs.
 */
function clearViewer() {
  imgUrls.forEach((u) => URL.revokeObjectURL(u));
  imgUrls = [];
  pages = [];

  [...imgReader.querySelectorAll('img.page')].forEach((img) => img.remove());

  imgEmpty.style.display = 'grid';
  pageCount.textContent = '0';
}

/**
 * Renderiza las páginas (imágenes) en el contenedor.
 */
function renderPages() {
  // borrar imágenes actuales (sin revocar aquí, eso lo hace clearViewer o recarga completa)
  [...imgReader.querySelectorAll('img.page')].forEach((img) => img.remove());

  if (!pages.length) {
    imgEmpty.style.display = 'grid';
    pageCount.textContent = '0';
    return;
  }

  imgEmpty.style.display = 'none';
  pageCount.textContent = String(pages.length);

  pages.forEach((p) => {
    const img = document.createElement('img');
    img.className = 'page';
    img.loading = 'lazy';
    img.alt = p.name;
    img.src = p.url;
    imgReader.appendChild(img);
  });
}

/**
 * Ordena páginas por nombre (ideal para 001, 002, 010...)
 */
function sortByName() {
  pages.sort((a, b) => a.name.localeCompare(b.name, 'es', { numeric: true }));
}

/**
 * Detecta si un nombre corresponde a imagen.
 */
function isImageFileName(name) {
  const lower = name.toLowerCase();
  return (
    lower.endsWith('.jpg') ||
    lower.endsWith('.jpeg') ||
    lower.endsWith('.png') ||
    lower.endsWith('.webp') ||
    lower.endsWith('.gif')
  );
}

/**
 * Carga un archivo CBZ (ZIP) y extrae imágenes.
 * - Lee el archivo como ArrayBuffer
 * - JSZip lo “abre”
 * - Recorremos cada entrada dentro del zip
 * - Si es imagen, la convertimos a Blob y luego a Object URL
 */
async function loadCBZ(file) {
  clearViewer();

  // 1) Convertimos el archivo a bytes
  const arrayBuffer = await file.arrayBuffer();

  // 2) Abrimos el ZIP
  const zip = await JSZip.loadAsync(arrayBuffer);

  // 3) Recorremos los archivos dentro del zip
  const zipEntries = Object.values(zip.files);

  // 4) Filtramos solo imágenes y que NO sean carpetas
  const imageEntries = zipEntries.filter((entry) => {
    return !entry.dir && isImageFileName(entry.name);
  });

  // Si no hay imágenes, avisamos
  if (!imageEntries.length) {
    imgEmpty.textContent = 'Este CBZ no tiene imágenes válidas 😅';
    imgEmpty.style.display = 'grid';
    return;
  }

  // 5) Convertimos cada entrada a Blob -> URL
  for (const entry of imageEntries) {
    // entry.async('blob') devuelve un Blob con los bytes del archivo
    const blob = await entry.async('blob');

    // Creamos una URL temporal
    const url = URL.createObjectURL(blob);

    // Guardamos para poder revocarla después
    imgUrls.push(url);

    // Guardamos como “página”
    pages.push({
      name: entry.name, // nombre dentro del zip (sirve para ordenar)
      url
    });
  }

  // 6) Ordenar por nombre para que queden 001, 002, 003...
  sortByName();

  // 7) Renderizar páginas
  renderPages();
}

/**
 * Carga imágenes sueltas (cuando el usuario selecciona varias imágenes)
 */
function loadLooseImages(files) {
  clearViewer();

  for (const file of files) {
    const url = URL.createObjectURL(file);
    imgUrls.push(url);
    pages.push({ name: file.name, url });
  }

  sortByName();
  renderPages();
}

/**
 * Cuando el usuario selecciona algo:
 * - Si es .cbz, lo procesamos como ZIP
 * - Si no, lo tratamos como imágenes sueltas
 */
imgInput.addEventListener('change', async (e) => {
  const fileList = e.target.files;
  if (!fileList || !fileList.length) return;

  // Si seleccionan 1 archivo y termina en .cbz => CBZ real
  if (fileList.length === 1 && fileList[0].name.toLowerCase().endsWith('.cbz')) {
    await loadCBZ(fileList[0]);
    return;
  }

  // Si seleccionan varias cosas o imágenes sueltas => “modo imágenes”
  loadLooseImages([...fileList]);
});

/**
 * Botón “Ordenar por nombre”
 */
sortImgs.addEventListener('click', () => {
  if (!pages.length) return;
  sortByName();
  renderPages();
});

/**
 * Botón “Limpiar”
 */
clearImgs.addEventListener('click', () => {
  imgInput.value = '';
  clearViewer();
});