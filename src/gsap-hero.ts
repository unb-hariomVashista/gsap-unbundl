import './gsap-hero.css';
import { gsap } from "gsap";
import SplitText from "gsap/src/SplitText";

gsap.registerPlugin(SplitText);

const hero = document.querySelector(".hero")
const title = document.querySelector(".title");
const split = SplitText.create(title, {
  type: "chars",
});

const usp = document.querySelector(".feature")
const uspSplit = SplitText.create(usp, { type: "lines" })

const featureSplit = SplitText.create(".usp", { type: "lines" })
gsap.from(hero, {
  pin: true
})
gsap.from(split.chars, {
  y: 50,
  opacity: 0,
  stagger: 0.1,
  duration: 0.85
})

gsap.from(uspSplit.lines, {
  y: 50,
  opacity: 0,
  stagger: 0.1,
  duration: 0.85
})
gsap.from(featureSplit.lines, {
  y: 50,
  opacity: 0,
  stagger: 0.1,
  duration: 0.85
})