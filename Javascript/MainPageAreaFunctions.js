import { anime } from "./AnimeInfo.js";

export function displayMainContent() {
    const mainDisplay = document.getElementById("mainAreaContainer");

    mainDisplay.innerHTML = `
        <div id="topBar">
            <div id="demographicDisplays">
                <h2>Shounen Anime</h2>
                <div id="shounenDisplay" class="animeGrid"></div>
                <h2>Seinen Anime</h2>
                <div id="seinenDisplay" class="animeGrid"></div>
            </div>
        </div>
    `


const shounenDisplay = document.getElementById("shounenDisplay");

const shounenAnime = anime.filter(anime => anime.demographic === "Shounen").slice(0, 6);

shounenAnime.forEach(anime => {
    shounenDisplay.innerHTML += `
        <div class="animeCard">
        <a href= ${anime.link}>
            ${anime.img}
            <h3>${anime.name}</h3>
            </a>
        </div>
    `;
});

const seinenDisplay = document.getElementById("seinenDisplay");

const seinenAnime = anime.filter(anime => anime.demographic === "Seinen").slice(0, 6);

seinenAnime.forEach(anime => {
    seinenDisplay.innerHTML += `
        <div class="animeCard">
        <a href= ${anime.link}>
            ${anime.img}
            <h3>${anime.name}</h3>
            </a>
        </div>
    `;
});
}