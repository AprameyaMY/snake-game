const container=document.getElementById("gameContainer");
const scoreDisplay=document.getElementById("score");
const size=40;

let score=0;
let pixels=[];
let snake=[{x:10,y:2}];
let food=null;
let direction= {x:1,y:0};

function createGrid() {
    let idCounter = 1;

    for (let y=0;y<size;y++){
        let row=[];
        for (let x=0;x<size;x++){
            const cell =document.createElement("div");
            cell.classList.add("pixel");
            cell.id = "pixel_" +"_"+x+"_"+y+ "_" + idCounter;
            idCounter++;
            container.appendChild(cell)
            row.push(cell);
        }
        pixels.push(row);
    }

}
function re_createBoard(){
    for (let y=0;y<size;y++){
        for (let x=0;x<size;x++){
            pixels[y][x].className = "pixel";
        }
    }
    snake.forEach( s => {
        pixels[s.y][s.x].classList.add("snakeBodyPixel");
        });
    pixels[food.y][food.x].classList.add("food");
}
function foodPlace(){
    let foodX,foodY;
    do {
        foodX=Math.floor(Math.random()*size);
        foodY=Math.floor(Math.random()*size);
    }while (snake.some(s=>s.x===foodX && s.y===foodY));
    food={x:foodX,y:foodY}
}
function snakeMovement(){
    const head =snake[0];
    const newHead ={
        x:head.x+direction.x,y:head.y+direction.y
    };
    if (newHead.x<0 || newHead.x>=size || newHead.y <0 || newHead.y>=size){
        alert("Game Over! You hit the wall.");
        clearInterval(gameLoop);//what is clear interval
        return;
    }

    if (snake.some(s=>s.x === newHead.x && s.y ===newHead.y)){
        alert("Game Over !! You hit yourself  ")
        clearInterval(gameLoop);
        return;
    }
    snake.unshift(newHead);
    //food eaten?
    if(newHead.x === food.x && newHead.y=== food.y){
        score++;
        scoreDisplay.textContent=score;
        foodPlace();
    }else{
        snake.pop();
    }
    re_createBoard();
}
document.addEventListener("keydown",e=>{
    if(e.key==="ArrowUp" && direction.y !==1)direction ={x:0,y:-1};
    if(e.key==="ArrowDown" && direction.y !==-1)direction ={x:0,y:1};
    if(e.key==="ArrowLeft" && direction.x !==1)direction ={x:-1,y:0};
    if(e.key==="ArrowRight" && direction.x !==-1)direction ={x:1,y:0};    
});

createGrid();
foodPlace();
re_createBoard();

let gameLoop = setInterval(snakeMovement,100);
