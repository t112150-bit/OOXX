import * as ui from './uiManager.js';
import * as ai from './aiPlayer.js';

let state = {};

/**
 * 開始一局新遊戲
 * @param {'pvp' | 'pve'} mode 遊戲模式
 * @param {number} size 棋盤大小
 */
export function startGame(mode, size) {
    state = {
        gameMode: mode,
        boardSize: size,
        board: Array(size).fill(null).map(() => Array(size).fill(null)),
        currentPlayer: 'X',
        isGameOver: false,
    };

    ui.createBoard(size, handleCellClick);
    ui.showMessage(`輪到玩家 ${state.currentPlayer}`);
}

function handleCellClick(row, col) {
    // 遊戲結束或格子已被佔用，則不執行任何操作
    if (state.isGameOver || state.board[row][col]) {
        return;
    }

    // 更新棋盤狀態
    state.board[row][col] = state.currentPlayer;
    ui.updateCell(row, col, state.currentPlayer);

    // 檢查勝負
    const winningLine = checkWin(row, col);
    if (winningLine) {
        state.isGameOver = true;
        ui.showMessage(`玩家 ${state.currentPlayer} 獲勝！`);
        ui.showEndGameUI(winningLine);
        return;
    }

    // 檢查平局
    if (checkDraw()) {
        state.isGameOver = true;
        ui.showMessage('平局！');
        ui.showEndGameUI();
        return;
    }

    // 切換玩家
    state.currentPlayer = state.currentPlayer === 'X' ? 'O' : 'X';
    ui.showMessage(`輪到玩家 ${state.currentPlayer}`);

    // 如果是 AI 模式且輪到 AI
    if (state.gameMode === 'pve' && state.currentPlayer === 'O') {
        // 使用 setTimeout 讓 AI 的動作看起來有延遲
        setTimeout(() => {
            const { row, col } = ai.makeMove(state.board, state.boardSize);
            handleCellClick(row, col);
        }, 500);
    }
}

function checkWin(row, col) {
    const player = state.currentPlayer;
    const size = state.boardSize;
    const board = state.board;

    // 檢查水平
    let win = true;
    for (let c = 0; c < size; c++) {
        if (board[row][c] !== player) win = false;
    }
    if (win) return Array.from({ length: size }, (_, c) => ({ row, col: c }));

    // 檢查垂直
    win = true;
    for (let r = 0; r < size; r++) {
        if (board[r][col] !== player) win = false;
    }
    if (win) return Array.from({ length: size }, (_, r) => ({ row: r, col }));

    // 檢查水平
    // 檢查對角線 (左上到右下)
    if (row === col) {
        win = true;
        for (let i = 0; i < size; i++) {
            if (board[i][i] !== player) win = false;
        }
        if (win) return Array.from({ length: size }, (_, i) => ({ row: i, col: i }));
    }

    // 檢查反對角線 (右上到左下)
    if (row + col === size - 1) {
        win = true;
        for (let i = 0; i < size; i++) {
            if (board[i][size - 1 - i] !== player) win = false;
        }
        if (win) return Array.from({ length: size }, (_, i) => ({ row: i, col: size - 1 - i }));
    }

    return null; // 沒有獲勝
}

function checkDraw() {
    return state.board.every(row => row.every(cell => cell !== null));
}