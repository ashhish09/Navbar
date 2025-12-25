gsap.fromTo(".center",
  { rotate: 100 },
  { rotate: 0, duration: 1.5, ease: "power1.inOut" }
);

let active = 3;
const mncirles = document.querySelectorAll(".mncircle");

gsap.to(mncirles[active - 1], {
  scale: 1.6,
  opacity: 1
});

function greyout() {
  gsap.to(mncirles, {
    scale: 1,
    opacity: 0.3
  });
}

mncirles.forEach((circle, index) => {
  circle.addEventListener("click", () => {
    greyout();

    gsap.to(circle, {
      scale: 1.6,
      opacity: 1
    });

    gsap.to(".center", {
      rotate: (3 - (index + 1)) * 10,
      duration: 0.6,
      ease: "power2.inOut"
    });

    active = index + 1;
  });
});
