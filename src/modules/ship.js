const ship=(length = 3)=>{
    let hit = 0;
    function toHit(){
        hit++;
        return hit;
    }
    function isSunk(){
        if(hit>=length)return true;
        return false
    }
    return{
         toHit, isSunk, length, 
    }
}
export default ship;