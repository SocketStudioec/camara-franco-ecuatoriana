# Cámara Franco-Ecuatoriana (CCIFEC) — Sitio Web Corporativo

Sitio web corporativo premium para la **Cámara de Comercio e Industrias Franco-Ecuatoriana (CCIFEC)**, fundada en 1989 en Quito, Ecuador. Miembro de la red CCI France International (120 cámaras · 95 países · 33.000 empresas).

**Demo en producción:** https://socket-studio.com/demo-aplicaciones/camara-franco-ecuatoriana/

## Stack tecnológico

- **React 18** + **Vite 6** — SPA con build optimizado
- **Tailwind CSS 3** — design system con tokens corporativos
- **Framer Motion** — animaciones editoriales discretas (fade/slide one-shot)
- **react-icons** — iconografía

## Design system

| Token | Valor | Uso |
| --- | --- | --- |
| `navy` | `#16294E` | Color primario (azul Francia profundo) |
| `navy-deep` | `#0E1C38` | Secciones dark (Red, Footer) |
| `rouge` | `#E1000F` | Acento tricolor (rojo bandera francesa) |
| `cream` | `#F8F6F1` | Fondo base editorial |
| Fraunces | serif | Titulares display |
| Inter | sans | Cuerpo de texto |

Dirección de arte: editorial corporativo-diplomático, fotografía real, una sola sección dark, acentos tricolor puntuales. Sin clichés visuales de IA.

## Secciones

Header fijo · Hero editorial split · Marquee de sectores · La Cámara (historia 1989) · La Red CCI France International (dark) · Servicios (lista numerada con header sticky) · Eventos (Salón del Chocolate, Goût de France, seminarios) · Afiliación (3 categorías) · Testimonios · Contacto · Footer

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:5185/demo-aplicaciones/camara-franco-ecuatoriana/
npm run build    # genera dist/
```

> El `base` de Vite está configurado como `/demo-aplicaciones/camara-franco-ecuatoriana/` para el despliegue en subdirectorio.

## Accesibilidad

- HTML semántico (nav, main, section, figure, dl, address)
- Labels y aria-labels en formulario, menú móvil y carrusel de testimonios
- Contraste WCAG 2.1 AA, foco visible, `role="status"` en confirmación del formulario

---

Desarrollado por [Socket Studio](https://socket-studio.com).
