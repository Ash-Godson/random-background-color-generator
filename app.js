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
};

btn.addEventListener('click', function () {

    // get random number

    const randomNumber = Math.floor(getRandomNumber() * colors.length);
    console.log(randomNumber);

    document.body.style.backgroundColor = colors[randomNumber];
    color.textContent = colors[randomNumber];
    
});

const links = document.querySelectorAll('.nav-link');

// highlight active link based on current page
const currentPage = window.location.pathname;

console.log(currentPage);

links.forEach(link => {
  if (currentPage.includes(link.getAttribute('href'))) {
    link.classList.add('active');
  }
});


