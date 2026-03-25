// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Ensure the video plays smoothly
document.addEventListener("DOMContentLoaded", () => {
    const video = document.getElementById("bg-video");
    // Ensure muted is explicitly set for modern browser auto-play policies
    video.muted = true;
    video.play().catch(e => console.error("Video autoplay prevented:", e));

    // Entry animation for hero text
    gsap.to(".hero-title", {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power3.out",
        delay: 0.5
    });

    gsap.to(".hero-subtitle", {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power3.out",
        delay: 0.8
    });

    // Darken video overlay as we scroll down to make text pop more
    gsap.to(".video-overlay", {
        scrollTrigger: {
            trigger: "#feature-1",
            start: "top center",
            end: "bottom center",
            scrub: true
        },
        background: "linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.6) 40%, rgba(0,0,0,0.9) 100%)"
    });

    // Animate the massive typography sections over the video
    const highlights = document.querySelectorAll(".highlight-section");
    
    highlights.forEach((section) => {
        const text = section.querySelector(".massive-text");
        const sub = section.querySelector(".highlight-subtitle");
        
        // Pin the text briefly for impact, fading in and out
        gsap.fromTo(text, 
            { opacity: 0, y: 100, scale: 0.9 },
            {
                opacity: 1, 
                y: 0, 
                scale: 1,
                scrollTrigger: {
                    trigger: section,
                    start: "top 70%",
                    end: "top 30%",
                    scrub: 1
                }
            }
        );
        
        // Fade out as it goes up
        gsap.to(text, {
            opacity: 0,
            y: -100,
            scrollTrigger: {
                trigger: section,
                start: "bottom 60%",
                end: "bottom 20%",
                scrub: 1
            }
        });

        if (sub) {
            gsap.fromTo(sub, 
                { opacity: 0, y: 50 },
                {
                    opacity: 1, y: 0,
                    scrollTrigger: {
                        trigger: section,
                        start: "top 60%",
                        end: "top 40%",
                        scrub: 1
                    }
                }
            );
            gsap.to(sub, {
                opacity: 0,
                y: -50,
                scrollTrigger: {
                    trigger: section,
                    start: "bottom 60%",
                    end: "bottom 20%",
                    scrub: 1
                }
            });
        }
    });

    // Specs grid stagger animation
    gsap.from(".spec-card", {
        scrollTrigger: {
            trigger: ".specs-section",
            start: "top 75%",
        },
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out"
    });
});
