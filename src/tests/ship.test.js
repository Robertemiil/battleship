import ship from "../modules/ship.js";



test('check my object properties',()=>{
    const ship_test = ship();
    expect(ship_test.hit).toEqual(0)
    expect(ship_test.length).toEqual(3)
    expect(ship_test.sunk).toEqual(false)
})