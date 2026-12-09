const games_container = document.getElementById('games_container');

const games = []; 

function displayGames(games) {
    for (game of games) {
        makeACard(game);
    }
}

function makeACard(game) {
    card_container = document.createElement('div');
    card_container.class = "card_container";
    card_container.id = game.id;
    
    game_name = document.createElement('h1');
    game_description = document.createElement('p');
    play_button = document.createElement('input');

    game_name.text = game.name;
    game_description.text = game.description;
    games_container.append(card_container);
}