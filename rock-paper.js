let score = JSON.parse(localStorage.getItem('score')) || {
    wins: 0,
    losses: 0,
    ties: 0
};

let autoPlayInterval = null;
let autoPlaySpeed = 1000;

updateScore();

// Speed slider listener
document.getElementById('speedSlider').addEventListener('input', function(e) {
    autoPlaySpeed = parseInt(e.target.value);
    document.getElementById('speedDisplay').innerText = (autoPlaySpeed / 1000).toFixed(1) + 's';
    
    // Restart autoplay with new speed if it's running
    if (autoPlayInterval) {
        stopAutoPlay();
        startAutoPlay();
    }
});

function Playgame(playerMove) {
    const compMove = PickCompMove();
    let result = '';

    if (playerMove === compMove) {
        result = 'Tie!';
    } else if (
        (playerMove === 'Rock' && compMove === 'Scissor') ||
        (playerMove === 'Paper' && compMove === 'Rock') ||
        (playerMove === 'Scissor' && compMove === 'Paper')
    ) {
        result = 'You Win!';
    } else {
        result = 'You Lose!';
    }

    if (result === 'You Win!') score.wins++;
    else if (result === 'You Lose!') score.losses++;
    else score.ties++;

    localStorage.setItem('score', JSON.stringify(score));

    updateScore();
    document.querySelector('.result').innerHTML = result;
    document.querySelector('.js-move').innerHTML = 
        `You chose <b>${playerMove}</b> &nbsp; | &nbsp; Computer chose <b>${compMove}</b>`;
}

function updateScore() {
    document.querySelector('.js-score').innerHTML =
        `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
}

function PickCompMove() {
    const num = Math.random();
    if (num < 1/3) return 'Rock';
    else if (num < 2/3) return 'Paper';
    else return 'Scissor';
}

function resetScore() {
    score = { wins: 0, losses: 0, ties: 0 };
    localStorage.removeItem('score');
    updateScore();
    document.querySelector('.result').innerHTML = '';
    document.querySelector('.js-move').innerHTML = '';
}

function toggleAutoPlay() {
    if (autoPlayInterval) {
        stopAutoPlay();
    } else {
        startAutoPlay();
    }
}

function startAutoPlay() {
    const moves = ['Rock', 'Paper', 'Scissor'];
    const buttons = [
        document.getElementById('rockBtn'),
        document.getElementById('paperBtn'),
        document.getElementById('scissorBtn')
    ];
    
    // Disable manual buttons
    buttons.forEach(btn => btn.disabled = true);
    
    // Update button text
    document.getElementById('autoplayBtn').innerText = 'Stop Auto-Play';
    document.getElementById('autoplayBtn').classList.add('active');
    
    // Start auto-playing
    autoPlayInterval = setInterval(() => {
        const randomMove = moves[Math.floor(Math.random() * 3)];
        Playgame(randomMove);
    }, autoPlaySpeed);
}

function stopAutoPlay() {
    clearInterval(autoPlayInterval);
    autoPlayInterval = null;
    
    const buttons = [
        document.getElementById('rockBtn'),
        document.getElementById('paperBtn'),
        document.getElementById('scissorBtn')
    ];
    
    // Re-enable manual buttons
    buttons.forEach(btn => btn.disabled = false);
    
    // Update button text
    document.getElementById('autoplayBtn').innerText = 'Start Auto-Play';
    document.getElementById('autoplayBtn').classList.remove('active');
}