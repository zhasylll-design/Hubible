const body = document.querySelector('body');
const main = document.querySelector('.main');
const explore_btn = document.getElementById('explore_btn');

const input_values = [
    {id:0, name:'entertainment', location: '../pages/entertainment.html'},
    {id:1, name:'study', location: '../pages/study.html'}, 
    {id:2, name:'build', action:'../pages/build.html'},
]

function show_pick() {
    main.replaceChildren();

    main.style.color = 'var(--main_color)';
    main.style.display = 'grid';
    main.style.gridTemplateColumns = '1fr';
    main.style.gridTemplateRows = '1fr 1fr';
    main.style.justifyContent = 'center';
    main.style.alignItems = 'center';
    main.style.textAlign = 'center';

    const header = document.createElement('h1');
    const btns = document.createElement('div');

    header.textContent = 'Pick a theme for today!';

    btns.style.display = 'grid';
    btns.style.gridTemplateColumns = '1fr 1fr 1fr';
    btns.style.gridTemplateRows = '1fr';
    btns.style.gap = '10px';

    for (item of input_values) {
        const input = document.createElement('input');
        input.value = item.name;
        input.type = "button";
        input.className = item.id

        console.log(input.className);
        input.addEventListener('click', (e) => { 
            console.log(e);
            window.location.href = `${input_values[Number(e.buttons)].location}`;
        });

        input.style.height = '100px';
        input.style.fontSize = '24px';
        input.style.backgroundColor = 'var(--main_color)';
        input.style.border = 0;
        input.style.borderRadius = '15px';
        input.style.cursor = 'pointer';

        btns.appendChild(input);
    }

    main.append(header, btns);
}

explore_btn.addEventListener('click', () => {show_pick()});