const locomotiveScroll = new LocomotiveScroll();

const menubtn = document.querySelector(".menubtn");
const heroSection = document.querySelector(".hero");
const menuSection = document.querySelector(".menu");
const nav = document.querySelector("nav");
const footer = document.querySelector("footer");
const overlay = document.querySelector(".white-overlay");
const items = document.querySelectorAll(".item h1");
const mouseMove = document.querySelector(".mouse-move-overlay");
const mainDiv = document.querySelector(".main-div");
let flag = true;
let darkFlag = true;
const introVidContainer = document.querySelector(".intro-bideo");
const introVid = document.querySelector(".intro-bideo video");
const dark = document.querySelector(".dark-mode");
dark.addEventListener("click", () => {
  if (darkFlag) {
    dark.innerHTML = "LIGHT MODE";
    mainDiv.style.filter = "invert()";
    nav.style.filter = "invert()";
    footer.style.filter = "invert()";
    menuSection.style.filter = "invert()";
    overlay.style.filter = "invert()";
    darkFlag = false;
  } else {
    dark.innerHTML = "DARK MODE";
    mainDiv.style.filter = "none";
    nav.style.filter = "none";
    footer.style.filter = "none";
    menuSection.style.filter = "none";
    overlay.style.filter = "none";
    darkFlag = true;
  }
});

// setTimeout(() => {
//   introVidContainer.style.display = "none";
//   console.log(introVid.duration);
// }, 7039);

menubtn.addEventListener("click", () => {
  if (flag) {
    menuSection.style.display = "flex";
    mainDiv.style.transform = "translate(30%, -30%) rotate(20deg)";
    menuSection.style.opacity = "1";
    menuSection.style.transition = "none";
    menuSection.style.transform = "translate(0, 0) rotate(0deg)";
    // menuSection.style.transition = 'transform 2s ease';
    menubtn.innerHTML = "CLOSE";
    overlay.style.height = "100%";
    setTimeout(() => {
      items.forEach((item) => {
        item.style.transform = "translate(0, 0)";
      });
    }, 1000);

    // heroSection.style.transform = 'rotate(5deg)'
    flag = false;
  } else {
    menubtn.innerHTML = "MENU";
    mainDiv.style.transform = "translate(0,0)";
    menuSection.style.transition = "transform 2s ease, opacity 1.5s ease";
    menuSection.style.transform = "rotate(-30deg) scale(3)";
    menuSection.style.opacity = "0";

    setTimeout(() => {
      items.forEach((item) => {
        item.style.transform = "translate(0, 100%)";
      });
      menuSection.style.display = "none";
    }, 1000);
    // menuSection.style.display = "none";
    setTimeout(() => {
      overlay.style.height = "0";
    }, 200);

    flag = true;
  }
});

window.addEventListener("mousemove", (e) => {
  mouseMove.style.top = e.y + "px";
  mouseMove.style.left = e.x + "px";
  mouseMove.style.transform = `rotateY(${e.x * 0.1}deg) rotateX(${e.y * 0.1}deg)`;
});

const cards = document.querySelectorAll(".section4-grid > div");
const inVideos = document.querySelectorAll(".image-in-video video");

cards.forEach((card, index) => {
  card.addEventListener("mouseover", () => {
    inVideos[index].play();
  });
  card.addEventListener("mouseout", () => {
    inVideos[index].pause();
    inVideos[index].currentTime = 0;
  });
});

const services = document.querySelectorAll(".service");
// const serviceVideos = document.querySelectorAll('.service > video');
// console.log(services)

services.forEach((service, index) => {
  service.addEventListener("mouseover", () => {
    services.forEach((curr, ind) => {
      if (ind != index) {
        curr.style.opacity = "0.3";
        // service.querySelector('p').style.visibility = 'hidden';
      }
    });
    service.style.opacity = "1";
    // service.querySelector('video').style.visibility = 'visible'
    service.querySelector("video").style.transform =
      "translate(0, -50%) scaleY(1)";
    service.querySelector("p").style.visibility = "visible";
  });

  service.addEventListener("mouseout", () => {
    services.forEach((curr) => {
      curr.style.opacity = "1";
    });
    // service.querySelector('video').style.visibility = 'hidden'
    service.querySelector("video").style.transform =
      "translate(0, -50%) scaleY(0)";
    service.querySelector("p").style.visibility = "hidden";
  });
});

const headingContainer = document.querySelector(".namma-heading");
const heading = document.querySelector(".namma-heading > h1");
const growBg = document.querySelector(".grow-bg");

window.addEventListener("scroll", () => {
  const sectionTop = headingContainer.offsetTop - 600;
  // console.log(sectionTop);
  const scrollY = window.scrollY;
  // console.log(scrollY);
  const relativeScroll = scrollY - sectionTop;
  // console.log(relativeScroll);
  let progress = relativeScroll / window.innerHeight;
  // console.log(progress);
  // clamp 0 -> 1
  progress = Math.max(0, Math.min(progress, 1));

  // animate child height
  headingContainer.style.transform = `scaleY(${progress * 1.4})`;
  // headingContainer.style.height = `${progress * 50}%`
});

const imagePopUpContainer = document.querySelectorAll(".image-pop-up-anm");
// const popUpImages = document.querySelectorAll('.image-pop-up-anm');
let popUpZIndex = 0;
let interval;
imagePopUpContainer.forEach((popUp, i) => {
  // console.log(i);
  const popUpImages = popUp.querySelectorAll(`img`);
  popUp.addEventListener("mouseenter", () => {
    let index = 0;
    interval = setInterval(() => {
      popUpImages.forEach((image, ind) => {
        image.style.top = "0"
        // setTimeout(() => {
          if(ind == (index - 1 + popUpImages.length) % popUpImages.length){
            setTimeout(() => {
              image.style.opacity = "0";
            },2000);
          }
          else{
            image.style.opacity = "0";
          }
        // }, 2000);
        image.style.transform = "rotate(0deg)";
        image.style.scale = "0.9";
      });
      popUpZIndex += 1;
      popUpImages[index].style.zIndex = popUpZIndex % 4;
      popUpImages[index].style.opacity = "1";
      popUpImages[index].style.top = "-50%";
      popUpImages[index].style.scale = "1";
      if(index % 2 == 0){
        popUpImages[index].style.transform = `rotate(${20 + (Math.random() * 30)}deg)`;
      }
      else{
        popUpImages[index].style.transform = `rotate(-${20 + (Math.random() * 30)}deg)`;
      }
      
      index = (index + 1) % popUpImages.length;
    }, 300);
  });

  popUp.addEventListener("mouseleave", () => {
    popUpImages.forEach((image) => {
      image.style.opacity = "0";
    });

    clearInterval(interval);
  });
});
