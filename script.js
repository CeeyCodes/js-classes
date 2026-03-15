let counts = 0;

function increase(){
    counts++;
    document.getElementById("counter").innerHTML = counts;
    counter.style.color = 'green';
}


function decrease(){
    counts--;
    document.getElementById("counter").innerHTML = counts;
    counter.style.color = 'red'
}

function reset(){
    counts=0;
    document.getElementById('counter').innerHTML = counts;
}

// Dark mode
function darkMode(){
    let dark = document.body;
    dark.classList.toggle('dark-mode')
}


// GREETING APP

const hour = new Date().getHours();

let greetings;
if (hour < 12) {
    greetings = 'Good Morining 🌅!';
} else if (hour < 18) {
    greetings = 'Good Afternoon 🌞!'
} else {
    greetings = 'Good Evening 🌚!';
}
document.getElementById('greeting').textContent = greetings;
// You can also replace the .texContent with .innerHTML
