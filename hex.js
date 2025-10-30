const hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];

const btn = document.getElementById('btn');
const color = document.querySelector('.color');

function getRandomNumber() {
    return Math.floor(Math.random() * hex.length);
}

btn.addEventListener('click', function() {
    let hexColor = "#";

    for(let i = 0; i < 6; i++) {
        hexColor += hex[getRandomNumber()];
        console.log(hexColor);
    }

    document.body.style.backgroundColor = hexColor;
    color.textContent = hexColor;
}
)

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

