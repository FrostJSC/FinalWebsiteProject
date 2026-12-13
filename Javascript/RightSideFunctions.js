export function displayRightSide(currentAnime) {

    // Get all tab buttons
    const tabButtons = document.querySelectorAll(".tablinks");
    // Get all tab contents
    const tabContents = document.querySelectorAll(".tabcontent");


    /* TAB FUNCTIONALITY */
    function openTab(tabName) {

        // Hide all tab contents
        tabContents.forEach(tab => {
            tab.style.display = "none";
        });

        // Remove active class from all buttons
        tabButtons.forEach(button => {
            button.classList.remove("active");
        });

        // Display selected tab
        const selectedTab = document.getElementById(tabName);

        if (selectedTab) {
            selectedTab.style.display = "block";
        }

        // Highlight selected button
        const selectedButton = document.querySelector(
            `.tablinks[data-tab="${tabName}"]`
        );

        if (selectedButton) {
            selectedButton.classList.add("active");
        }

    }


    // Add event listeners to tab buttons
    tabButtons.forEach(button => {

        button.addEventListener("click", function() {

            const tabName = this.dataset.tab;

            openTab(tabName);

        });

    });


    // Get tab display elements
    const detailsDisplay = document.getElementById("Details");
    const charactersDisplay = document.getElementById("Characters");
    const statsDisplay = document.getElementById("Stats");
    const recommendationsDisplay = document.getElementById("Recommendations");

    /* DETAILS TAB */
    function fillDetails() {
        detailsDisplay.innerHTML = `
            <div id="detailsContainer" class="tabButtonContainers">
                <div class="animeTitle">
                    <h2>${currentAnime.name}</h2>
                    <p>${currentAnime.description}</p>
                </div>
                <div class="animeVideo">${currentAnime.vid}</div>
            </div>
        `;
    }


    /* CHARACTERS TAB */
    function fillCharacters() {

        charactersDisplay.innerHTML = `
            <div id="charactersContainer">
                <p>Not able to finish in time</p>
            </div>`;
    }

    /* STATS TAB */
    function fillStats() {
        statsDisplay.innerHTML = `
            <div id="statsContainer">
                <p>Not able to finish in time</p>
            </div>`;
    }

    /* RECOMMENDATIONS TAB */
    function fillRecommendations() {
        recommendationsDisplay.innerHTML = `
            <div id="recommendationsContainer">
                <p>Not able to finish in time</p>
            </div>`;
    }


    // Fill all tabs
    fillDetails();
    fillCharacters();
    fillStats();
    fillRecommendations();


    // Open Details by default
    openTab("Details");

}