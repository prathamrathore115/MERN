const gridBox = document.querySelector('.grid');
const c = document.querySelectorAll('.circle');
const c1 = document.querySelector('.circle1');
const c2 = document.querySelector('.circle2');
const c3 = document.querySelector('.circle3');
const c4 = document.querySelector('.circle4');
const pointer = document.querySelector('.circle-pointer');

document.addEventListener('mousemove', (e) => {
    const rect = gridBox.getBoundingClientRect();
    pointer.style.top = `${e.y}px`;
    pointer.style.left = `${e.x}px`;
    

    let x = (e.x / rect.width) * 100;
    let y = (e.y / rect.height) * 100;

    console.log(x);
    console.log(y);
    c1.style.transform = `translate(${-(x - 50)}%, ${(y - 50)}%)`;
    c2.style.transform = `translate(${x - 50}%, ${-(y - 50)}%)`;
    c3.style.transform = `translate(${-(y - 50)}%, ${(x - 50)}%)`;
    c4.style.transform = `translate(${y - 50}%, ${-(x - 50)}%)`;

});