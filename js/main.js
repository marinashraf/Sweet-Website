// respoive Nav

const Navbar =document.getElementById("navbar");
const menu =document.getElementById("menu-btn");
const navLinks=document.querySelectorAll(".nav-links li a")

menu.onclick =()=>{
    Navbar.classList.toggle("active")

}
navLinks.forEach(link =>{
   link.addEventListener("click",()=>{
    Navbar.classList.remove("active")
   })
})
window.addEventListener("scroll",()=>{
    Navbar.classList.remove("active")
})
 
document.addEventListener('click',(e)=>{
    if(!Navbar.contains(e.target)&& !menu.contains(e.target)){
        Navbar.classList.remove("active")
    }
})

// product Swiper 
const swiper=new Swiper(".productSwiper",{
loop:true,
spaceBetween:30,
autoplay:{
    delay:3000,
   disableOnInteraction:false,
},
pagination:{
    el:".swiper-pagination",
    clickable:true,
},
breakpoints:{
    0:{
        slidesPerView:1,
    },
    768:{
        slidesPerView:2,
    },
    992:{
slidesPerView:3,
    },
    1200:{
        slidesPerView:4,
    },
   
},
 navigation:{
        nextEl:".swiper-button-next",
        prevEl:".swiper-button-prev"
    }
})

// active nav

// const currentPage=window.location.pathname.split("/").pop();
// const links =document.querySelectorAll(".nav-link");
// links.forEach(link=>{
//     if(link.getAttribute("href")===currentPage   ){
//         link.classList.add("active")
//     }
// })


// const sections = document.querySelectorAll("section");
// const navLinks = document.querySelectorAll(".nav-link");

// window.addEventListener("scroll", () => {

//     let current = "";

//     sections.forEach(section => {
//         const sectionTop = section.offsetTop - 150;
//         const sectionHeight = section.clientHeight;

//         if (window.scrollY >= sectionTop) {
//             current = section.getAttribute("id");
//         }
//     });

//     navLinks.forEach(link => {
//         link.classList.remove("active");

//         if (link.getAttribute("href") === "#" + current) {
//             link.classList.add("active");
//         }
//     });

// });


const sections = document.querySelectorAll("section");
const navL = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navL.forEach(item => item.classList.remove("active"));

        link.classList.add("active");

    });

});


window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;

        if(window.scrollY >= sectionTop){
            current = section.getAttribute("id");
        }
    });

    navL.forEach(link => {
        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){
            link.classList.add("active");
        }
    });

});

// Swiper. testimonsi

const testimonialSwiper = new Swiper(".testimonialSwiper",{

    loop:true,

    spaceBetween:30,

    autoplay:{
        delay:3500,
        disableOnInteraction:false,
    },

    pagination:{
        el:".testimonials .swiper-pagination",
        clickable:true,
    },

    breakpoints:{

        0:{
            slidesPerView:1
        },

        768:{
            slidesPerView:2
        },

        992:{
            slidesPerView:3
        }

    },
   navigation: {
    nextEl: ".testimonial-next",
    prevEl: ".testimonial-prev",
},

});