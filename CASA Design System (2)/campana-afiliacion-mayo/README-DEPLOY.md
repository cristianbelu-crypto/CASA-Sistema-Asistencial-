# Campaña "Un año de Ahorro en CASA" · Deploy en Vercel

Estructura del proyecto y cómo deployarlo.

## Estructura

```
campana-afiliacion-mayo/
├── landing.html              ← landing principal (sirve en /)
├── landing-mobile.html       ← versión mobile (375 px)
├── landing-exito.html        ← pantalla post-envío del form
├── email-sobrio.html         ← variante A del email
├── email-impacto.html        ← variante B del email
├── notas-formulario.html     ← doc técnica Brevo + GroupWise
├── index.html                ← canvas de revisión interna (sirve en /preview)
├── colors_and_type.css       ← tokens CASA
├── assets/                   ← logos y banners
├── design-canvas.jsx         ← motor del canvas (solo para preview interno)
└── vercel.json               ← configuración de rutas
```

## URLs después del deploy

Con el `vercel.json` incluido, las rutas quedan así:

| URL                                  | Sirve                                        |
| ------------------------------------ | -------------------------------------------- |
| `https://tudominio.vercel.app/`      | Landing principal (la pieza pública)         |
| `/promo` / `/cajaabogados`           | Aliases de la landing                        |
| `/landing-mobile`                    | Versión mobile                               |
| `/email-sobrio` / `/email-impacto`   | Las dos variantes de email (vista web)       |
| `/landing-exito`                     | Pantalla post-envío                          |
| `/notas-formulario`                  | Documento técnico Brevo + GroupWise          |
| `/preview` o `/diseno`               | Canvas con todas las piezas juntas (interno) |

`cleanUrls: true` significa que las URLs no necesitan `.html` al final. Subir un `.html` y queda accesible sin extensión.

## Cómo deployar

### Opción 1 · Drag & drop (la más rápida)

1. Entrá a https://vercel.com/new
2. Crear cuenta gratis (si no tenés). Sirve loguearse con GitHub o email.
3. Arrastrá esta carpeta entera al área de "Deploy".
4. Vercel detecta que es un proyecto estático. Dale "Deploy".
5. En 30 segundos tenés una URL `https://campana-afiliacion-xxxxx.vercel.app/`

### Opción 2 · CLI

```bash
npm i -g vercel
cd campana-afiliacion-mayo
vercel
```

Seguís el wizard. La primera vez te pide login.

### Opción 3 · GitHub + Vercel

1. Subir esta carpeta a un repo en GitHub.
2. En Vercel: New Project → Import Git Repository.
3. Cada `git push` redeploya automáticamente.

## Dominio personalizado

Una vez funcionando en `*.vercel.app`, en el panel del proyecto:

**Settings → Domains → Add Domain**

Apuntá un subdominio (por ejemplo `promo.casa.org.ar` o `cajaabogados.casa.org.ar`) al CNAME que te da Vercel. Tu equipo de IT lo carga en el DNS y queda activo en minutos.

## Antes de salir a producción

- [ ] La consultora reemplaza el `<form>` actual por el snippet Brevo que ya tienen embebido en el sitio (con el campo oculto `CAMPANA=ahorro-en-casa-abogados`). Ver `notas-formulario.html`.
- [ ] Confirmar matrícula RNEMP de CASA y reemplazar `RNEMP Nº ###` en todos los archivos.
- [ ] Confirmar la política de privacidad enlazada en el form.
- [ ] Test de extremo a extremo: completar el form → verificar que el mail llega a `afiliados@casa.org.ar` (GroupWise).
- [ ] Configurar UTMs en los links del email Brevo: `?utm_source=email&utm_campaign=ahorro-en-casa-2026`.
- [ ] Decidir si el canvas `/preview` queda accesible o se protege con basic-auth (Vercel lo soporta vía middleware).

## Si querés ocultar el canvas de preview

Para que `/preview` no sea público, eliminá esa entrada del `vercel.json` y la carpeta queda como pieza pura. Alternativamente, en Vercel se puede agregar password protection a paths específicos.
