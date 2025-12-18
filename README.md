# 🎬 Filminas Factory

Un museo digital en VR donde "viven apiladas" las filminas - presentaciones asociadas a videos de YouTube. Construido con React Three Fiber y WebXR.

![Filminas Factory](https://img.shields.io/badge/WebXR-Ready-brightgreen) ![React](https://img.shields.io/badge/React-18-blue) ![Three.js](https://img.shields.io/badge/Three.js-r170-orange)

## 🚀 Quick Start

```bash
# Usar Node 24 (requiere nvm)
nvm use

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Abrir en el navegador
open http://localhost:5173
```

> **Requisito**: Node.js >= 24.0.0 (se incluye `.nvmrc` para facilitar)

## 🎮 Controles

### Desktop (Mouse + Teclado)

| Control   | Acción                                  |
| --------- | --------------------------------------- |
| **Click** | Activar controles / Seleccionar filmina |
| **WASD**  | Moverse                                 |
| **Mouse** | Mirar alrededor                         |
| **Shift** | Correr                                  |
| **Esc**   | Liberar cursor                          |

### VR (Controllers)

| Control      | Acción                                 |
| ------------ | -------------------------------------- |
| **Trigger**  | Seleccionar filmina                    |
| **Joystick** | Teletransportarse                      |
| **Grip**     | (Reservado para futuras interacciones) |

## 🥽 Probar VR sin Headset

### Opción 1: Immersive Web Emulator (Recomendado)

1. **Instalar la extensión** en Chrome/Edge:

   - [Immersive Web Emulator](https://chrome.google.com/webstore/detail/immersive-web-emulator/cgffilbpcibhmcfbgggfhfolhkfbhmik)

2. **Activar el emulador**:

   - Abre DevTools (F12)
   - Ve a la pestaña "Immersive Web"
   - Selecciona un dispositivo (ej: Meta Quest 2)
   - Activa "Enable WebXR"

3. **Usar el emulador**:
   - Click en "Entrar a VR" en la página
   - En el panel del emulador:
     - Arrastra para rotar la vista
     - Usa los controles virtuales para los controllers
     - El trigger se activa con click

### Opción 2: WebXR API Emulator (Firefox/Chrome)

1. Instalar [WebXR API Emulator](https://github.com/nicedoc/nicedoc.io)
2. Similar al anterior pero con menos features

### Troubleshooting del Emulador

- **"VR not supported"**: Asegurate de que la extensión esté activa y recargá la página
- **Pantalla negra al entrar a VR**: Verifica que el dispositivo esté seleccionado en el emulador
- **Controllers no aparecen**: Activa "Controllers" en el panel del emulador

## 📁 Estructura del Proyecto

```
filminas-factory/
├── public/
│   ├── exhibits.json      # Lista de filminas
│   └── filmina.svg        # Favicon
├── src/
│   ├── adapters/          # Transformación de datos externos
│   │   └── youtube.ts     # Extracción de IDs, thumbnails, oEmbed
│   ├── components/
│   │   ├── Exhibits/      # Filminas, estanterías, señalética
│   │   ├── Player/        # Controles desktop y VR
│   │   ├── UI/            # Overlays HTML (InfoPanel, ControlsHelp)
│   │   └── Warehouse/     # Ambiente 3D (piso, paredes, luces)
│   ├── config/
│   │   └── sections.ts    # Configuración de secciones del museo
│   ├── scenes/
│   │   └── MuseumScene.tsx
│   ├── store/
│   │   └── exhibitStore.ts # Estado global (Zustand)
│   ├── types/
│   │   └── exhibit.ts     # Tipos TypeScript
│   ├── App.tsx
│   └── main.tsx
├── package.json
└── vite.config.ts
```

## 📺 Agregar Nuevas Filminas

Edita `public/exhibits.json`:

```json
{
  "id": "ex-unique-id",
  "title": "Nombre del Video (opcional - se obtiene de YouTube)",
  "youtubeUrl": "https://www.youtube.com/watch?v=VIDEO_ID",
  "tags": ["tag1", "tag2"],
  "year": 2024,
  "section": "series"
}
```

### Secciones disponibles:

- `series` - Series de TV
- `peliculas` - Películas
- `especiales` - Videos musicales, documentales
- `raros` - Contenido experimental
- `clasicos` - Clásicos atemporales

### Obtención automática de metadata:

- El **título** se obtiene automáticamente vía oEmbed si no lo proporcionás
- El **thumbnail** se genera automáticamente desde YouTube
- Si oEmbed falla, usa el título manual del JSON

## ⚡ Optimización de Performance

### Implementado en el MVP:

- [x] Geometrías simples (box, plane) sin modelos pesados
- [x] Texturas de YouTube (mqdefault = 320x180)
- [x] Sombras limitadas (solo luz direccional principal)
- [x] Sin post-processing
- [x] PowerPreference: "default" para M1

### Para escalar (v2+):

- [ ] LOD (Level of Detail) para filminas lejanas
- [ ] Instancing para estanterías repetidas
- [ ] Texture atlasing para thumbnails
- [ ] Frustum culling manual si hay muchas filminas
- [ ] Compresión de texturas (Basis Universal)

## 🎯 Roadmap

### MVP (Actual) ✅

- [x] Warehouse 3D navegable
- [x] Filminas con thumbnails de YouTube
- [x] Selección e info panel
- [x] Controles WASD + mouse
- [x] Botón "Entrar a VR"
- [x] 12 exhibits de demo

### v1.0 - Polish

- [ ] Animaciones de transición
- [ ] Sonido ambiente
- [ ] Mejores sombras/iluminación
- [ ] Panel 3D en VR (no overlay HTML)
- [ ] Guardar posición del usuario

### v2.0 - Features

- [ ] Búsqueda/filtrado de filminas
- [ ] Video player embebido (donde sea posible)
- [ ] Multiplayer básico
- [ ] Editor de exhibits
- [ ] Exportar a Quest standalone

### v3.0 - Scale

- [ ] Backend para gestión de contenido
- [ ] Autenticación
- [ ] Múltiples "warehouses" temáticos
- [ ] Analytics de visitas

## 🔧 Notas Técnicas

### ¿Por qué React Three Fiber?

- API declarativa sobre Three.js
- Ecosistema maduro (@react-three/xr, @react-three/drei)
- Fácil integración con React (estado, hooks)
- Mejor DX que Three.js vanilla

### Limitaciones conocidas

1. **Video embebido en VR**: YouTube no permite iframes en contextos WebXR por DRM/CORS. Fallback: abrir en nueva pestaña.
2. **Performance en Quest standalone**: El MVP está optimizado para desktop. Para Quest nativo, necesitarías más optimizaciones.
3. **oEmbed rate limiting**: Si tenés muchos exhibits, YouTube puede rate-limitear. Considera cachear títulos.

### Arquitectura

El proyecto sigue un patrón de componentes inyectables:

- **Adapters**: Transforman datos externos (YouTube → Exhibit)
- **Store**: Estado global con Zustand
- **Components**: UI y 3D
- **Scenes**: Composición de la escena

## 📝 Licencia

MIT

---

Hecho con ❤️ para el universo paralelo de las filminas.
