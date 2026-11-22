const menu = document.querySelector('.menubox');
const topLine = document.querySelector('.line1');
const middleLine = document.querySelector('.line2');
const bottomLine = document.querySelector('.line3');
const menuOptions = document.querySelector('.menu-options');

// console.log(menu);
let flag = false;

menu.addEventListener('click', () =>  {
    if(!flag){
        topLine.style.transform = 'rotate(45deg)';
        bottomLine.style.transform = 'rotate(-45deg)';
        topLine.style.position = 'absolute';
        bottomLine.style.position = 'absolute';
        middleLine.style.display = 'none';
        menu.style.gap = '0px'
        menuOptions.style.height = '400px';
        flag = true;
    }
    else{
        menu.style.gap = '10px'
        topLine.style.transform = 'rotate(0)';
        bottomLine.style.transform = 'rotate(0)';
        topLine.style.position = 'unset';
        bottomLine.style.position = 'unset';
        middleLine.style.display = 'block';
        menuOptions.style.height = '0px';
        flag = false;
    }
       
})