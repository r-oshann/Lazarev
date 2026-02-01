function locomotiveAnimation() {
    gsap.registerPlugin(ScrollTrigger);

    const locoScroll = new LocomotiveScroll({
        el: document.querySelector(".main"),
        smooth: true,

        // for tablet smooth
        tablet: { smooth: true },

        // for mobile
        smartphone: { smooth: true }
    });
    locoScroll.on("scroll", ScrollTrigger.update);

    ScrollTrigger.scrollerProxy(".main", {
        scrollTop(value) {
            return arguments.length
                ? locoScroll.scrollTo(value, 0, 0)
                : locoScroll.scroll.instance.scroll.y;
        },
        getBoundingClientRect() {
            return {
                top: 0,
                left: 0,
                width: window.innerWidth,
                height: window.innerHeight
            };
        }
    });

    ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

    ScrollTrigger.refresh();
}

function navAnimation() {
    var nav = document.querySelector("nav")

    nav.addEventListener("click", function () {
        let tl = gsap.timeline()
        tl.to(".nav-bottom", {
            height: "25vh"
        })
        tl.to(".nav-mid h5", {
            display: "block"
        })
        tl.to(".nav-mid h5 span", {
            y: 0,
            stagger: {
                amount: 1
            }
        })
    })
    nav.addEventListener("click", function () {
        let tl = gsap.timeline()
        tl.to(".nav-mid h5 span", {
            y: 25,
            stagger: {
                amount: 0.01
            }
        })
        tl.to(".nav-mid h5", {
            display: "none",
            duration: 5
        })
        tl.to(".nav-bottom", {
            height: "0",
            duration: 1
        })
    })

}

function page2Animation() {
    var rlem = document.querySelectorAll(".right-elem")

    rlem.forEach(function (e) {
        e.addEventListener('mouseenter', function () {
            gsap.to(e.childNodes[3], {
                opacity: 1,
                scale: 1
            })
        })
        e.addEventListener('mouseleave', function () {
            gsap.to(e.childNodes[3], {
                opacity: 0,
                scale: 0
            })
        })
        e.addEventListener('mousemove', function (dets) {
            gsap.to(e.childNodes[3], {
                x: dets.x - e.getBoundingClientRect().x - 50,
                y: dets.y - e.getBoundingClientRect().y - 150
            })
        })
    })
}

function page3videoAnimation() {
    var plbt = document.querySelector('.page3center')
    var video = document.querySelector('.page3 video')

    plbt.addEventListener('click', function () {
        video.play()
        gsap.to(video, {
            transform: 'scaleX(1) scaleY(1)',
            opacity: 1,
            borderRadius: 0
        })
    })

    video.addEventListener('click', function () {
        video.pause()
        gsap.to(video, {
            transform: 'scaleX(0) scaleY(0)',
            opacity: 0,
            borderRadius: '30px'
        })
    })
}

function page4Animation() {
    var section = document.querySelectorAll('.sec1-right')
    section.forEach(function (pl) {
        var video = pl.querySelector('video')
        pl.addEventListener('mouseenter', function () {
            pl.childNodes[3].style.opacity = 1
            video.play()
        })
        pl.addEventListener('mouseleave', function () {
            pl.childNodes[3].style.opacity = 0
            video.load()
        })
    })
}

function imghover() {
    var page6 = document.querySelector(".page6");

    var img1 = page6.querySelector(".page6-1 img");
    var img2 = page6.querySelector(".page6-2 img");

    img1.addEventListener('mouseenter', function () {
        img1.style.height = '70vh'
    })
    img1.addEventListener('mouseleave', function () {
        img1.style.height = '30vh'
    })
    img2.addEventListener('mouseenter', function () {
        img2.style.height = '70vh'
    })
    img2.addEventListener('mouseleave', function () {
        img2.style.height = '30vh'
    })
}

function page9Scroller() {
    gsap.from('.btm-parts h5', {
        x: 0,
        duration: 1,
        scrollTrigger: {
            trigger: ".btm-parts",
            scroller: '.main',
            // markers:true,
            start: 'top 80%',
            end: 'top 10%',
            scrub: true
        }
    })
}

function page8Iconrotation() {
    const icon = document.querySelector(".ri-arrow-down-s-line");
    const headings = document.querySelectorAll('.uiux h1, .product h1');

    headings.forEach((h1) => {
        const icon = h1.querySelector('.ri-arrow-down-s-line');
        let rotated = false;

        h1.addEventListener("click", () => {
            rotated = !rotated;
            icon.style.transform = rotated ? "rotate(180deg)" : "rotate(0deg)";
        });
    });
}

function loadingAnimation(){
    gsap.from('.page',{
        transform:'scaleX(0.7) scaleY(0.2)',
        borderRadius:'100px',
        duration:1
    })
}

locomotiveAnimation()
navAnimation()
page2Animation()
page3videoAnimation()
page4Animation()
imghover()
page9Scroller()
page8Iconrotation()
loadingAnimation()