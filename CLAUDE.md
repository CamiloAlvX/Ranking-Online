# Ranking-Online — animaciones (Remotion)

Este repo contiene proyectos de vídeo hechos con [Remotion](https://www.remotion.dev/):

- `infografias-animadas/` — instalar dependencias con `npm i` antes de usarlo (no están commiteadas).
- `video-2/` — creado con `create-video` (plantilla hello-world), dependencias instaladas.

## Normas del proyecto

### Logotipos de marcas

Cuando una animación necesite el logotipo de una marca/empresa conocida, usar
siempre la librería [simple-icons](https://github.com/simple-icons/simple-icons)
en lugar de buscar o crear el SVG a mano.

En proyectos React/Remotion, usar el paquete `@icons-pack/react-simple-icons`
(componentes React ya listos, con soporte de React 19):

```tsx
import { SiGithub } from "@icons-pack/react-simple-icons";

<SiGithub size={64} color="default" />; // color="default" usa el color oficial de marca
```

- Cada icono es un componente `Si<Nombre>` (p. ej. `SiGoogle`, `SiRemotion`, `SiTiktok`).
- Instalar en el proyecto que lo necesite: `npm i @icons-pack/react-simple-icons`.
- Si el icono no existe en simple-icons (marca no soportada), avisar antes de
  usar un sustituto o un SVG dibujado a mano.
