// --- FINAL SCRIPT FOR STELLAR STORIES (CORRECTED) ---

// ===================================
//  ASTEROID INTERACTION LOGIC
// ===================================
const popSound = document.getElementById('pop-sound');

function popAsteroid(id) {
    const asteroidImg = document.getElementById('asteroid' + id);
    const asteroidWrapper = document.getElementById('asteroid' + id + '-wrapper');
    if (asteroidImg && !asteroidImg.classList.contains('popped')) {
        asteroidImg.classList.add('popped');
        if (popSound) {
            popSound.currentTime = 0;
            popSound.play();
        }
        setTimeout(() => {
            asteroidWrapper.style.visibility = 'hidden';
        }, 1000);
        setTimeout(() => {
            asteroidImg.classList.remove('popped');
            asteroidWrapper.style.visibility = 'visible';
        }, 4000); 
    }
}


// ===================================
//  INTRO SLIDESHOW LOGIC (CORRECT VERSION)
// ===================================
const slideshow = document.querySelector(".slideshow-container");
if (slideshow) {
    let slideIndex = 1;
    const slides = document.getElementsByClassName("slide");

    // This is the correct function for the single "What Happened Next?" button
    function nextIntroSlide() {
        if (slideIndex >= slides.length) {
            window.location.href = 'sneeze.html';
        } else {
            const currentSlide = slides[slideIndex - 1];
            currentSlide.classList.add('flip-out-right');
            setTimeout(() => {
                currentSlide.style.display = 'none';
                currentSlide.classList.remove('flip-out-right');
                slides[slideIndex].style.display = 'block';
                slideIndex++;
            }, 700);
        }
    }
}


// ===================================
//  SNEEZE PAGE SLIDER LOGIC (MAGIC NUMBER METHOD)
// ===================================

const sneezeSlider = document.getElementById('sneeze-slider');
if (sneezeSlider) {
    const imageBefore = document.getElementById('sneeze-image-before');
    const imageAfter = document.getElementById('sneeze-image-after');
    const sneezeButtons = document.getElementById('sneeze-buttons');
    const popSound = document.getElementById('pop-sound');

    sneezeSlider.addEventListener('input', () => {
        const value = sneezeSlider.value;
        
        imageBefore.style.opacity = 1 - (value / 100);

        if (value >= 100) {
            imageBefore.style.opacity = '0';
            imageAfter.style.opacity = '1';
            
            sneezeButtons.style.display = 'block';
            sneezeSlider.disabled = true;
            sneezeSlider.style.display = 'none';

            if (popSound) {
                popSound.currentTime = 0;
                popSound.play();
            }
        }
    });
}

// ===================================
//  CME PAGE SLIDER LOGIC (CORRECTED)
// ===================================

const cmeSlider = document.getElementById('cme-slider');
if (cmeSlider) {
    const cmeImageBefore = document.getElementById('cme-image-before');
    const cmeImageAfter = document.getElementById('cme-image-after');
    const cmeButtons = document.getElementById('cme-buttons');
    const popSound = document.getElementById('pop-sound'); // We can re-use the same sound

    // The automatic sizing logic has been correctly removed.

    // Slider Interaction Logic
    cmeSlider.addEventListener('input', () => {
        const value = cmeSlider.value;
        cmeImageBefore.style.opacity = 1 - (value / 100);

        if (value >= 100) {
            cmeImageBefore.style.opacity = '0';
            cmeImageAfter.style.opacity = '1';
            
            cmeButtons.style.display = 'block';
            cmeSlider.disabled = true;
            cmeSlider.style.display = 'none';

            if (popSound) {
                popSound.currentTime = 0;
                popSound.play();
            }
        }
    });
}