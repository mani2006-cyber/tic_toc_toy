let boxes = document.querySelectorAll(".box");

let msg = document.querySelector(".message");

let but = document.querySelector(".but");

let mss = document.querySelector("#txt");

let container = document.querySelector(".container");

let turn0="O";

let count = 0;

container.classList.remove("con");

let arr = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7]
            ,[2,5,8],[0,4,8],[2,4,6]];
boxes.forEach((box) =>{
        box.addEventListener('click',()=> {
                console.log(turn0);
                count++;
                console.log(count);
                box.innerText=turn0;
                box.disabled = true;
                box.style.pointerEvents = "none"; 
               
               checkwinner();
               chance();
              
     });
     
})

let message = () =>{
    txt.innerText="congrats , " + turn0 + " won the game";
}


let chance = () => {
    turn0 = (turn0 === "O") ? "X" : "O";  // Toggle turn
};

let checkwinner = () =>{

        for( let win of arr){

            
            
            let pos1 = boxes[win[0]].innerText;
            let pos2 = boxes[win[1]].innerText;
            let pos3 = boxes[win[2]].innerText;
            console.log(count);
            if(pos1 != "" && pos2 !="" && pos3 != ""){
                if(pos1===pos2 && pos3===pos2){
                        console.log("winner is",turn0);
                        disable();
                      getmsg();

                }else{
                    if(count==9){
                    msg.innerText="match was draw";
                    msg.classList.remove("hide");
                    container.classList.add("con");
                    disable();}
                }
            }
            
        }

};
let getmsg = () =>{
    message();
    msg.classList.remove("hide");
    container.classList.add("con");

}

let disable = () =>{

    boxes.forEach((box) => {
        box.disabled = true;
        box.style.pointerEvents = "none"; 
        
    });

}

let fornew = () =>{
    boxes.forEach((box)=>{
        box.innerText="";
        box.style.pointerEvents = "auto";
        
        box.disabled = false;
       
    })
}

const reset = () => {
    console.log("buttun clicked");
    turn0='O';
    count=0;
    container.classList.remove("con");
    fornew();
    msg.classList.add("hide");
}

but.addEventListener("click",reset);