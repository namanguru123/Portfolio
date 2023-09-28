gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

ScrollTrigger.normalizeScroll(true);

let smoother = ScrollSmoother.create({
    
    wrapper : "#smooth-wrapper",
    content: "#main",
    smooth: 2,
    effects: true,
    normalizeScroll: true
  });
  