import { createAnimatedWater } from "../assetts/water.js"

const initGame =(()=>{
    const body = document.querySelector('body')
    
    const header = document.createElement('header')
    header.classList.add('header')
    body.appendChild(header)
    
    const gameContainer = document.createElement('div')
    gameContainer.classList.add('gameContainer', 'hide')
    body.appendChild(gameContainer)
    gameContainer.appendChild(createAnimatedWater())

    const title = document.createElement('div')
    title.classList.add('title','bitcount-grid-double') 
    title.textContent = 'Battleship'
    header.appendChild(title)

    const startBtn =  document.createElement('button')
    startBtn.classList.add('startBtn','bitcount-grid-double')
    startBtn.textContent = 'START'
    body.appendChild(startBtn)
    
    startBtn.addEventListener("click",(e)=>{
       e.preventDefault();
       gameContainer.classList.remove('hide')
       startBtn.classList.add('hide')
       title.classList.add('hide');
       header.classList.add('hide');
    })


})()
export default initGame