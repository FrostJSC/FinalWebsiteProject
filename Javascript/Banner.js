//Need to add Search Bar Functionality
//Need to add link on animePage function
//Need to add link on mangaPage function
//Need to add link on helpPage function
//That should be all for what I have in it currently, aint gonna get this all done in time. focus on finishing main page then work on other things.

export function displayBanner() {

    const bannerContainer = document.getElementById("bannerContainer");

    bannerContainer.innerHTML = `
        <div class="banner">

            <div class="bannerLEVEL1">
                <a href="../index.html">
                    <h1>ANItracker</h1>
                </a>
                <div id="searchForm">
                    <input type="search" id="searchInput" placeholder="Search...">
                    <button type="button" id="searchInput">Search</button>
                </div>

            </div>

            <div class="bannerLEVEL2">

                <button id="nightModeButton">
                    Switch to Night Mode
                </button>

                <ul>
                    <li><button id ="animeButton">Anime</button></li>
                    <li><button id ="mangaButton">Manga</button></li>
                    <li><button id ="helpButton">Help</button></li>
                </ul>

            </div>

        </div>
    `;

    nightMode();
    animePage();
    mangaPage();
    helpPage();
}

function nightMode() {
    const nightModeButton = document.getElementById("nightModeButton");
    nightModeButton.addEventListener("click", function() {
        document.body.classList.toggle("nightMode");
    });
}

/*
Nightmode CSS just in case
.nightMode {
    --primaryDay-color: #121212;
    --textDay-color: white;
    --innerDay-color: #1e1e1e;
    --innerSecondaryDay-color: #292929;
    --button-color: #444444;
    --buttonBorder-color: white;
    --tabsButton-hoverColor: #555555;
    --inputHover-color: #666666;
}
*/

function animePage() {
    const animeButton = document.getElementById("animeButton");
    animeButton.addEventListener("click", function() {
        window.location.href = ""; /*Haven't amde yet*/
    })
}

function mangaPage() {
    const mangaButton = document.getElementById("mangaButton");
    mangaButton.addEventListener("click", function() {
        window.location.href = ""; /*Haven't amde yet*/
    })
}

function helpPage() {
    const helpButton = document.getElementById("helpButton");
    helpButton.addEventListener("click", function() {
        window.location.href = ""; /*Haven't amde yet*/
    })
}

//Rest of the Banner CSS, just in case
/*
:root {
  --primaryDay-color: darkred;
  --textDay-color: white;
  --innerDay-color:#242424;
  --innerSecondaryDay-color:#333333;
  --button-color: lightgray;
  --buttonBorder-color:black;
  --inputHover-color: white;
  --mainBody-font: "Brush Script MT", cursive;
}

.nightMode {
    --primaryDay-color: #121212;
    --textDay-color: white;
    --innerDay-color: #1e1e1e;
    --innerSecondaryDay-color: #292929;
    --button-color: #444444;
    --buttonBorder-color: white;
    --tabsButton-hoverColor: #555555;
    --inputHover-color: #666666;
}

body {
    background: var(--primaryDay-color);
    font-family: var(--mainBody-font);
}


#container {
    width: 100%;
    margin: 0 auto;
}


#inner {
    width: 90%;
    margin: 0 auto;
}



.banner {
    width: 100%;
    background-color: var(--innerDay-color);
    color: var(--textDay-color);
    border-radius: 10px;
    overflow: hidden;
}



.bannerLEVEL1 {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 25px;
    background-color: var(--innerSecondaryDay-color);
}

.bannerLEVEL1 form {
    display: flex;
    gap: 5px;
}


.bannerLEVEL1 input {
    padding: 10px;
    border-radius: 5px;
    border: none;
}
.bannerLEVEL1 button {
    padding: 10px 15px;
    cursor: pointer;
}

.bannerLEVEL2 {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 25px;
    background-color: #454545;
}


.bannerLEVEL2 p {
    margin: 0;
}


.bannerLEVEL2 button {
    padding: 10px 15px;
    cursor: pointer;
    border: none;
    border-radius: 5px;
}
.bannerLEVEL2 button:hover {
    background-color: darkred;
}
.bannerLEVEL2 li {
    display: inline;
    padding: 20px;
}

@media screen and (max-width: 768px) {
    .bannerLEVEL1 {
        flex-direction: column;
        gap: 1rem;
        padding: 1rem;
    }

    .bannerLEVEL1 form {
        width: 100%;
    }

    .bannerLEVEL1 input {
        min-width: 0;
        flex: 1;
    }

    .bannerLEVEL2 {
        flex-direction: column;
        gap: 1rem;
        padding: 1rem;
    }

    .bannerLEVEL2 ul {
        padding: 0;
        text-align: center;
    }

    .bannerLEVEL2 ul {
        padding: 0;
        text-align: center;
    }

    .bannerLEVEL2 li {
        display: inline-block;
        padding: 0.5rem;
    }
}
*/