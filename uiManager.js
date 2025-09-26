const menuScreen = document.getElementById('menu-screen');
const gameScreen = document.getElementById('game-screen');
const playAgainBtn = document.getElementById('play-again-btn');
const backToMenuBtn = document.getElementById('back-to-menu-btn');
const boardContainer = document.getElementById('board-container');
const messageArea = document.getElementById('message-area');

/**
 * 顯示指定的畫面 (menu 或 game)
 * @param {'menu' | 'game'} screenName 
 */
export function showScreen(screenName) {
    if (screenName === 'menu') {
        menuScreen.classList.remove('d-none');
        gameScreen.classList.add('d-none');
        playAgainBtn.classList.add('d-none');
        backToMenuBtn.classList.remove('d-none');
    } else {
        menuScreen.classList.add('d-none');
        gameScreen.classList.remove('d-none');
        playAgainBtn.classList.add('d-none');
        backToMenuBtn.classList.remove('d-none');
    }
}

/**
 * 根據尺寸動態生成棋盤
 * @param {number} size 棋盤大小
 * @param {function} onCellClick 點擊棋盤格時的回呼函式
 */
export function createBoard(size, onCellClick) {
    // 使用 replaceChildren 替代 innerHTML = '' 可以更安全地移除所有子節點及其事件監聽器
    boardContainer.replaceChildren();
    boardContainer.style.gridTemplateColumns = `repeat(${size}, 1fr)`;

    for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            // 將事件監聽器綁定到父容器，利用事件委派來處理
            // 這樣在重建棋盤時就不需要擔心舊的監聽器殘留
            // 但為了簡單起見，我們暫時維持原狀，replaceChildren 已經解決了主要問題
             cell.dataset.row = row;
             cell.dataset.col = col;
             cell.addEventListener('click', () => onCellClick(row, col));
            boardContainer.appendChild(cell);
        }
    }
}

/**
 * 更新指定棋盤格的內容
 * @param {number} row 
 * @param {number} col 
 * @param {'X' | 'O'} player 
 */
export function updateCell(row, col, player) {
    const cell = boardContainer.querySelector(`[data-row='${row}'][data-col='${col}']`);
    if (cell) {
        cell.textContent = player;
        cell.classList.add(player);
    }
}

/**
 * 顯示訊息
 * @param {string} message 
 */
export function showMessage(message) {
    messageArea.textContent = message;
}

/**
 * 顯示遊戲結束的畫面元素
 * @param {Array<{row: number, col: number}>} winningLine 獲勝的格子座標
 */
export function showEndGameUI(winningLine = []) {
    playAgainBtn.classList.remove('d-none');
    winningLine.forEach(({ row, col }) => {
        boardContainer.querySelector(`[data-row='${row}'][data-col='${col}']`)?.classList.add('win');
    });
}