import gameBoard from "../modules/gameBoard.js";

describe("Test game board factory", () => {

    let board_one;

    beforeEach(() => {
        board_one = gameBoard();
    });

    test("constructs a 10x10 board", () => {
        expect(board_one.board).toHaveLength(10);

        board_one.board.forEach(row => {
            expect(row).toHaveLength(10);
        });
    });

  test("check if it is constructing the right board's object", () => {
    const expectedBoard = { ship: null, isHit: false};
    expect(board_one.board[0][0]).toEqual(expectedBoard);
  });

});
