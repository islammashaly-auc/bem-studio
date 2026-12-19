const modal = document.querySelector('dialog');
const video = modal.querySelector('video');
document.querySelector('.poster').onclick = () => {
  modal.showModal();
  video.play().catch(() => {}); // Native controls also allow manual playback.
};
modal.querySelector('.close').onclick = () => modal.close();
modal.onclose = () => video.pause();

const word = document.querySelector('#word');

const phrases = ['daylight.', 'cooling demand.', 'solar exposure.', 'natural ventilation.', 'carbon footprint.'];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let timer, index = 0;
function rotate() {
  index = (index + 1) % phrases.length;
  const next = phrases[index];
  let length = 0;
  function type() {
    word.textContent = next.slice(0, ++length);
    timer = length < next.length ? setTimeout(type, 65) : setTimeout(rotate, 2900);
  }
  type();
}
function setPaused(stopped) {
  clearTimeout(timer);
  word.textContent = phrases[index];
  if (!stopped) timer = setTimeout(rotate, 2900);
}
reduced.onchange = () => setPaused(reduced.matches);
setPaused(reduced.matches);
gsap.registerPlugin(ScrollTrigger);
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  gsap.from('figure', {y:28, ease:'none',
    scrollTrigger:{trigger:'figure',start:'top bottom',end:'center center',scrub:.4}});
});
