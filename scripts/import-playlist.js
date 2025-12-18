#!/usr/bin/env node
/**
 * Script para importar videos desde una playlist de YouTube
 *
 * Uso:
 *   Con API key (recomendado, obtiene todos los videos):
 *     YOUTUBE_API_KEY=tu_key node scripts/import-playlist.js PLBit7WvtIqOFPdRHk-62YaUYUa93_N51b
 *
 *   Sin API key (solo funciona con playlists públicas, límite de ~50 videos):
 *     node scripts/import-playlist.js PLBit7WvtIqOFPdRHk-62YaUYUa93_N51b
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const EXHIBITS_PATH = path.join(__dirname, "../public/exhibits.json");

const API_KEY = process.env.YOUTUBE_API_KEY;
const PLAYLIST_ID = process.argv[2];

if (!PLAYLIST_ID) {
  console.error("❌ Uso: node scripts/import-playlist.js PLAYLIST_ID");
  console.error(
    "   Ejemplo: node scripts/import-playlist.js PLBit7WvtIqOFPdRHk-62YaUYUa93_N51b"
  );
  process.exit(1);
}

// Secciones para distribuir los videos
const SECTIONS = ["series", "peliculas", "especiales", "clasicos", "raros"];

async function fetchPlaylistWithAPI(playlistId, apiKey) {
  const videos = [];
  let nextPageToken = "";

  do {
    const url = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=50&playlistId=${playlistId}&key=${apiKey}${
      nextPageToken ? `&pageToken=${nextPageToken}` : ""
    }`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
      throw new Error(data.error.message);
    }

    for (const item of data.items) {
      videos.push({
        videoId: item.snippet.resourceId.videoId,
        title: item.snippet.title,
        position: item.snippet.position,
      });
    }

    nextPageToken = data.nextPageToken || "";
  } while (nextPageToken);

  return videos;
}

async function fetchPlaylistWithoutAPI(playlistId) {
  // Sin API key, intentamos obtener info básica de la playlist
  // Esto es limitado y puede no funcionar siempre
  console.log("⚠️  Sin API key. Intentando método alternativo (limitado)...");
  console.log(
    "   Para mejores resultados, obtené una API key de YouTube Data API v3"
  );
  console.log("   https://console.cloud.google.com/");

  // Fallback: pedir al usuario que ingrese los links manualmente
  console.log(
    "\n📝 Por favor, agregá los videos manualmente a public/exhibits.json"
  );
  console.log("   Formato:");
  console.log(`   {
    "id": "columna-001",
    "youtubeUrl": "https://www.youtube.com/watch?v=VIDEO_ID",
    "tags": ["columna", "blender"],
    "section": "series"
  }`);

  return [];
}

function videosToExhibits(videos) {
  return videos.map((video, index) => ({
    id: `columna-${String(index + 1).padStart(3, "0")}`,
    title: video.title,
    youtubeUrl: `https://www.youtube.com/watch?v=${video.videoId}`,
    tags: ["columna", "blender", "navaja-crimen"],
    section: SECTIONS[index % SECTIONS.length], // Distribuir entre secciones
  }));
}

async function main() {
  console.log(`🎬 Importando playlist: ${PLAYLIST_ID}`);

  let videos = [];

  if (API_KEY) {
    console.log("🔑 Usando YouTube Data API...");
    videos = await fetchPlaylistWithAPI(PLAYLIST_ID, API_KEY);
  } else {
    videos = await fetchPlaylistWithoutAPI(PLAYLIST_ID);
  }

  if (videos.length === 0) {
    console.log("\n❌ No se pudieron obtener videos.");
    process.exit(1);
  }

  console.log(`✅ Encontrados ${videos.length} videos`);

  const exhibits = videosToExhibits(videos);

  // Guardar
  fs.writeFileSync(EXHIBITS_PATH, JSON.stringify(exhibits, null, 2));
  console.log(`💾 Guardado en ${EXHIBITS_PATH}`);
  console.log("\n🎉 ¡Listo! Recargá la página para ver las filminas.");
}

main().catch((err) => {
  console.error("❌ Error:", err.message);
  process.exit(1);
});
