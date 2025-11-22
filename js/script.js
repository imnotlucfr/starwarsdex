// Star Wars Dex - JavaScript functionality

document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');
    const characterContainer = document.getElementById('characterContainer');

    // SWAPI URL
    const SWAPI_BASE_URL = 'https://swapi.dev/api/people/';

    // Sample character images mapping (using placeholders since SWAPI doesn't provide images)
    const characterImages = {
        'luke skywalker': 'https://vignette.wikia.nocookie.net/starwars/images/2/20/LukeTLJ.jpg',
        'c-3po': 'https://vignette.wikia.nocookie.net/starwars/images/3/3f/C-3PO_TLJ.jpg',
        'r2-d2': 'https://vignette.wikia.nocookie.net/starwars/images/e/eb/ArtooTFA2-Fathead.png',
        'darth vader': 'https://vignette.wikia.nocookie.net/starwars/images/0/00/Darth_Vader.jpg',
        'leia organa': 'https://vignette.wikia.nocookie.net/starwars/images/f/fc/Leia_Organa_TLJ.png',
        'owen lars': 'https://vignette.wikia.nocookie.net/starwars/images/e/eb/OwenCardTrader.png',
        'beru whitesun lars': 'https://vignette.wikia.nocookie.net/starwars/images/c/cc/BeruCardTrader.png',
        'r5-d4': 'https://vignette.wikia.nocookie.net/starwars/images/c/cb/Red4_Small.jpg',
        'biggs darklighter': 'https://vignette.wikia.nocookie.net/starwars/images/6/61/Biggs_HS.png',
        'obi-wan kenobi': 'https://vignette.wikia.nocookie.net/starwars/images/4/4e/ObiWanHS-SWE.jpg',
        'anakin skywalker': 'https://vignette.wikia.nocookie.net/starwars/images/6/6e/Anakin_Skywalker_RotS.png',
        'wilhuff tarkin': 'https://vignette.wikia.nocookie.net/starwars/images/a/a2/Tarkin_by_Gary_Graham.jpg',
        'chewbacca': 'https://vignette.wikia.nocookie.net/starwars/images/4/48/Chewbacca_TLJ.png',
        'han solo': 'https://vignette.wikia.nocookie.net/starwars/images/e/e2/Han_Solo_Matt-Smith_SWCT.png',
        'greedo': 'https://vignette.wikia.nocookie.net/starwars/images/c/c3/Greedo_SWE.jpg',
        'jabba': 'https://vignette.wikia.nocookie.net/starwars/images/7/7f/Jabba_SWSB.png',
        'wedge antilles': 'https://vignette.wikia.nocookie.net/starwars/images/9/92/Wedge_Greyscale.jpg',
        'jek tono porkins': 'https://vignette.wikia.nocookie.net/starwars/images/e/eb/JekPorkins-HoH.png',
        'yoda': 'https://vignette.wikia.nocookie.net/starwars/images/d/d6/Yoda_Swsb.png',
        'palpatine': 'https://vignette.wikia.nocookie.net/starwars/images/d/d8/Emperor_Sidious.png',
        'boba fett': 'https://vignette.wikia.nocookie.net/starwars/images/2/22/Boba_Fett_SWSB.png',
        'lando calrissian': 'https://vignette.wikia.nocookie.net/starwars/images/5/5a/Lando_SWCC_2018.jpg',
        'ackbar': 'https://vignette.wikia.nocookie.net/starwars/images/6/60/Ackbar_HS.png',
        'mon mothma': 'https://vignette.wikia.nocookie.net/starwars/images/9/9b/MonMothma-DB.png',
        'shmi skywalker': 'https://vignette.wikia.nocookie.net/starwars/images/8/85/ShmiSkywalker-SWE.jpg',
        'quigon jinn': 'https://vignette.wikia.nocookie.net/starwars/images/9/9c/QuigonJinn-SWE.jpg',
        'jar jar binks': 'https://vignette.wikia.nocookie.net/starwars/images/d/d2/Jar_Jar_Binks.png',
        'padmé amidala': 'https://vignette.wikia.nocookie.net/starwars/images/9/94/Padme_Sidamo.png',
        'mace windu': 'https://vignette.wikia.nocookie.net/starwars/images/5/56/Mace_Sidamo.jpg',
        'ki-adi-mundi': 'https://vignette.wikia.nocookie.net/starwars/images/4/40/KiAdiMundi-SWE.jpg',
        'kit fisto': 'https://vignette.wikia.nocookie.net/starwars/images/f/f0/KitFisto-SWE.jpg',
        'poggle the lesser': 'https://vignette.wikia.nocookie.net/starwars/images/4/49/Poggle_the_Lesser_SWE.jpg',
        'bail prestor organa': 'https://vignette.wikia.nocookie.net/starwars/images/0/0a/Bail_Organa_SWE.jpg',
        'jocasta nu': 'https://vignette.wikia.nocookie.net/starwars/images/4/4e/Jocasta_Nu_TPM.png',
        'jarik janson': 'https://vignette.wikia.nocookie.net/starwars/images/7/7d/Jarik-Janson_TLJ_Fathead.png',
        'roos tant': 'https://vignette.wikia.nocookie.net/starwars/images/5/55/Roos_Tant.png',
        'finn': 'https://vignette.wikia.nocookie.net/starwars/images/5/53/Finn_TFA.png',
        'rey': 'https://vignette.wikia.nocookie.net/starwars/images/4/40/Rey_TFA.png',
        'poe dameron': 'https://vignette.wikia.nocookie.net/starwars/images/4/4e/Poe_Dameron_TFA.png',
        'kylo ren': 'https://vignette.wikia.nocookie.net/starwars/images/3/38/Kylo_Ren_TFA.png'
    };

    // Handle search button click
    searchButton.addEventListener('click', performSearch);

    // Handle Enter key in search input
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Function to perform the character search
    function performSearch() {
        const searchTerm = searchInput.value.trim().toLowerCase();

        if (!searchTerm) {
            showMessage('Please enter a character name');
            return;
        }

        // Show loading message
        showLoading();

        // Fetch character data from SWAPI
        fetch(`${SWAPI_BASE_URL}?search=${encodeURIComponent(searchTerm)}`)
            .then(response => response.json())
            .then(data => {
                displayCharacters(data.results);
            })
            .catch(error => {
                console.error('Error fetching data:', error);
                showMessage('Error fetching character data. Please try again.');
            });
    }

    // Function to display characters
    function displayCharacters(characters) {
        characterContainer.innerHTML = '';

        if (characters.length === 0) {
            showMessage('No characters found. Try a different search term.');
            return;
        }

        characters.forEach(character => {
            const characterCard = createCharacterCard(character);
            characterContainer.appendChild(characterCard);
        });
    }

    // Function to create a character card
    function createCharacterCard(character) {
        const card = document.createElement('div');
        card.className = 'col-lg-4 col-md-6 col-sm-12 mb-4';

        // Determine image URL
        const characterName = character.name.toLowerCase();
        const imageUrl = characterImages[characterName] || 'https://via.placeholder.com/300x300/000/ffd700?text=No+Image';

        // Format the card HTML
        card.innerHTML = `
            <div class="character-card">
                <img src="${imageUrl}" class="character-image" alt="${character.name}">
                <div class="character-info">
                    <h3>${character.name}</h3>
                    <div class="character-details">
                        <p><strong>Height:</strong> ${character.height} cm</p>
                        <p><strong>Mass:</strong> ${character.mass} kg</p>
                        <p><strong>Birth Year:</strong> ${character.birth_year}</p>
                        <p><strong>Gender:</strong> ${character.gender}</p>
                        <p><strong>Eye Color:</strong> ${character.eye_color}</p>
                        <p><strong>Hair Color:</strong> ${character.hair_color}</p>
                        <p><strong>Skin Color:</strong> ${character.skin_color}</p>
                        <p><strong>Homeworld:</strong> <span class="homeworld-data" data-url="${character.homeworld}">Loading...</span></p>
                        <p><strong>Species:</strong> <span class="species-data" data-urls="${character.species.join(',')}">Loading...</span></p>
                    </div>
                </div>
            </div>
        `;

        // Fetch and update homeworld name after creating the card
        updateHomeworldName(card, character.homeworld);

        // Fetch and update species name after creating the card
        updateSpeciesName(card, character.species);

        return card;
    }

    // Function to get species name from URL
    function getSpeciesName(speciesUrls) {
        if (!speciesUrls || speciesUrls.length === 0) {
            return 'N/A';
        }

        // For simplicity, we'll return the species URL for now
        // In a more complete implementation, we would fetch each species URL
        return speciesUrls.length > 0 ? 'Species data' : 'N/A';
    }

    // Function to show loading message
    function showLoading() {
        characterContainer.innerHTML = `
            <div class="col-12 text-center">
                <div class="loading"></div>
                <span>Searching for characters...</span>
            </div>
        `;
    }

    // Function to show a message
    function showMessage(message) {
        characterContainer.innerHTML = `
            <div class="col-12 text-center">
                <p class="no-results">${message}</p>
            </div>
        `;
    }

    // Function to fetch homeworld name
    async function fetchHomeworldName(homeworldUrl) {
        try {
            const response = await fetch(homeworldUrl);
            const homeworldData = await response.json();
            return homeworldData.name;
        } catch (error) {
            console.error('Error fetching homeworld:', error);
            return 'Unknown';
        }
    }

    // Update homeworld name in the card
    async function updateHomeworldName(card, homeworldUrl) {
        try {
            const response = await fetch(homeworldUrl);
            const homeworldData = await response.json();
            const homeworldElement = card.querySelector('.homeworld-data');
            if (homeworldElement) {
                homeworldElement.textContent = homeworldData.name;
            }
        } catch (error) {
            console.error('Error updating homeworld name:', error);
            const homeworldElement = card.querySelector('.homeworld-data');
            if (homeworldElement) {
                homeworldElement.textContent = 'Unknown';
            }
        }
    }

    // Update species name in the card
    async function updateSpeciesName(card, speciesUrls) {
        const speciesElement = card.querySelector('.species-data');

        if (!speciesUrls || speciesUrls.length === 0) {
            speciesElement.textContent = 'Human';
            return;
        }

        try {
            // Fetch the first species name (for simplicity)
            const response = await fetch(speciesUrls[0]);
            const speciesData = await response.json();
            speciesElement.textContent = speciesData.name;
        } catch (error) {
            console.error('Error updating species name:', error);
            speciesElement.textContent = 'Unknown';
        }
    }
});