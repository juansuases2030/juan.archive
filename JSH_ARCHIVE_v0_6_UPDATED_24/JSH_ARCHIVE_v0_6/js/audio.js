/* ==========================================================
   AUDIO de los reproductores — J.SH ARCHIVE
   ----------------------------------------------------------
   Pega el enlace de cada lanzamiento en su plataforma (Spotify, YouTube,
   SoundCloud, Bandcamp, Apple Music) en "link" y el reproductor lo carga
   dentro de su estilo.  Ejemplos de enlaces que acepta:

     https://open.spotify.com/album/XXXXXXXX          (Spotify: álbum, canción o playlist)
     https://www.youtube.com/watch?v=XXXXXXXXXXX      (YouTube: video o playlist)
     https://soundcloud.com/usuario/album             (SoundCloud)
     https://bandcamp.com/EmbeddedPlayer/album=NNN/.. (Bandcamp: ver nota)
     https://music.apple.com/pe/album/...             (Apple Music)

   BANDCAMP: en tu álbum pulsa "Share / Embed" → "Embed this album", copia
   el código <iframe ...> completo y pégalo en "link" entre comillas simples.

   Se pueden poner varios enlaces con una lista: el primero que se pueda
   incrustar se muestra y los demás salen como "También en: ...".
       link: ["https://open.spotify.com/album/XXXX", "https://amazon.com/..."]

   Alternativa sin plataformas: MP3 propios en assets/audio/<id>/01.mp3, 02.mp3...
   (y nombres de canciones en  tracks: ["Canción 1", ...]).
   ========================================================== */
// Enlaces generales: se usan en los lanzamientos que aún no tienen su propio "link".
// (Spotify del artista se incrusta; el canal de YouTube sale como "También en".)
window.JSH_DEFAULT = [
  "https://open.spotify.com/artist/3lzSuaSeq7p5pYcwlJ5jyQ",
  "https://www.youtube.com/@Juan44fish",
  "https://jejsh.bandcamp.com/"
];

window.JSH_AUDIO = {
  "morir-morden-v5":                       { link: "https://bandcamp.com/EmbeddedPlayer/album=2980578137/size=large/bgcol=04070d/linkcol=ff3b4e/tracklist=true/transparent=true/" },
  "morir-morden-demos":                    { link: "https://bandcamp.com/EmbeddedPlayer/album=463400346/size=large/bgcol=1b1630/linkcol=d9a441/tracklist=true/transparent=true/" },
  "alfalfa-loves-me-i-hate-everybody-v5":  { link: "https://bandcamp.com/EmbeddedPlayer/album=4106994740/size=large/bgcol=ffe9a8/linkcol=e0102f/tracklist=true/transparent=true/" },
  "california-nuevo-dia-vol-1":            { link: ["https://bandcamp.com/EmbeddedPlayer/album=3715824183/size=large/bgcol=000080/linkcol=ffff00/tracklist=true/transparent=true/", "https://jejsh.bandcamp.com/album/california-nuevo-dia-vol", "https://www.youtube.com/playlist?list=OLAK5uy_naeUHd_7XHNwLZFzzoIRhyt-qULdRz1zg"] },
  "sad-ep-2026":                           { link: "https://bandcamp.com/EmbeddedPlayer/album=1579032628/size=large/bgcol=050607/linkcol=19e6e0/tracklist=true/transparent=true/" },
  "juan-is-dead":                          { link: "" },
  "sorry-agam-demos":                      { link: "" }
};
