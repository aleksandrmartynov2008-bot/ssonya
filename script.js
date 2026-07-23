function showMenu(){

    const menu = document.getElementById("menu");
    const button = document.querySelector(".start-btn");

    if(menu){
        menu.style.display = "block";
    }

    if(button){
        button.style.display = "none";
    }

}



function updateTimer(){

    const daysElement = document.getElementById("days");

    if(!daysElement){
        return;
    }


    const startDate = new Date("2025-10-13T19:11:00");

    const now = new Date();

    const difference = now - startDate;


    document.getElementById("days").innerHTML =
    Math.floor(difference / (1000*60*60*24));


    document.getElementById("hours").innerHTML =
    Math.floor(difference / (1000*60*60) % 24);


    document.getElementById("minutes").innerHTML =
    Math.floor(difference / (1000*60) % 60);


    document.getElementById("seconds").innerHTML =
    Math.floor(difference / 1000 % 60);

}


setInterval(updateTimer,1000);

updateTimer();
function showMenu(){

    const menu = document.getElementById("menu");
    const button = document.querySelector(".start-btn");
    const music = document.getElementById("music");

    if(menu){
        menu.style.display = "block";
    }

    if(button){
        button.style.display = "none";
    }

    if(music){
        music.volume = 0.15;
        music.play();
    }

}function openBlock(id){

    let blocks = document.querySelectorAll("#content > div");

    blocks.forEach(block => {
        block.style.display = "none";
    });


    document.getElementById(id).style.display = "block";

}function openBlock(id) {

    const blocks = document.querySelectorAll("#content > div");

    blocks.forEach(function(block) {
        block.style.display = "none";
    });

    const target = document.getElementById(id);

    if (target) {
        target.style.display = "block";
    }

}function openBlock(id){

    console.log("Открываем:", id);

    let blocks = document.querySelectorAll("#content > div");

    blocks.forEach(block=>{
        block.style.display = "none";
    });

    let target = document.getElementById(id);

    if(target){
        target.style.display = "block";
    }

}