let indexpos = 0;
let slides = document.getElementsByClassName('slides')
const prev = document.getElementById('prev')
const next = document.getElementById('next')

updateslides();

prev.addEventListener('click', function(e) {
    e.preventDefault
    indexpos--;

    if (indexpos<slides.length-3){
        indexpos = 2
    }

    updateslides();
});

next.addEventListener('click', function(e) {
    e.preventDefault
    indexpos++;

    if (indexpos>slides.length-1){
        indexpos = 0
    }

    updateslides();
});

function updateslides(){
    console.log('updateslides')
    let currentslide = slides[indexpos]
    console.log('skift til slide' + indexpos);

    for (let index = 0; index < slides.length; index++) {

        const element = slides[index];
        console.log('slide '+element);

        element.style.display = 'none'
    }

    console.log('vis slide '+currentslide)
    currentslide.style.display = 'block'
}

