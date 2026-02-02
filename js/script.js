/**
 * Wildlife Conservation Slider - Professional JavaScript
 * Author: Mosabbir Sadik
 * Description: Advanced 3D displacement slider with GSAP animations
 * Auto-play: 5 seconds interval
 */

// Configuration
const CONFIG = {
    autoPlayInterval: 5000, // 5 seconds
    transitionDuration: 1,
    textAnimationDuration: 0.5
};

/**
 * Creates pagination buttons based on the number of slides
 */
function buildPagination(totalSlides) {
    const pagination = document.getElementById('pagination');
    if (!pagination) {
        return [];
    }

    pagination.innerHTML = '';

    if (totalSlides <= 0) {
        pagination.classList.add('is-hidden');
        return [];
    }

    pagination.classList.remove('is-hidden');

    const fragment = document.createDocumentFragment();
    for (let i = 0; i < totalSlides; i++) {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.slide = i;
        button.setAttribute('aria-label', `Go to slide ${i + 1}`);
        if (i === 0) {
            button.classList.add('active');
        }
        fragment.appendChild(button);
    }

    pagination.appendChild(fragment);
    return Array.from(pagination.querySelectorAll('button'));
}

/**
 * Displacement Slider Class
 * Creates a WebGL-based image slider with displacement effects
 */
const displacementSlider = function(opts) {
    
    // Vertex Shader
    let vertex = `
        varying vec2 vUv;
        void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
    `;

    // Fragment Shader - Creates displacement effect
    let fragment = `
        varying vec2 vUv;
        uniform sampler2D currentImage;
        uniform sampler2D nextImage;
        uniform float dispFactor;

        void main() {
            vec2 uv = vUv;
            vec4 _currentImage;
            vec4 _nextImage;
            float intensity = 0.3;

            vec4 orig1 = texture2D(currentImage, uv);
            vec4 orig2 = texture2D(nextImage, uv);

            _currentImage = texture2D(currentImage, vec2(uv.x, uv.y + dispFactor * (orig2 * intensity)));
            _nextImage = texture2D(nextImage, vec2(uv.x, uv.y + (1.0 - dispFactor) * (orig1 * intensity)));

            vec4 finalTexture = mix(_currentImage, _nextImage, dispFactor);
            gl_FragColor = finalTexture;
        }
    `;

    // Initialize variables
    let images = opts.images;
    let image;
    let sliderImages = [];
    let parent = opts.parent;
    
    // Get dimensions
    let renderWidth = window.innerWidth;
    let renderHeight = window.innerHeight;

    // Setup WebGL Renderer
    let renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x23272A, 1.0);
    renderer.setSize(renderWidth, renderHeight);
    parent.appendChild(renderer.domElement);

    // Load textures
    let loader = new THREE.TextureLoader();
    loader.crossOrigin = "anonymous";

    images.forEach((img, index) => {
        let src = img.getAttribute('src');
        image = loader.load(src);
        image.magFilter = THREE.LinearFilter;
        image.minFilter = THREE.LinearFilter;
        sliderImages.push(image);
    });

    // Setup Scene
    let scene = new THREE.Scene();
    scene.background = new THREE.Color(0x23272A);
    
    // Setup Camera
    let camera = new THREE.OrthographicCamera(
        renderWidth / -2,
        renderWidth / 2,
        renderHeight / 2,
        renderHeight / -2,
        1,
        1000
    );
    camera.position.z = 1;

    // Create shader material
    let mat = new THREE.ShaderMaterial({
        uniforms: {
            dispFactor: { type: "f", value: 0.0 },
            currentImage: { type: "t", value: sliderImages[0] },
            nextImage: { type: "t", value: sliderImages[1] },
        },
        vertexShader: vertex,
        fragmentShader: fragment,
        transparent: true,
        opacity: 1.0
    });

    // Create plane geometry
    let geometry = new THREE.PlaneBufferGeometry(
        renderWidth,
        renderHeight,
        1
    );
    
    let object = new THREE.Mesh(geometry, mat);
    object.position.set(0, 0, 0);
    scene.add(object);

    // Event handling
    let addEvents = function() {
        const paginationEl = document.getElementById('pagination');
        let pagButtons = paginationEl ? Array.from(paginationEl.querySelectorAll('button')) : [];
        let isAnimating = false;
        let currentSlide = 0;
        let totalSlides = sliderImages.length;
        let autoPlayInterval;

        if (totalSlides === 0) {
            return;
        }

        function setActiveIndicator(slideId) {
            if (!pagButtons.length) return;
            pagButtons.forEach(btn => {
                const btnIndex = Number(btn.dataset.slide);
                btn.classList.toggle('active', btnIndex === slideId);
            });
        }

        function changeSlide(slideId) {
            if (isAnimating || slideId === currentSlide) return;
            
            isAnimating = true;
            currentSlide = slideId;

            setActiveIndicator(slideId);

            mat.uniforms.nextImage.value = sliderImages[slideId];
            mat.uniforms.nextImage.needsUpdate = true;

            gsap.to(mat.uniforms.dispFactor, {
                duration: CONFIG.transitionDuration,
                value: 1,
                ease: 'expo.inOut',
                onComplete: function() {
                    mat.uniforms.currentImage.value = sliderImages[slideId];
                    mat.uniforms.currentImage.needsUpdate = true;
                    mat.uniforms.dispFactor.value = 0.0;
                    isAnimating = false;
                }
            });

            // Animate text
            let slideTitleEl = document.getElementById('slide-title');
            let slideStatusEl = document.getElementById('slide-status');
            let nextSlideTitle = document.querySelectorAll(`[data-slide-title="${slideId}"]`)[0].innerHTML;
            let nextSlideStatus = document.querySelectorAll(`[data-slide-status="${slideId}"]`)[0].innerHTML;

            gsap.to(slideTitleEl, {
                duration: CONFIG.textAnimationDuration,
                autoAlpha: 0,
                y: 20,
                ease: 'expo.in',
                onComplete: function() {
                    slideTitleEl.innerHTML = nextSlideTitle;
                    gsap.to(slideTitleEl, {
                        duration: CONFIG.textAnimationDuration,
                        autoAlpha: 1,
                        y: 0
                    });
                }
            });

            gsap.to(slideStatusEl, {
                duration: CONFIG.textAnimationDuration,
                autoAlpha: 0,
                y: 20,
                ease: 'expo.in',
                onComplete: function() {
                    slideStatusEl.innerHTML = nextSlideStatus;
                    gsap.to(slideStatusEl, {
                        duration: CONFIG.textAnimationDuration,
                        autoAlpha: 1,
                        y: 0,
                        delay: 0.1
                    });
                }
            });
        }

        // Arrow buttons
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', function() {
                stopAutoPlay();
                let prevSlide = (currentSlide - 1 + totalSlides) % totalSlides;
                changeSlide(prevSlide);
                startAutoPlay();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                stopAutoPlay();
                let nextSlide = (currentSlide + 1) % totalSlides;
                changeSlide(nextSlide);
                startAutoPlay();
            });
        }

        // Pagination click events
        if (pagButtons.length) {
            pagButtons.forEach(btn => {
                btn.addEventListener('click', function() {
                    const targetSlide = Number(btn.dataset.slide);
                    if (Number.isNaN(targetSlide)) {
                        return;
                    }
                    stopAutoPlay();
                    changeSlide(targetSlide);
                    startAutoPlay();
                });
            });
        }

        // Auto-play functions (5 seconds)
        function startAutoPlay() {
            stopAutoPlay();
            autoPlayInterval = setInterval(() => {
                let nextSlide = (currentSlide + 1) % totalSlides;
                changeSlide(nextSlide);
            }, CONFIG.autoPlayInterval);
        }

        function stopAutoPlay() {
            if (autoPlayInterval) {
                clearInterval(autoPlayInterval);
            }
        }

        startAutoPlay();

        document.addEventListener('visibilitychange', function() {
            if (document.hidden) {
                stopAutoPlay();
            } else {
                startAutoPlay();
            }
        });
    };

    addEvents();

    // Window resize
    window.addEventListener('resize', function() {
        renderWidth = window.innerWidth;
        renderHeight = window.innerHeight;
        renderer.setSize(renderWidth, renderHeight);
        camera.left = renderWidth / -2;
        camera.right = renderWidth / 2;
        camera.top = renderHeight / 2;
        camera.bottom = renderHeight / -2;
        camera.updateProjectionMatrix();
    });

    // Animation loop
    let animate = function() {
        requestAnimationFrame(animate);
        renderer.render(scene, camera);
    };
    
    animate();
};

/**
 * Fallback Simple Slider (when WebGL fails)
 */
function createFallbackSlider() {
    console.log('%c🔄 Using fallback CSS slider...', 'color: #ffc107;');
    
    const sliderEl = document.getElementById('slider');
    const images = Array.from(sliderEl.querySelectorAll('img'));
    const pagButtons = Array.from(document.querySelectorAll('#pagination button'));
    let currentSlide = 0;
    let autoPlayInterval;
    
    // Show first image
    images.forEach((img, index) => {
        img.style.opacity = index === 0 ? '1' : '0';
        img.style.transition = 'opacity 1s ease-in-out';
        img.style.zIndex = index === 0 ? '5' : '0';
    });
    
    function setActivePagination(slideId) {
        if (!pagButtons.length) {
            return;
        }
        pagButtons.forEach(btn => {
            const btnIndex = Number(btn.dataset.slide);
            btn.classList.toggle('active', btnIndex === slideId);
        });
    }

    function changeSlide(slideId) {
        images.forEach((img, index) => {
            img.style.opacity = index === slideId ? '1' : '0';
            img.style.zIndex = index === slideId ? '5' : '0';
        });
        
        currentSlide = slideId;
        setActivePagination(slideId);
        
        // Update text
        let slideTitleEl = document.getElementById('slide-title');
        let slideStatusEl = document.getElementById('slide-status');
        let nextSlideTitle = document.querySelectorAll(`[data-slide-title="${slideId}"]`)[0];
        let nextSlideStatus = document.querySelectorAll(`[data-slide-status="${slideId}"]`)[0];
        
        if (slideTitleEl && nextSlideTitle) {
            slideTitleEl.innerHTML = nextSlideTitle.innerHTML;
        }
        if (slideStatusEl && nextSlideStatus) {
            slideStatusEl.innerHTML = nextSlideStatus.innerHTML;
        }
        
    }
    
    function startAutoPlay() {
        stopAutoPlay();
        autoPlayInterval = setInterval(() => {
            let nextSlide = (currentSlide + 1) % images.length;
            changeSlide(nextSlide);
        }, CONFIG.autoPlayInterval);
    }
    
    function stopAutoPlay() {
        if (autoPlayInterval) clearInterval(autoPlayInterval);
    }
    
    // Pagination buttons
    if (pagButtons.length) {
        pagButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                const targetSlide = Number(btn.dataset.slide);
                if (Number.isNaN(targetSlide)) {
                    return;
                }
                stopAutoPlay();
                changeSlide(targetSlide);
                startAutoPlay();
            });
        });
    }

    // Arrow buttons
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            stopAutoPlay();
            let prevSlide = (currentSlide - 1 + images.length) % images.length;
            changeSlide(prevSlide);
            startAutoPlay();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            stopAutoPlay();
            let nextSlide = (currentSlide + 1) % images.length;
            changeSlide(nextSlide);
            startAutoPlay();
        });
    }
    
    startAutoPlay();
    
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            stopAutoPlay();
        } else {
            startAutoPlay();
        }
    });
    
    console.log('%c✓ Fallback slider running!', 'color: #28a745;');
}

/**
 * Initialize when DOM is ready
 */
document.addEventListener('DOMContentLoaded', function() {
    
    console.log('%c🐾 Wildlife Conservation Slider ', 'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 10px 20px; font-size: 16px; border-radius: 5px;');
    console.log('%c👨‍💻 Developed by Mosabbir Sadik ', 'color: #4a9eff; font-weight: bold; font-size: 14px;');
    console.log('%c⏱️ Auto-play: 5 seconds ', 'color: #00d4ff; font-size: 12px;');
    
    const sliderEl = document.getElementById('slider');
    const sliderImages = Array.from(sliderEl.querySelectorAll('img'));
    
    if (sliderImages.length === 0) {
        console.error('No images found');
        document.body.classList.remove('loading');
        return;
    }

    buildPagination(sliderImages.length);
    
    // Check if required libraries are loaded
    const hasThreeJS = typeof THREE !== 'undefined';
    const hasGSAP = typeof gsap !== 'undefined';
    
    console.log('Libraries loaded:', { THREE: hasThreeJS, GSAP: hasGSAP });
    
    // Function to initialize slider
    function initSlider() {
        document.body.classList.remove('loading');
        
        if (hasThreeJS && hasGSAP) {
            try {
                new displacementSlider({
                    parent: sliderEl,
                    images: sliderImages
                });
                console.log('%c✓ WebGL Slider initialized! ', 'background: #28a745; color: white; padding: 5px 10px;');
            } catch (error) {
                console.warn('WebGL failed, using fallback:', error.message);
                createFallbackSlider();
            }
        } else {
            console.log('Libraries not available, using fallback slider');
            createFallbackSlider();
        }
    }
    
    // Wait for images to load
    let loadedImages = 0;
    let totalImages = sliderImages.length;
    
    sliderImages.forEach((img, index) => {
        if (img.complete) {
            loadedImages++;
            console.log(`Image ${index + 1}/${totalImages} already loaded`);
            if (loadedImages === totalImages) {
                setTimeout(initSlider, 100);
            }
        } else {
            img.onload = function() {
                loadedImages++;
                console.log(`Image ${index + 1}/${totalImages} loaded`);
                if (loadedImages === totalImages) {
                    setTimeout(initSlider, 100);
                }
            };
            img.onerror = function() {
                console.error(`Image ${index + 1} failed to load`);
                loadedImages++;
                if (loadedImages === totalImages) {
                    setTimeout(initSlider, 100);
                }
            };
        }
    });
    
    // Fallback timeout - initialize even if images fail
    setTimeout(function() {
        if (document.body.classList.contains('loading')) {
            console.warn('Loading timeout - forcing initialization');
            initSlider();
        }
    }, 5000);
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            const nextBtn = document.getElementById('nextBtn');
            if (nextBtn) nextBtn.click();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            const prevBtn = document.getElementById('prevBtn');
            if (prevBtn) prevBtn.click();
        }
    });
    
    // Touch swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    
    sliderEl.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    sliderEl.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const swipeThreshold = 50;
        
        if (touchEndX < touchStartX - swipeThreshold) {
            const nextBtn = document.getElementById('nextBtn');
            if (nextBtn) nextBtn.click();
        }
        if (touchEndX > touchStartX + swipeThreshold) {
            const prevBtn = document.getElementById('prevBtn');
            if (prevBtn) prevBtn.click();
        }
    }, { passive: true });
    
    // Mobile menu
    const burger = document.querySelector('.burger');
    if (burger) {
        burger.addEventListener('click', function() {
            const nav = document.querySelector('nav');
            nav.classList.toggle('active');
        });
    }
});
