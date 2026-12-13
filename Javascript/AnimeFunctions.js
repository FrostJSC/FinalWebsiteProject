import { anime } from "./AnimeInfo.js";
import { displayBanner } from "./Banner.js";

import { displayLeftSide } from "./LeftSideFunctions.js";
import { displayRightSide } from "./RightSideFunctions.js";

// Display the banner
displayBanner();

// Find the anime ID from the HTML title
const animeId = Number(document.querySelector("title").dataset.animeId);

// Find the corresponding anime
const currentAnime = anime.find(anime => anime.id === animeId);

// Display the left side
displayLeftSide(currentAnime);

// Display the right side
displayRightSide(currentAnime);