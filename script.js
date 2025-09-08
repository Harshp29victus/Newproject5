function locoanimation(){
    gsap.registerPlugin(ScrollTrigger);
const locoScroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true
});
locoScroll.on("scroll", ScrollTrigger.update);
ScrollTrigger.scrollerProxy("#main", {
  scrollTop(value) {
    return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
  },
  getBoundingClientRect() {
    return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
  },
  pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
});
ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
ScrollTrigger.refresh();

}
locoanimation()
function navbarAnimation(){
    gsap.to("#svgcon svg",{
        transform:"translateY(-100%)",
        scrollTrigger:{
            trigger:".page1",
            scroller:"#main",
            start:"top 0",
            end:"top -8%",
            scrub:true
        }
    })
    gsap.to("#navpart2 .links",{
        transform:"translateY(-100%)",
        opacity:0,
        scrollTrigger:{
            trigger:".page1",
            scroller:"#main",
            start:"top 0",
            end:"top -8%",
            scrub:true
        }
    })
}
navbarAnimation()
function videoPlayer(){
    var vidcon = document.querySelector(".video-container")
var vidply = document.querySelector("#play")
vidcon.addEventListener("mouseenter",function(){
    gsap.to(vidply,{
        scale:1,
        opacity:1
    })
})
vidcon.addEventListener("mouseleave",function(){
    gsap.to(vidply,{
        scale:0,
        opacity:0
    })
})
vidcon.addEventListener("mousemove",function(dets){
    gsap.to(vidply,{
        left:dets.x-80,
        top:dets.y-60
    })
})
}
videoPlayer()

function page1Heading(){
    gsap.from(".page1 h1",{
        y:100,
        opacity:0,
        delay:0.5,
        stagger:0.4,
        duration:0.8,
        ease:"power4.inOut"
    })
    gsap.from(".page1 .video-container",{
        scale:0.6,
        opacity:0,
        delay:1.5,
        duration:0.4,
    })
}
page1Heading()
function mousemoveanimation(){
    document.addEventListener("mousemove",function(dets) {
        gsap.to("#cursor",{
            left:dets.x,
            top:dets.y,
        })
    })
}
mousemoveanimation()

function imageanimation(){
    // document.querySelector("#part1").addEventListener("mouseenter",function() {
//     gsap.to("#cursor",{
//         transform: "translate(-50%, -50%) scale(1)"
//     });
// });
// document.querySelector("#part1").addEventListener("mouseleave",function() {
//     gsap.to("#cursor",{
//         transform: "translate(-50%, -50%) scale(0)"
//     });
// });
document.querySelectorAll(".three").forEach(function(elem){
    elem.addEventListener("mouseenter",function(){
            gsap.to("#cursor",{
            transform: "translate(-50%, -50%) scale(1)"
            });
    })
    elem.addEventListener("mouseleave",function(){
        gsap.to("#cursor",{
        transform: "translate(-50%, -50%) scale(0)"
        });
})
})
}
imageanimation()