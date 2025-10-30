const colors = [
  "green",
  "red",
  "rgba(133, 122, 200)",
  "#f15025",
  "blue",
  "orange",
  "#7d5fff"
];

const btn = document.getElementById('btn');
const color = document.querySelector('.color');

const i = 0;

function getRandomNumber() {
    return Math.random();
}

btn.addEventListener('click', function () {

    // get random number

    const randomNumber = Math.floor(getRandomNumber() * colors.length);
    console.log(randomNumber);

    document.body.style.backgroundColor = colors[randomNumber];
    color.textContent = colors[randomNumber];
    
})