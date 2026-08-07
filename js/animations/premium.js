export function premiumEffects(){
    console.log("premiumEffects loaded");

/*================================
 CURSOR DE LUZ
================================*/


const cursor = document.querySelector(".cursor-light");


if(cursor){

document.addEventListener("mousemove",(e)=>{

    console.log(e.clientX, e.clientY);

    gsap.to(cursor,{
        x:e.clientX,
        y:e.clientY,
        duration:.5
    });

});


}



/*================================
 BOTONES MAGNÉTICOS
================================*/


document.querySelectorAll(".btn").forEach(btn=>{


btn.addEventListener("mousemove",(e)=>{


const box = btn.getBoundingClientRect();


const x = e.clientX - box.left - box.width / 2;

const y = e.clientY - box.top - box.height / 2;



gsap.to(btn,{

x:x*.25,
y:y*.25,
duration:.3


});


});



btn.addEventListener("mouseleave",()=>{


gsap.to(btn,{

x:0,
y:0,
duration:.5

});


});


});



/*================================
 CONTADORES
================================*/


document.querySelectorAll(".counter").forEach(counter=>{


let valor = counter.dataset.number;


ScrollTrigger.create({

trigger:counter,

start:"top 80%",


onEnter:()=>{


gsap.to(counter,{

innerText:valor,

duration:2,

snap:{
    innerText:1
}

});


}


});


});



}