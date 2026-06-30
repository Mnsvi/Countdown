let button = document.querySelector(".click button");
let op = document.querySelector(".output h1");
let hero = document.querySelector(".hero");
let count = 10 ;
button.addEventListener("click", ()=>{
    let myFunc = setInterval(()=>{
        op.textContent = `${count--}`;
        if(count == -1){
            clearInterval(myFunc);
            myFunc = null;
            count = 10;
            hero.style.transition = "all 1.5s ease";
            hero.style.backgroundColor = "antiquewhite"  ;
        }
    },1000);
    
})