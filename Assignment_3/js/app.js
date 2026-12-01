// SWITCH TABS
function openTab(index) {
  let tabContent = document.querySelectorAll(".tabcontent");
  for (let i = 0; i < tabContent.length; i++) {
    tabContent[i].classList.remove("active");
  }
  tabContent[index].classList.add("active");
}

document.querySelector("#defaultOpen").click();


//RENDER MUSIC COLLECTION

const sortBy = document.querySelector(".action__sort");
const genreFilter = document.querySelector(".action__filter");
const songsList = document.querySelector(".songs__list");
const searchInput = document.querySelector(".action__search");
const searchButton = document.querySelector(".search__button");


const renderSongs = (songs) => {
  songsList.textContent = "";

  songs.forEach((song) => {
    const li = document.createElement("li");
    li.classList.add("songs__card");
    songsList.append(li);
  
    const cardImage = document.createElement("div");
    cardImage.classList.add("card__image");
    li.append(cardImage);
  
    const cardIcon = document.createElement("img");
    cardIcon.classList.add("card__icon");
    cardIcon.src = "./assets/icons/disc.svg";
    cardIcon.alt = "Music disc icon";
    cardImage.append(cardIcon);
  
    const cardText = document.createElement ("div");
    cardText.classList.add("card__text");
    li.append(cardText);
  
    const cardTitle = document.createElement("h4");
    cardTitle.classList.add("card__title");
    cardTitle.textContent = song.title;
    cardText.append(cardTitle);
  
    const cardArtist = document.createElement("p");
    cardArtist.classList.add("card__artist");
    cardArtist.textContent = "By" + " " + song.artist;
    cardText.append(cardArtist);
  
    const cardDuration = document.createElement("span");
    cardDuration.classList.add("card__duration");
    cardDuration.textContent = 
      (Math.floor(`${song.duration}`/60)) 
      + ":" + 
      (`${song.duration}` - (Math.floor(`${song.duration}`/60)) * 60);
    cardText.append(cardDuration);
  
    const cardButton = document.createElement("button");
    cardButton.type = "button";
    cardButton.setAttribute("aria-label", `Add ${song.title} to playlist`)
    cardButton.classList.add("card__button");
    li.append(cardButton);
  
    const buttonIcon = document.createElement("img");
    buttonIcon.src = "./assets/icons/circle-plus.svg";
    buttonIcon.alt = "add to playlist";
    cardButton.append(buttonIcon);

    cardButton.addEventListener("click", () => {
      plStore.addToPlaylist(song.id);
      renderPlaylist();
    })
  });
};

// FILTER, SORT AND SEARCH

const songFilterAndSort = () => {
  let filteredSongs = [...songs];

  if (genreFilter.value !== "All") {
    filteredSongs = filteredSongs.filter((song) => song.genre === genreFilter.value);
  }

  switch (sortBy.value) {
    case "title-a-z":
      filteredSongs.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "title-z-a":
      filteredSongs.sort((a, b) => b.title.localeCompare(a.title));
      break;
    case "artist-a-z":
      filteredSongs.sort((a, b) => a.artist.localeCompare(b.artist));
      break;
    case "artist-z-a":
      filteredSongs.sort((a, b) => b.artist.localeCompare(a.artist));
      break;
    case "duration-low-high":
      filteredSongs.sort((a, b) => a.duration - b.duration);
      break;
    case "duration-high-low":
      filteredSongs.sort((a, b) => b.duration - a.duration);
      break;
    default:
      break;
  }

  // SEARCH
  const searchSongs = () => {
    let searchTerm = searchInput.value
  
    if (searchTerm && searchTerm.trim().length > 0){
      searchTerm = searchTerm.trim().toLowerCase();
    }
      
    if (searchTerm !== filteredSongs.title || filteredSongs.artist){
      songsList.textContent = "No results found."
    } else {
      filteredSongs = filteredSongs.filter(
      ((song) => 
        song.title === searchTerm ||
        song.artist === searchTerm)
    )};
  }
  searchButton.addEventListener("click", searchSongs);

  return filteredSongs;
};

const updateSongs = () => {
  renderSongs(songFilterAndSort());
};

genreFilter.addEventListener("change", updateSongs);
sortBy.addEventListener("change", updateSongs);
searchButton.addEventListener("click", updateSongs);

updateSongs();

//RENDER PLAYLIST

const myPlaylist = document.querySelector(".playlist")

const renderPlaylist = () => {
  const playlistItems = plStore.getPlaylistDetails();
  myPlaylist.textContent = "";
  
  playlistItems.forEach((item) => {
    const listItem = document.createElement("li");
    listItem.classList.add("playlist__item");
    myPlaylist.append(listItem);
    
    const listImage = document.createElement("div");
    listImage.classList.add("list__image");
    listItem.append(listImage);

    const listIcon = document.createElement("img");
    listIcon.classList.add("list__icon")
    listIcon.src = "./assets/icons/note.svg";
    listIcon.alt = "music note icon";
    listImage.append(listIcon);

    const listTitleArtist = document.createElement("div");
    listTitleArtist.classList.add("list__details")
    listItem.append(listTitleArtist);

    const listTitle = document.createElement("h4");
    listTitle.classList.add("list__title");
    listTitle.textContent = `${item.song.title}`;
    
    const listArtist = document.createElement("p");
    listArtist.classList.add("list__artist");
    listArtist.textContent = "By" + " " + `${item.song.artist}`;

    listTitleArtist.append(listTitle, listArtist);

    const listDuration = document.createElement("div");
    listDuration.classList.add("list__duration")
    listItem.append(listDuration);

    const durationSpan = document.createElement("span");
    durationSpan.classList.add("duration");
    durationSpan.textContent = 
      (Math.floor(`${item.song.duration}`/60)) 
      + ":" + 
      (`${item.song.duration}` - (Math.floor(`${item.song.duration}`/60)) * 60);
    listDuration.append(durationSpan);
    
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.setAttribute("aria-label", `Remove song from playlist`);
    removeButton.classList.add("list__button");
    listItem.append(removeButton);
  
    const removebuttonIcon = document.createElement("img");
    removebuttonIcon.src = "./assets/icons/circle-x.svg";
    removebuttonIcon.alt = "remove from playlist";
    removeButton.append(removebuttonIcon);

    removeButton.addEventListener("click", () => {
      plStore.removeFromPlaylist(item.songId);
      renderPlaylist();
    });
  }); 
};

renderPlaylist();
