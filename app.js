const scrollContainer = document.querySelector('[data-scroll-container]');



    const locoScroll = new LocomotiveScroll({
        el: scrollContainer,
        smooth: true,

    });




let downi = document.querySelector(".down-icons");
let downi2 = document.querySelector(".down-icon");
let di = document.querySelector("#di");

di.addEventListener("click", () => {
    window.scroll({
        top : 900,
        behavior : "smooth"
    })
})

let main = document.querySelector("#main");
let frame;
let element;

let circles = document.querySelectorAll("#circle");


function mousemover(frame, element){
    frame.addEventListener('mousemove', (dets) => {
        window.requestAnimationFrame(() => {
            element.style.transform = `translate(${dets.clientX - 30}px, ${dets.clientY - 25}px)`;
        })
    })
}

circles.forEach(circle => {
    mousemover(window, circle);
});

document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.getElementById('circle');
    const maskedContainers = document.querySelectorAll('.masked-container');

    // Move the small dot cursor
    // window.addEventListener('mousemove', (e) => {
    //     cursor.style.left = `${e.clientX}px`;
    //     cursor.style.top = `${e.clientY}px`;
    // });

    // Loop through each text container
    maskedContainers.forEach(container => {
        const maskedLayer = container.querySelector('.masked-layer');
        const spotlightSize = 100; // The radius of the reveal circle in pixels

        // When the mouse moves over the container
        container.addEventListener('mousemove', (e) => {
            // Get the position of the container
            const rect = container.getBoundingClientRect();
            
            // Calculate mouse position relative to the element
            const x = e.clientX - (rect.left + 150);
            const y = e.clientY - rect.top;


            // Update the clip-path property on the masked layer
            
            gsap.to(cursor, {
                duration : 0.1,
                opacity : 0,
                zindex: -99,
                ease : Expo.ease
            })
            maskedLayer.style.clipPath = `circle(${spotlightSize}px at ${x}px ${y}px)`;
        });

        // When the mouse leaves the container, reset the clip-path
        container.addEventListener('mouseleave', () => {
            maskedLayer.style.clipPath = 'circle(0px at 50% 50%)';
            cursor.classList.remove("disactive");
            gsap.to(cursor, {
                duration : 0.1,
                opacity : 1,
                zindex: 999,
                ease : Expo.ease
            })
        });
    });
});





let theplug = document.querySelector(".theplug");
let theplugh = document.querySelector(".theplugh");
let theplugimg = document.querySelector("#plugimg");

let theixp = document.querySelector(".exp");
let theixph = document.querySelector(".exph");
let theexpimg = document.querySelector("#expimg");

let thehudu = document.querySelector(".hudu");
let thehuduh = document.querySelector(".huduh");
let thehuduimg = document.querySelector("#huduimg");

function mousemover2(frame, element){
    frame.addEventListener('mousemove', (dets) => {
        element.style.transform = `translate(${dets.screenX - 260}px, ${dets.screenY - 260}px)`;
    })
}



gsap.from("#nav", {
    y : '-100',
    duration : 1,
    opacity : 0,
    delay : 2,
})

let h1s = document.querySelectorAll(".be");

h1s.forEach(h1 => {
    gsap.to(h1, {
        y : '0',
        duration : 2,
        opacity : 1,
        delay : 3,
        ease : Expo.ease
    })
});


gsap.from(".smallh5", {
    y : '-100',
    duration : 1,
    opacity : 0,
    delay : 4.5,
    ease : Expo.linear,
    Stagger : 0.2
})

gsap.from(".smalla", {
    y : '100',
    duration : 1,
    opacity : 0,
    delay : 4.5,
    ease : Expo.linear,
    Stagger : 0.2
})


let elems = document.querySelectorAll(".elem");

elems.forEach(element => {

    let rotate = 0;
    let diffrot = 0;

    element.addEventListener("mousemove", (dets)=>{

        diffrot = dets.clientX - rotate;
        rotate = dets.clientX;

        let difft = dets.clientY - element.getBoundingClientRect().top -150;
        let diffl = dets.clientX - element.getBoundingClientRect().left - 200
        
        gsap.to(element.querySelector("img"), {
            opacity: 2,
            top : difft,
            ease: Power1,
            left: diffl,
            // rotate : gsap.utils.clamp(-20, 20, diffrot * 0.5)
        })

        element.querySelector("img").style.display = "flex";


    })

    element.addEventListener("mouseleave", (dets)=>{
        
        gsap.to(element.querySelector("img"), {
            opacity: 0,
        })

        element.querySelector("img").style.display = "none";
    })
});


let loading = document.querySelector(".loading");

setTimeout(() => {

    loading.style.height = "0px";

}, 2000)


// pop-up menu

// Wait for the document to be fully loaded
document.addEventListener("DOMContentLoaded", function() {
  
  // Select the elements from the DOM
  const menuBtn = document.querySelector("#menu");
  const closeBtn = document.querySelector("#close-btn");
  const popupMenu = document.querySelector("#popup-menu");

  // Event listener to open the menu
  menuBtn.addEventListener("click", () => {
    popupMenu.classList.add("active");
  });

  // Event listener to close the menu
  closeBtn.addEventListener("click", () => {
    popupMenu.classList.remove("active");
    menu.style.display = "flex";
    menu_items.style.display = "none";
    gsap.to(menu_items, {
        top: +1000,
        ease: "expo.out",
        stagger: 0.2
    
        
    })
  });

});

const myLinks = document.querySelectorAll(".pop-menu-item");

  // Add a click event listener
 myLinks.forEach((link) => {
     link.addEventListener("click", function(event) {
    // This is the key line that stops the browser from navigating
    event.preventDefault();
 })
})

let menu = document.querySelector(".menu");
let menu_items = document.querySelector(".menu-items");
let menu_item = document.querySelectorAll(".menu-item");

menu.addEventListener("click", ()=>{

        gsap.from(menu_items, {
        top: -1000,
        ease: "expo.out",
        stagger: 0.2
    

    })
    menu_items.style.display = "flex";
    menu.style.display = "none";
})


locoScroll.on("scroll", ScrollTrigger.update);

// --- SETUP SCROLLERPROXY ---
// tell ScrollTrigger to use these proxy methods for the "[data-scroll-container]" element since Locomotive Scroll is hijacking things
ScrollTrigger.scrollerProxy("[data-scroll-container]", {
  scrollTop(value) {
    return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
  },
  getBoundingClientRect() {
    return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
  },
  // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile.
  pinType: document.querySelector("[data-scroll-container]").style.transform ? "transform" : "fixed"
});

window.addEventListener("load", function() {
  // This waits for all images and resources to load, then recalculates
  ScrollTrigger.refresh();
});


gsap.registerPlugin(ScrollTrigger);

// Animate the .box element
gsap.from("#theplugh", { // The target element to animate
  // The final state of the animation
  
  right : "50%", // 'y' is a shorthand for 'translateY' in GSAP
  duration: 1,
  scrollTrigger: {
    trigger: "#theplugh",
    scroller: "[data-scroll-container]", 
    start: 300,
    end: 550,
    scrub: true
  }
  

});

gsap.from(".exph", { // The target element to animate
  // The final state of the animation
  
  right : "50%", // 'y' is a shorthand for 'translateY' in GSAP
  duration: 1,
  scrollTrigger: {
    trigger: ".exph",
    scroller: "[data-scroll-container]", 
    start: 500,
    end: 800,
    scrub: true
  }
  

});

gsap.from(".huduh", { // The target element to animate
  // The final state of the animation
  
  right : "50%", // 'y' is a shorthand for 'translateY' in GSAP
  duration: 1,
  scrollTrigger: {
    trigger: ".huduh",
    scroller: "[data-scroll-container]", 
    start: 700,
    end: 870,
    scrub: true
  }
  

});

ScrollTrigger.refresh(); 



