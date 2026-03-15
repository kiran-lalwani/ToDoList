 let box = document.querySelector(".box");
 let save = document.querySelector("#save");
let reset = document.querySelector("#reset");
let right = document.querySelectorAll(".right");
let wrong = document.querySelectorAll(".wrong");
let inputs = document.querySelectorAll("input");

function button(){
   right.forEach(btn => {
    btn.addEventListener("click" , function() {
    btn.classList.add("done");
   });
   }); 
   wrong.forEach(btn => {
   btn.addEventListener("click" , function()  {
    btn.classList.add("fail");
   });
   });
}
button();

function saveReset() {
    save.addEventListener("click" ,() =>{
       console.log("content saved");
    })
    
    reset.addEventListener("click" ,() =>{
    inputs.forEach(input => {
    console.log("content reset");
    input.value="";
    right.forEach(btn => {
    btn.classList.remove("done");  
    })
    wrong.forEach(btn => {
    btn.classList.remove("fail");  
    })
    
    });
    });
}
saveReset();