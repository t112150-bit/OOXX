/**
 * AI 決定下一步棋
 * @param {Array<Array<string|null>>} board 當前棋盤狀態
 * @param {number} size 棋盤大小
 * @returns {{row: number, col: number}} AI 決定的位置
 */
export function makeMove(board, size) {
    const availableMoves = [];
    for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {
            if (!board[row][col]) {
                availableMoves.push({ row, col });
            }
        }
    }

    // 簡易 AI：從可下的位置中隨機選擇一個
    if (availableMoves.length > 0) {
        const randomIndex = Math.floor(Math.random() * availableMoves.length);
        return availableMoves[randomIndex];
    }
}