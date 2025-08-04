const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const scoreDisplay = document.getElementById('score');
const finalScoreDisplay = document.getElementById('final-score');
const startScreen = document.getElementById('start-screen');
const gameOverScreen = document.getElementById('game-over-screen');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');

let score = 0;
let loop;
let gameRunning = false;
let passedPipe = false; // 🔹 controle para não contar várias vezes o mesmo tubo

// Função de pulo
const jump = () => {
    if (!gameRunning) return;

    mario.classList.remove('jump');
    void mario.offsetWidth; // força o navegador a recalcular
    mario.classList.add('jump');

    setTimeout(() => {
        mario.classList.remove('jump');
    }, 500);
};

// Função para iniciar ou reiniciar o jogo
const startGame = () => {
    startScreen.style.display = 'none';
    gameOverScreen.style.display = 'none';

    score = 0;
    scoreDisplay.textContent = score;
    gameRunning = true;
    passedPipe = false;

    mario.src = './img/mario.gif';
    mario.style.width = '150px';
    mario.style.marginLeft = '0px';
    mario.style.bottom = '0';
    mario.style.animation = '';
    mario.classList.remove('jump');

    pipe.style.left = '';
    pipe.style.animation = 'pipe-animation 1.5s infinite linear';

    clearInterval(loop);

    loop = setInterval(() => {
        const pipePosition = pipe.offsetLeft;
        const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');

        // Colisão
        if (pipePosition <= 120 && pipePosition > 0 && marioPosition < 80) {
            endGame(pipePosition, marioPosition);
        }

        // 🔹 Detecta se o Mario passou o tubo e soma ponto
        if (pipePosition < -50) { // tubo saiu da tela
            if (!passedPipe) {
                score++;
                scoreDisplay.textContent = score;
                passedPipe = true;
            }
        }

        // 🔹 Quando o tubo volta para a direita, reseta controle
        if (pipePosition > 400) {
            passedPipe = false;
        }
    }, 10);
};

// Função para encerrar o jogo
const endGame = (pipePosition, marioPosition) => {
    gameRunning = false;
    clearInterval(loop);

    pipe.style.animation = 'none';
    pipe.style.left = `${pipePosition}px`;

    mario.style.animation = 'none';
    mario.style.bottom = `${marioPosition}px`;
    mario.src = './img/game-over.png';
    mario.style.width = '75px';
    mario.style.marginLeft = '30px';

    finalScoreDisplay.textContent = score;

    setTimeout(() => {
        gameOverScreen.style.display = 'flex';
    }, 800);
};

// Eventos de controle
document.addEventListener('keydown', jump);
document.addEventListener('touchstart', jump);
startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);

