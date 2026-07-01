const maxDots = 20; // Limit the trail length
const dots: HTMLElement[] = [];
let index = 0;

// Create elements and store them
for (let i = 0; i < maxDots; i++) {
    const dot = document.createElement("div");
    dot.classList.add("trail-dot");
    document.body.appendChild(dot);
    dots.push(dot);
}

window.addEventListener("pointermove", (e) => {
    const dot = dots[index];

    // Kill previous tween on this specific dot to avoid conflicts
    gsap.killTweensOf(dot);

    // Position it exactly where the cursor is
    gsap.set(dot, { x: e.clientX, y: e.clientY, scale: 1, autoAlpha: 1 });

    // Animate the dot shrinking and fading out
    gsap.to(dot, {
        duration: 0.6,
        scale: 0.2,
        autoAlpha: 0,
        ease: "power2.out"
    });

    index = (index + 1) % maxDots; // Cycle through the array
});
