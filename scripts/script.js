const body = document.querySelector('body');
const main = document.getElementsByClassName('main');
const explore_btn = document.getElementById('explore_btn');

const input_values = [{name:'entertainment', action: 'location.href="../pages/entertainment"'},
    {name:'study', action: 'location.href="../pages/study"'}, 
    {name:'build', action:'location.href="../pages/build'},
]

function show_pick() {
    main.replaceChildren();

    const header = document.createElement('h1');
    const btns = document.createElement('div');

    for (input of input_values) {
        
    }
}

explore_btn.addEventListener('click', () => {

})