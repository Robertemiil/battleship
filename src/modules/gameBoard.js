
const gameBoard = () => {
    const board = Array.from({ length: 10 }, () =>
        Array.from({ length: 10 }, () => ({
            isHit: false,
            ship: null,
        }))
    );
    const ships =[]

    function receiveAttack(row, column) {
        
        if(board[row][column].isHit)return;
         
        board[row][column].isHit = true

        if(board[row][column].ship !==null) 
            board[row][column].ship.isHit();

    }

    function placeShip(ship, row, column, direction) {
        const coordinates = [];

        for (let i = 0; i < ship.length; i++) {
            const r = direction === "vertical" ? row + i : row;
            const c = direction === "horizontal" ? column + i : column;

            coordinates.push([r, c]);
        }

        const isValid = coordinates.every(([r, c]) =>
            r >= 0 &&
            r < 10 &&
            c >= 0 &&
            c < 10 &&
            board[r][c].ship === null
        );

        if (!isValid) return false;

        coordinates.forEach(([r, c]) => {
            board[r][c].ship = ship;
        });
        ships.push(ship)
        return true;
    }
    function allShipsSunk(){
    return ships.every((ship)=>ship.isSunk())
    
    }

    return {
        board,
        placeShip,
        receiveAttack,
        allShipsSunk
    };
};

export default gameBoard;

