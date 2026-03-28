const btn = document.getElementById('screen-btn');

btn.addEventListener('click', () => {
  const width = window.innerWidth;
  const height = window.innerHeight;

  alert(`Ширина: ${width}px\nВысота: ${height}px`);
});