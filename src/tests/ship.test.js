import ship from "../modules/ship.js";



test('check my ship methods',()=>{
    const ship_test = ship();
    expect(ship_test.toHit()).toEqual(1)
    expect(ship_test.isSunk()).toEqual(false)
    ship_test.toHit()
    ship_test.toHit()
    expect(ship_test.isSunk()).toEqual(true)
    
})