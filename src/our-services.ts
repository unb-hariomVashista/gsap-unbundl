const hero = document.querySelector(".hero-section")
const services = document.querySelector(".services")

const tl = gsap.timeline({
    scrollTrigger: {
        trigger: services,
        start: 'top bottom',
        end: 'top top',
        scrub: true
    }
})
if (!hero || !services) {
    throw new Error("Required elements not found");
}
tl.to(hero.querySelector(".hero-container"), {
    yPercent: -20,
    opacity: 0.3,
}, 0);

tl.from(services.querySelector("h2"), {
    y: 100,
    opacity: 0,
}, 0);