export async function getCurrentSong(token) {
  const res = await fetch("https://api.spotify.com/v1/me/player/currently-playing", {
    headers: { Authorization: `Bearer ${token}` },
  });
  console.log("Spotify status:", res.status);
  if (res.status === 403) console.log(await res.clone().text());
  if (res.status !== 200) return null;
  const data = await res.json();
  if (!data.item?.album) return null;
  return {
    title: data.item.name,
    cover: data.item.album.images[0].url,
    playing: data.is_playing,
  };
}