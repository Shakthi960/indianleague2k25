/**
 * Indian League 4 - Main Interaction Script
 */

let isTransitionTriggered = false;

window.addEventListener("wheel", function () {
    // 1. Initial Trigger Protection
    if (isTransitionTriggered) return;
    isTransitionTriggered = true;

    // 2. DOM Elements Mapping
    const elements = {
        logo:   document.getElementById("logo"),
        navbar: document.getElementById("navbar"),
        about:  document.getElementById("about"),
        intro:  document.getElementById("intro"),
        oval:   document.getElementById("oval")
    };

    // 3. Phase One: Disappear & Spin
    elements.about.classList.add("hide-text");
    elements.logo.style.transform = "translateX(-350px) rotate(-1080deg)";

    // 4. Phase Two: Layout Swap & Reappear
    setTimeout(() => {
        // Position Resets
        elements.logo.style.transform = "none";
        elements.oval.classList.add("swap-layout");

        // UI Reveal
        elements.navbar.style.top = "0";
        elements.intro.classList.add("move-down");

        // Text Animation In
        elements.about.classList.remove("hide-text");
        elements.about.classList.add("show-right");

        // Unlock Global Scrolling
        document.body.style.overflow = "auto";
    }, 1200);
});

// Smooth Scroll for Quick Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});