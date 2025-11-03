☕ Landing Café — "El arte del café bien hecho"

Landing page desarrollada con Vite + React + JavaScript + CSS, enfocada en conversión, velocidad, estética cálida y medición con Google Analytics 4.

Ideal para cafeterías locales, tiendas de especialidad o marcas de café de autor.

✅ Características principales
🎨 Diseño cálido y elegante

Paleta inspirada en tonos café, crema y dorado.

Imágenes macro y lifestyle.

Texturas sutiles de granos de café.

Tipografías: Playfair Display (títulos) + Inter (texto).

⚙️ Stack técnico

Vite (build superrápido)

React + JSX

CSS modular por componente

Google Analytics 4 con tracking de eventos

Formulario de contacto con Formspree (o API propia)

📱 Totalmente responsive

Mobile-first

Imágenes fluidas

Layout en grillas (Hero, Menú, Testimonios)

🎯 Conversión

CTA principal "Hacer pedido" con evento GA.

Formulario con tracking success/error.

Botón alternativo a WhatsApp.

🚀 Instalación y uso
1. Clonar el repo
git clone https://github.com/tu-usuario/cafe-landing.git
cd cafe-landing
2. Instalar dependencias
npm install
3. Ejecutar modo desarrollo
npm run dev
La app se abre en:http://localhost:5173
4. Build de producción
npm run build
5. Previsualizar el build
npm run preview

📦 Variables de entorno (GA4)
Crear un archivo .env en la raíz:
VITE_GA_ID=G-XXXXXXXXXX -> Si no se completa, Analytics se desactiva automáticamente.

🖼️ Imágenes necesarias (carpeta /public)
Archivo	Uso en la app
hero-cup.webp	Imagen principal del Hero
menu-espresso.webp	Tarjeta de menú – Espresso
menu-latte.webp	Tarjeta de menú – Latte
menu-cookie.webp	Tarjeta de menú – Cookie
texture-beans.webp	Fondo de Testimonios (textura)
og.jpg	Imagen para redes (Open Graph)
📊 Métricas y eventos de Analytics
Eventos implementados

cta_click — clic en "Hacer pedido" (Hero)

lead_submit_attempt — cuando se intenta enviar el formulario

lead_submit_success — envío exitoso

lead_submit_error — error en envío

Se pueden ver en GA4 → Configure → Events.

🧩 Componentes principales
✅ Navbar

Menú superior, sticky, con CTA.

✅ Hero

Gran imagen + texto + botón de acción.

✅ Menú

Tarjetas con las bebidas y pastelería.

✅ Testimonials

Con textura de fondo sobre granos de café.

✅ Contact

Formulario + fallback a WhatsApp.

✅ Footer

Minimalista, con copyright.

📄 Licencia

Proyecto libre para uso educativo, personal o comercial.
