const searchInput = document.querySelector('#search');

const divs = document.querySelectorAll('.movie');

searchInput.addEventListener('keyup', function(event) {
    const word = event.target.value.toLowerCase();
    divs.forEach(item => {
        item.querySelector('p').textContent.toLowerCase().includes(word) ? (item.style.display = "block") : 
        (item.style.display = "none");
    })
})

gsap.to(".movie", {x: 100, rotation: 360, duration: 2, delay:1})