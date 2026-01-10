import gsap from "gsap"

const tl = gsap.timeline({})

export const birdsAnimation = (target) => {
    tl.from(target, {
        y: "100vh",
        duration: 1,
        delay: 0.8,
        ease: "power1.out"
    })
}

export const opacityBirds = (target) => {
    tl.from(target, {
        opacity: 0,
        duration: 1,
        ease: "power1.out",
    }, "<")
}

export const BirdsFade = (target) => {
    tl.from(target, {
        y: "100vh",
        duration: 1,
        opacity:1,
        ease: "power1.out"
    },"<")
}

export const flyingBirds = (leftBirdRef, rightBirdRef) =>{
    tl.to(leftBirdRef.current, {
        x: "109vw",
        y: "-30vh",
        duration:3.5,
        delay:1.2,
        ease: "power1.in"
    })
    tl.to(rightBirdRef.current,{
        x: "-110vw",
        y: "-35vh",
        duration:3.5,
        ease: "power1.in"
    }, "<")
}

