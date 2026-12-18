import gameBoard from "../modules/gameBoard.js";

describe("Test game board factory", () => {

  const board_one = gameBoard();

  test("check if it is constructing the right board's object", () => {
    const expectedBoard = { ship: null, isHit: false};
    expect(board_one.board[0][0]).toEqual(expectedBoard);
  });

});
