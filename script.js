let currentSlideIndex=1;
let slideTimer;
function changeSlide(n){
    showSlide(currentSlideIndex+=n);
}
function currentSlide(n){
    showSlide(currentSlideIndex=n);
}
function showSlide(n){
    let slides=document.querySelectorAll(".slide");
    let dots=document.querySelectorAll(".dot");
    if(n>slides.length){
        currentSlideIndex=1;
    }
    if(n<1){
        currentSlideIndex=slides.length;
    }
    for(let i=0; i<slides.length; i++){
        slides[i].classList.remove('active');
    }
    for(let i=0; i<dots.length; i++){
        dots[i].classList.remove('active');
    }
    slides[currentSlideIndex-1].classList.add('active');
    dots[currentSlideIndex-1].classList.add('active');
    clearTimeout(slideTimer);
    slideTimer=setTimeout(autoslide, 5000);
}
function autoslide(){
    changeSlide(1);
}
showSlide(currentSlideIndex)