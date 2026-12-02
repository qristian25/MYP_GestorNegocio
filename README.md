# M&P Publicidad y Servicios · Sistema de Cotización y Control de Impresoras

Sistema web integral de **cotización, pedidos por WhatsApp y administración operativa** para el centro de impresión y acabados **M&P Publicidad y Servicios** (Moquegua, Perú).

> **Establecimiento:** Centro Comercial La Gran Vía / Stand 12 (Moquegua, Perú)  
> **Ubicación GPS:** 17°11'29.5"S 70°56'19.6"W (`-17.191528, -70.938778`)  
> **WhatsApp Oficial:** [+51 987 838 613](https://wa.me/51987838613)  
> **Identidad de Marca:** Basada en `logo.png` (paleta monocromática carbón/plata con acentos cyan y verde WhatsApp).

---

## Equipamiento y Tecnologías de Impresión Soportadas

El sistema gestiona de forma diferenciada las tres tecnologías de impresión del negocio:

| Impresora | Tecnología | Formatos | Usos Principales | Modalidades |
|---|---|:---:|---|---|
| **Canon IR ADV** | Láser / Tóner Alto Rendimiento | **A5, A4, A3** | Documentos, tesis, folletos, manuales, tirajes rápidos | Blanco y Negro, Full Color, Doble Faz automático |
| **Epson EcoTank** | Inyección de Tinta Continua | **A4** | Textos a color, gráficos de alta resolución, fotografías | Texto color, Gráficos, Foto Alta (Glossy / Opalina) |
| **Plotter CAD** | Inyección Térmica Gran Formato | **A2, A1 (A0)** | Planos de ingeniería, arquitectura, mapas y renders | Líneas CAD B/N, Planos Color, Renders fotográficos |

---

## Módulos del Sistema

### 1. Portal Público (Clientes)
- **Cotizador Inteligente en Tiempo Real:** Cálculo dinámico según formato, gramaje de papel, modalidad de color, caras y tiraje con descuentos escalonados por volumen (5% en ≥50 págs., 10% en ≥100 págs., 15% en ≥500 págs.).
- **Despacho Automatizado por WhatsApp (`+51 987 838 613`):** Envío del pedido con ticket estructurado (`MYP-YYYYMMDD-XXXX`), especificaciones técnicas y total verificado.
- **Seguridad Activa Anti-Exploits y Anti-DDoS:**
  - **Sanitización estricta (Anti-XSS):** Codificación de caracteres especiales con `esc()`.
  - **Honeypot Anti-Bot:** Campo trampa invisible que anula silenciosamente envíos automatizados.
  - **Rate Limiting / Cooldown en Cliente:** Temporizador de seguridad de 12 segundos entre envíos sucesivos con barra de progreso visual.
  - **Validación de Integridad:** El total se calcula en `logic.js` sin depender de manipulaciones en el DOM.
- **Servicios Presenciales y Acabados de Taller:** Tarjetas informativas para **Enmicados, Anillados, Gigantografías, Diseño Gráfico y Sublimados**, con aviso explícito para coordinar por WhatsApp o acudir presencialmente al local.
- **Localización Google Maps:** Integración de mapa interactivo y botón de navegación directa con las coordenadas oficiales `17°11'29.5"S 70°56'19.6"W` en el Centro Comercial La Gran Vía / Stand 12.

### 2. Panel Administrativo (`admin.html`)
- **Acceso Restringido:** Usuario: `luismarca` | Contraseña: `luciernaga`.
- **Monitoreo de Hardware (Las 3 Impresoras):**
  - Estado de conectividad de Canon (Red IP 192.168.1.50), Epson (USB001) y Plotter (Red IP 192.168.1.52).
  - Contadores de impresiones por formato (A5, A4, A3, A2, A1).
  - Niveles de tóner (K, C, M, Y) y metros lineales restantes en rollos de plotter.
  - Botón de sincronización de contadores SNMP y lector/importador de logs de trabajo desde la PC (formato CSV/JSON).
  - Registro manual de trabajos de ventanilla.
- **Control de Caja y Cobranzas:**
  - Métricas en vivo de recaudación total, desglose por Efectivo vs Digital (Yape / Plin / Transferencia).
  - Arqueo de caja del turno y exportación de movimientos a archivo `.csv`.
- **Control de Inventario:**
  - Control de stock de resmas de papel (75g, 80g, Folcote, Couché, Rollos plotter, micas térmicas y consumibles).
  - Alertas automáticas de stock bajo y actualización en caliente.
- **Control de Usuarios:** Gestión de operadores con roles diferenciados.
- **Configuración Dinámica del Local:** Permite al administrador modificar en caliente el nombre del establecimiento, dirección, ciudad, coordenadas GPS y número de WhatsApp desde el panel, actualizándose al instante en la vista pública.

---

## Arquitectura del Software

Siguiendo el estándar de arquitectura limpia validado en la auditoría técnica de la Unidad 2:

```
simulador-impresiones-myp/
├── logo.png                # Identidad visual corporativa oficial M&P
├── indicaciones.txt        # Especificaciones del cliente
├── index.html              # Portal público de cotizaciones y pedidos
├── admin.html              # Panel administrativo privado (luismarca / 123456)
├── style.css               # Estilos responsivos Dark/Metallic (Mobile-First 375px)
├── js/
│   ├── logic.js            # Lógica pura desacoplada (tarifas, validación, anti-exploit)
│   ├── app.js              # Controlador de interacción del cliente
│   └── admin.js            # Controlador del panel administrativo, hardware y caja
├── tests/
│   └── unit/
│       └── logic.test.js   # 12 pruebas unitarias automatizadas con node:test
├── package.json            # Scripts de ejecución y pruebas
└── README.md
```

---

## Pruebas Automatizadas

Para ejecutar la suite de 12 pruebas unitarias:

```bash
npm test
```

Salida esperada:
```text
✔ Canon IR ADV: calcula impresión simple faz en A4 B/N
✔ Canon IR ADV: calcula doble faz con descuento de papel en A3 Color
✔ Epson EcoTank: calcula impresión fotográfica en A4 Glossy
✔ Plotter: calcula planos A1 y A2 en papel bond y canson
✔ Aplica descuento escalonado por volumen (5%, 10%, 15%)
✔ Rechaza formatos inválidos para una impresora
✔ Anti-Exploit: Validación de contacto y honeypot anti-bot
✔ Anti-DDoS: Verificación de cooldown entre envíos
✔ Seguridad: Sanitización estricta anti-XSS con esc()
✔ Formato de moneda y generación de código de pedido
✔ Armado de mensaje y enlace seguro wa.me a +51 987 838 613
✔ Generación de enlace a Google Maps con coordenadas oficiales
ℹ tests 12 | pass 12 | fail 0
```

---

## Ejecución en Local

```bash
npm start
# O abrir index.html directamente en cualquier navegador web moderno
```
