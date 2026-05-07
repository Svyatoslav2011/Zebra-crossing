const road = document.querySelector('.road');
const black = document.querySelectorAll('.black');
const white = document.querySelectorAll('.white');
const buttonOne = document.querySelector('.top');
const buttonTwo = document.querySelector('.bottom');
road.style.border = '1px solid black';
black.forEach(function(currentValue){
    currentValue.style.backgroundColor = 'black';
});

function addArrow(){
    console.log("Я нажал на кнопку");
    white.forEach((element) => {
        element.innerHTML = '';
        let img = document.createElement('img');
        img.src = "arrow.svg";
        element.append(img);
        img.style.height = '50px';
        img.style.display = "block";
        img.style.margin = '0 auto';
    });
};

function repeatTheShooting(){
    white.forEach((element) => {
        element.innerHTML = '';
        let img = document.createElement('img');
        img.src = "arrow.svg";
        element.append(img);
        img.style.transform = 'rotate(180deg)';
        img.style.height = '50px';
        img.style.display = "block";
        img.style.margin = '0 auto';
    });
};

buttonOne.addEventListener("click", addArrow);
buttonTwo.addEventListener("click", repeatTheShooting);