import { startGame } from './gameManager.js';
import { showScreen } from './uiManager.js';

document.addEventListener('DOMContentLoaded', () => {
    const startGameBtn = document.getElementById('start-game-btn');
    const backToMenuBtn = document.getElementById('back-to-menu-btn');
    const playAgainBtn = document.getElementById('play-again-btn');
    const gameModeSelect = document.getElementById('game-mode');
    const boardSizeSelect = document.getElementById('board-size');

    let lastSettings = { mode: 'pvp', size: 3 };
    // 監聽開始遊戲按鈕
    startGameBtn.addEventListener('click', () => {
        const mode = gameModeSelect.value;
        const size = parseInt(boardSizeSelect.value, 10);
        
        showScreen('game');
        startGame(mode, size);
        lastSettings = { mode, size };
    });

    // 監聽回到主選單按鈕
    backToMenuBtn.addEventListener('click', () => {
        showScreen('menu');
    });

    // 監聽重新開始按鈕
    playAgainBtn.addEventListener('click', () => {
        // 使用上一局的設定重新開始
        startGame(lastSettings.mode, lastSettings.size);
    });

    // 初始顯示主選單
    showScreen('menu');
});