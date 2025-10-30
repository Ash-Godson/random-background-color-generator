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


links.forEach(link => {
  const href = link.getAttribute('href');

  if (
    (currentPage === '/' && href.includes('index')) || // Home case on Netlify
    currentPage.endsWith(href) ||                     // Direct HTML match
    currentPage.endsWith(href.replace('.html', ''))   // Netlify clean URL
  ) {
    link.classList.add('active');
  } else {
    link.classList.remove('active');
  }
});

