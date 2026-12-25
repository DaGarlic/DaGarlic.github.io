// Arrow buttons for the photo strip. Swiping and trackpad scrolling work without this.
const strip = document.querySelector('.strip');
const prints = [...strip.children];
const [prev, next] = document.querySelectorAll('[data-step]');

// The scroll position that lines a print up with the text column.
const position = (print) =>
  print.offsetLeft - prints[0].offsetLeft;

prev.addEventListener('click', () => {
  const target = prints.map(position).filter((x) => x < strip.scrollLeft - 5).pop();
  strip.scrollTo({ left: target ?? 0 });
});
next.addEventListener('click', () => {
  const target = prints.map(position).find((x) => x > strip.scrollLeft + 5);
  strip.scrollTo({ left: target ?? strip.scrollWidth });
});

function update() {
  prev.disabled = strip.scrollLeft < 5;
  next.disabled = strip.scrollLeft > strip.scrollWidth - strip.clientWidth - 5;
}
strip.addEventListener('scroll', update);
addEventListener('resize', update);
addEventListener('load', update);
document.querySelector('.controls').hidden = false;
update();
