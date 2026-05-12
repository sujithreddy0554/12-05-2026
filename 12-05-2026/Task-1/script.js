/* SCROLL SHOW ANIMATION */

const hiddenElements = document.querySelectorAll('.hidden');

function showOnScroll(){

    hiddenElements.forEach((element)=>{

        const top = element.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            element.classList.add('show');

        }

    });

}

window.addEventListener('scroll',showOnScroll);

showOnScroll();



/* ZOOM ANIMATION */

const zoomImage = document.querySelector('.zoom-image img');

let zoomScale = 1;
let zoomDirection = 1;

setInterval(()=>{

    zoomScale += 0.002 * zoomDirection;

    zoomImage.style.transform = `scale(${zoomScale})`;

    if(zoomScale >= 1.1){
        zoomDirection = -1;
    }

    if(zoomScale <= 1){
        zoomDirection = 1;
    }

},20);



/*ROTATE ANIMATION */

const rotateImage = document.querySelector('.rotate-image img');

let rotateDeg = 0;

setInterval(()=>{

    rotateDeg += 1;

    rotateImage.style.transform = `rotate(${rotateDeg}deg)`;

},30);



/* FLOAT ANIMATION */

const floatImage = document.querySelector('.float-image img');

let floatY = 0;
let floatDirection = 1;

setInterval(()=>{

    floatY += floatDirection;

    floatImage.style.transform = `translateY(${floatY}px)`;

    if(floatY >= 20){
        floatDirection = -1;
    }

    if(floatY <= -20){
        floatDirection = 1;
    }

},40);



/* BUTTON CLICK EFFECT */

const buttons = document.querySelectorAll('.btn');

buttons.forEach((btn)=>{

    btn.addEventListener('click',(e)=>{

        e.preventDefault();

        btn.style.transform = 'scale(0.9)';

        setTimeout(()=>{

            btn.style.transform = 'scale(1)';

        },150);

    });

});