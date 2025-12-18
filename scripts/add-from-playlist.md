# Cómo agregar videos desde una playlist de YouTube

## Opción 1: Manual (recomendado para pocas filminas)

1. Abrí la playlist: https://youtube.com/playlist?list=PLBit7WvtIqOFPdRHk-62YaUYUa93_N51b
2. Por cada video, copiá la URL y agregalo a `public/exhibits.json`:

```json
{
  "id": "columna-001",
  "youtubeUrl": "https://www.youtube.com/watch?v=VIDEO_ID",
  "tags": ["columna", "blender", "navaja"],
  "section": "series"
}
```

El sistema automáticamente:

- Extrae el thumbnail del video
- Obtiene el título via oEmbed (sin API key)
- Genera la posición orgánica en el warehouse

## Opción 2: Bulk desde playlist (requiere YouTube Data API)

Para cargar toda la playlist automáticamente, necesitás una API key de YouTube:

1. Ir a https://console.cloud.google.com/
2. Crear proyecto → Habilitar YouTube Data API v3
3. Crear API key
4. Correr el script:

```bash
YOUTUBE_API_KEY=tu_key node scripts/import-playlist.js PLBit7WvtIqOFPdRHk-62YaUYUa93_N51b
```

## Secciones disponibles

- `series` - Para las columnas regulares
- `especiales` - Episodios especiales
- `clasicos` - Los mejores/más icónicos
- `raros` - Contenido experimental
- `peliculas` - Análisis de películas
