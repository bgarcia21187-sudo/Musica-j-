document.getElementById("lean").addEventListener("click",function(){
    let canço = new Audio("./Lean On.mp3")
    canço.play();
})

document.getElementById("Play").addEventListener("click",function(){
    let canço = new Audio("./Play hard.mp3")
    canço.play();
})
document.getElementById("part1").addEventListener("click",function(){
    let canço = new Audio("./Play part 1.mp3")
    canço.play();
})

document.getElementById("Cheer").addEventListener("click",function(){
    let canço = new Audio("./Cheerlader.mp3")
    canço.play();
})

document.addEventListener("keydown",function(e){
if(e.key == "a"){

    let so = new Audio("efecto 1")
    so.play();

}
if(e.key == "s"){
    let so = new Audio("efecto 2");
    so.play();



}

if(e.key == "d"){
    let so = new Audio("efecto 3");
    so.play();



}
if(e.key == "f"){
    let so = new Audio();
    so.play();



}
if(e.key == "g"){
    let so = new Audio();
    so.play();



}
if(e.key == "h"){
    let so = new Audio();
    so.play();


}



})