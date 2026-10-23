
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

let open = false;

menuBtn.addEventListener("click", () => {

    open = !open;

    if(open){

        mobileMenu.classList.remove("translate-x-full");
        mobileMenu.classList.add("translate-x-0");

        menuBtn.innerHTML = 
        '<i class="fa-solid fa-xmark"></i>';

    }
    else{

        mobileMenu.classList.remove("translate-x-0");
        mobileMenu.classList.add("translate-x-full");

        menuBtn.innerHTML = 
        '<i class="fa-solid fa-bars"></i>';

    }

});



const resumeBtns = document.querySelectorAll('.resume-btn');
const resumeDetails = document.querySelectorAll('.resume-detail');

resumeBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
        // 1. Reset all button styles to inactive state
        resumeBtns.forEach(b => {
            b.classList.remove('border-main-neon', 'text-main-neon');
            b.classList.add('border-bg-second', 'text-white');
        });
        
        // 2. Apply active Tailwind styles to the clicked button
        btn.classList.remove('border-bg-second', 'text-white');
        btn.classList.add('border-main-neon', 'text-main-neon');

        // 3. Hide all detail content panes
        resumeDetails.forEach(detail => {
            detail.classList.remove('block');
            detail.classList.add('hidden');
        });
        
        // 4. Reveal the matching detail content pane
        if (resumeDetails[idx]) {
            resumeDetails[idx].classList.remove('hidden');
            resumeDetails[idx].classList.add('block');
        }
    });
});




 document.addEventListener("DOMContentLoaded", () => {
        const resumeBtns = document.querySelectorAll('.resume-btn');
        const resumeDetails = document.querySelectorAll('.resume-detail');

        // Check if elements exist on the page to prevent errors
        if (resumeBtns.length === 0 || resumeDetails.length === 0) {
            console.error("Tab elements not found! Check your class names.");
            return;
        }

        resumeBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const targetTabId = btn.getAttribute('data-tab');
                const targetPane = document.getElementById(targetTabId);

                // If a matching pane isn't found, stop here
                if (!targetPane) {
                    console.error(`No matching pane found for ID: ${targetTabId}`);
                    return; 
                }

                // 1. Reset all button styles back to standard inactive state
                resumeBtns.forEach(b => {
                    b.className = "resume-btn w-full h-[5.5rem] bg-bg-second/40 border border-gray-700/60 text-white text-[1.6rem] font-semibold rounded-xl cursor-pointer transition-all duration-300 hover:border-main-neon/50 hover:text-main-neon";
                });
                
                // 2. Apply active focus styles to the clicked button
                btn.className = "resume-btn w-full h-[5.5rem] bg-bg-second border border-main-neon text-main-neon text-[1.6rem] font-semibold rounded-xl cursor-pointer transition-all duration-300 shadow-[0_0_15px_rgba(124,240,61,0.1)]";

                // 3. Hide all details panes completely
                resumeDetails.forEach(detail => {
                    detail.classList.add('hidden');
                    detail.classList.remove('block');
                });
                
                // 4. Reveal the targeted pane matching the data-tab attribute
                targetPane.classList.remove('hidden');
                targetPane.classList.add('block');
            });
        });
    });









     const words = [
        "Frontend Developer",
        "React Developer",
        "UI/UX Developer",
        "Web Developer"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const typingText = document.getElementById("typing-text");

    function typeEffect() {

        const currentWord = words[wordIndex];

        if (!isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;

            if (charIndex === currentWord.length) {
                isDeleting = true;
                setTimeout(typeEffect, 1500);
                return;
            }

        } else {

            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;

            if (charIndex === 0) {
                isDeleting = false;
                wordIndex++;

                if (wordIndex === words.length) {
                    wordIndex = 0;
                }
            }
        }

        setTimeout(typeEffect, isDeleting ? 50 : 100);
    }

    typeEffect();