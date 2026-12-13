export function displayLeftSide(currentAnime) {

    const nameDisplay = document.getElementById("showNameDisplay");
    const imageDisplay = document.getElementById("showimage");
    const Image = currentAnime.img;
    
    nameDisplay.textContent = currentAnime.name;
    imageDisplay.innerHTML = Image;

    displayGeneralInfo(currentAnime);

    handleWatchlistForms();

}
function displayform() {
    const formDisplay = document.getElementById("formArea");

    formDisplay.innerHTML = `
        <form method="post" id="submitForm">

            <p>
                <label for="watchStatus">Status:</label>
                <select name="watchStatus" id="watchStatus">
                    <option value="planToWatch">Plan to Watch</option>
                    <option value="watching">Watching</option>
                    <option value="dropped">Dropped</option>
                    <option value="completed">Completed</option>
                </select>
            </p>

            <p>
                <label for="showRating">Rating:</label>
                <select name="showRating" id="showRating">
                    <option value="prompt">Select a Rating</option>
                    <option value="1">1 ★ Appalling</option>
                    <option value="2">2 ★ Horrible</option>
                    <option value="3">3 ★ Very Bad</option>
                    <option value="4">4 ★ Bad</option>
                    <option value="5">5 ★ Average</option>
                    <option value="6">6 ★ Fine</option>
                    <option value="7">7 ★ Good</option>
                    <option value="8">8 ★ Great</option>
                    <option value="9">9 ★ Amazing</option>
                    <option value="10">10 ★ Perfect</option>
                </select>
            </p>

            <button type="submit" name="action" value="add">
                Submit Info
            </button>

            <button type="submit" name="action" value="remove">
                Remove from List
            </button>

        </form>
    `;
}

displayform();

/* DISPLAY GENERAL INFORMATION */

function displayGeneralInfo(currentAnime) {

    const generalInfo = document.getElementById("generalInfo");

    const info = {
        "Type": currentAnime.type,
        "Episodes": currentAnime.episodeCount,
        "Aired": currentAnime.aired,
        "Studio": currentAnime.studio,
        "Demographic": currentAnime.demographic,
        "Rating": currentAnime.rating,
        "Genres": currentAnime.genre?.join(", ") ?? "Unknown"
    };

    generalInfo.innerHTML = `
        <h2>Alternative Titles</h2>

        <p>${currentAnime.japaneseName ?? "Unknown"}</p>

        <h2>General Info</h2>

        <div class="generalInfoList">

            ${Object.entries(info).map(([label, value]) => `
                <p>
                    <strong>${label}:</strong> ${value ?? "Unknown"}
                </p>
            `).join("")}

        </div>
    `;
}


/* WATCHLIST FORM FUNCTIONALITY */

function handleWatchlistForms() {

    const submitForm = document.getElementById("submitForm");

    submitForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const action = event.submitter.value;

        if (action === "add") {

            const status = document.getElementById("watchStatus").value;
            const rating = document.getElementById("showRating").value;

            console.log(status)
            console.log(rating)
            // Add watchlist functionality here later

        }

        else if (action === "remove") {

        }

    });
}