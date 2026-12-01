const playlistStorageKey = "my-playlist";

const findSongById = (songId) => {
  return songs.find((song) => song.id === songId) || null;
};

const getPlaylist = () => {
  const storedPlaylist = localStorage.getItem(playlistStorageKey);

  if (!storedPlaylist) {
    return [];
  }

  const parsedPlaylist = JSON.parse(storedPlaylist);
  return Array.isArray(parsedPlaylist) ? parsedPlaylist : [];
};

const savePlaylist = (playlistItems) => {
  localStorage.setItem(playlistStorageKey, JSON.stringify(playlistItems));
};


const addToPlaylist = (songId) => {
  if (!findSongById(songId)) {
    return;
  }

  const playlistItems = getPlaylist();
  const existingSong = playlistItems.find((item) => item.songId === songId);

  if (existingSong) {
    alert("Song already added to playlist.");
  } else {
    playlistItems.push({songId});
  }

  savePlaylist(playlistItems);
};

const removeFromPlaylist = (songId) => {
  const playlistItems = getPlaylist().filter((item) => item.songId !== songId);
  savePlaylist(playlistItems);
};

const getPlaylistDetails = () => {
  return getPlaylist()
    .map((item) => {
      const song = findSongById(item.songId);

      if (!song) {
        return null;
      }

      return {
        ...item,
        song
      };
    })
    .filter(Boolean);
};

const plStore = {
  findSongById,
  getPlaylist,
  savePlaylist,
  addToPlaylist,
  removeFromPlaylist,
  getPlaylistDetails
};