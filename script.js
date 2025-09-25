function navAnimination(){
    let nav =document.querySelector("nav");


nav.addEventListener("mouseenter",function(){
    let t1=gsap.timeline()
   t1.to('.div-bottom',{
    height:"22.7vh"
   })
   t1.to(".nav-part2 h5",{
  display:"block"
   })
   t1.to(".nav-part2 h5 span",{
    y:0,
    stagger:{
        amount:0.6
    }
   })

})
nav.addEventListener("mouseleave",function(){
    let t1=gsap.timeline()

   t1.to(".nav-part2 h5 span",{
    y:23,
    stagger:{
        amount:0.2
    }
   })
   t1.to(".nav-part2 h5",{
    display:"none",
    duration:0.1
   })
   t1.to(".div-bottom",{
    height:"0",
    duration:0.2
   })
})
}

navAnimination()


function page2animation(){
    let rightelem = document.querySelectorAll(".right-elem");

for(let rightele of rightelem){
   
rightele.addEventListener("mouseenter",()=>{
   let im =rightele.childNodes[3];
  gsap.to(im,{
    opacity:1,
    scale:1
  })
});
}


for(let rightele of rightelem){
   
rightele.addEventListener("mouseleave",()=>{
   let im =rightele.childNodes[3];
    gsap.to(im,{
    opacity:0,
    scale:0
    })
});
}

for(let rightele of rightelem){
   
rightele.addEventListener("mousemove",(dets)=>{
   let im =rightele.childNodes[3];
    gsap.to(im,{
        x:dets.x-rightele.getBoundingClientRect().x,
       
    })
});
}

}
page2animation();

function part3animation(){
    let page3= document.querySelector(".page3-center");
let video = document.querySelector("#vishal");
page3.addEventListener("click",()=>{
    video.play();
    gsap.to(video,{
       scaleX:1,
       scaleY:1,
        opacity:1,
       borderRadius:0
       
    })
})
video.addEventListener("click", function () {
        video.pause()
        gsap.to(video, {
            scaleX:(0.7),
             scaleY:(0),
            opacity: 0,
            borderRadius: "30px"
        })
    })
}
part3animation();

let sec=document.querySelectorAll(".sec-right");

for(let section of sec)
{
    section.addEventListener("mouseenter",()=>{
      let video= section.childNodes[3];
      video.play();
      video.style.opacity="1";
    })
    section.addEventListener("mouseleave",()=>{
      let video= section.childNodes[3];
      video.pause();
      video.style.opacity="0";
      video.currentTime=0;
    })
}