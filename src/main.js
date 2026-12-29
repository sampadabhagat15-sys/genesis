
import './style.css';
import gsap from 'gsap';
import { createAudioEngine } from './core/audio.js';

const audio = createAudioEngine();

import {
    scene,
    camera,
    composer,
    renderer,
    bloomPass
} from './core/renderer.js';

import { createVoid } from './scenes/void.js';
import { createCreation } from './scenes/creation.js';
import { createConsciousness } from './scenes/consciousness.js';
import { createDestruction } from './scenes/destruction.js';
import { createRebirth } from './scenes/rebirth.js';

const voidScene = createVoid(scene);
const creationScene = createCreation(scene);
const consciousnessScene = createConsciousness(scene);
const destructionScene = createDestruction(scene);
const rebirthScene = createRebirth(scene);

// Cinematic interface
document.querySelector('#app').innerHTML = `
    <div class="cinematic">

        <div class="chapter">
            CHAPTER I — THE VOID
        </div>

        <h1 class="title">GENESIS</h1>

        <p class="subtitle">
            Before everything, there was nothing.
        </p>

        <div class="footer">
            A PROCEDURAL UNIVERSE
        </div>

        <div class="flash"></div>
        <div class="transition-veil"></div>

        <button class="replay">↻ REPLAY</button>

<div class="intro-screen">

    <div class="intro-label">
        A PROCEDURAL UNIVERSE
    </div>

    <h1 class="intro-title">
        GENESIS
    </h1>

    <p class="intro-description">
        A JOURNEY THROUGH EXISTENCE
    </p>

    <button class="begin-button">
        BEGIN EXPERIENCE
    </button>

    <p class="headphone-note">
        HEADPHONES RECOMMENDED
    </p>

</div>


    </div>
`;

const chapter = document.querySelector('.chapter');
const subtitle = document.querySelector('.subtitle');

gsap.from('.chapter', {
    opacity: 0,
    duration: 1.5
});

gsap.from('.title', {
    opacity: 0,
    y: 20,
    duration: 2
});

gsap.from('.subtitle', {
    opacity: 0,
    duration: 2,
    delay: 1
});

// Mouse interaction
const mouse = { x: 0, y: 0 };

window.addEventListener('pointermove', (event) => {

    mouse.x =
        (event.clientX / window.innerWidth) * 2 - 1;

    mouse.y =
        -(event.clientY / window.innerHeight) * 2 + 1;
});

let currentChapter = 1;

const veil = document.querySelector('.transition-veil');

function cinematicTransition(color, intensity = 0.8) {

    gsap.killTweensOf(veil);

    veil.style.background = `
        radial-gradient(
            ellipse at center,
            ${color} 0%,
            rgba(0, 0, 0, 0.95) 65%,
            #000 100%
        )
    `;

    gsap.fromTo(
        veil,
        { opacity: intensity },
        {
            opacity: 0,
            duration: 1.8,
            ease: 'power2.out'
        }
    );
}


function enterCreation() {

    currentChapter = 2;
    cinematicTransition('rgba(120, 140, 255, 0.25)', 0.65);

    voidScene.group.visible = false;
    creationScene.group.visible = true;

    chapter.textContent = 'CHAPTER II — CREATION';

    subtitle.textContent =
        'And from nothing, everything emerged.';

    gsap.fromTo('.chapter',
        { opacity: 0 },
        { opacity: 1, duration: 2 }
    );

    gsap.fromTo('.subtitle',
        { opacity: 0 },
        { opacity: 1, duration: 3, delay: 2 }
    );

    gsap.fromTo('.flash',
        { opacity: 0.85 },
        { opacity: 0, duration: 1.2, ease: 'power3.out' }
    );

    gsap.fromTo(bloomPass,
    { strength: 2.0 },
    {
        strength: 0.65,
        radius: 0.4,
        threshold: 0.35,
        duration: 3,
        ease: 'power2.out'
    }
);

    gsap.to(camera.position, {
        z: 20,
        duration: 5,
        ease: 'power2.out'
    });
}

function enterConsciousness() {

    currentChapter = 3;
    cinematicTransition('rgba(40, 180, 255, 0.25)', 0.85);

    creationScene.group.visible = false;
    consciousnessScene.group.visible = true;

    chapter.textContent =
        'CHAPTER III — CONSCIOUSNESS';

    subtitle.textContent =
        'And the universe opened its eyes.';

    gsap.fromTo('.chapter',
        { opacity: 0 },
        { opacity: 1, duration: 2 }
    );

    gsap.fromTo('.subtitle',
        { opacity: 0 },
        { opacity: 1, duration: 2.5, delay: 2 }
    );

    // Reduce bloom to reveal iris details
    gsap.to(bloomPass, {
        strength: 0.65,
        radius: 0.45,
        threshold: 0.3,
        duration: 2
    });

    // Cinematic camera movement
    gsap.to(camera.position, {
        z: 15,
        duration: 3,
        ease: 'power2.inOut'
    });
}

function enterDestruction() {

    currentChapter = 4;
    cinematicTransition('rgba(255, 65, 15, 0.2)', 0.9);

    consciousnessScene.group.visible = false;
    destructionScene.group.visible = true;

    chapter.textContent =
        'CHAPTER IV — DESTRUCTION';

    subtitle.textContent =
        'Even eternity must come to an end.';

    gsap.fromTo('.chapter',
        { opacity: 0 },
        { opacity: 1, duration: 2 }
    );

    gsap.fromTo('.subtitle',
        { opacity: 0 },
        { opacity: 1, duration: 2.5, delay: 2 }
    );

    gsap.to(bloomPass, {
    strength: 0.4,
    radius: 0.3,
    threshold: 0.5,
    duration: 2
});

    gsap.to(camera.position, {
        z: 19,
        duration: 3,
        ease: 'power2.inOut'
    });

    gsap.to('.chapter', {
        color: '#e3a18a',
        duration: 2
    });

    gsap.to('.subtitle', {
        color: '#d6b5a5',
        duration: 2
    });
}

function enterRebirth() {

    currentChapter = 5;
    cinematicTransition('rgba(255, 190, 60, 0.2)', 0.95);

    destructionScene.group.visible = false;
    rebirthScene.group.visible = true;

    chapter.textContent =
        'CHAPTER V — REBIRTH';

    subtitle.textContent =
        'For every ending is another beginning.';

    gsap.fromTo('.chapter',
        { opacity: 0 },
        { opacity: 1, duration: 2 }
    );

    gsap.fromTo('.subtitle',
        { opacity: 0 },
        { opacity: 1, duration: 2.5, delay: 3 }
    );

    gsap.to(bloomPass, {
        strength: 0.45,
        radius: 0.35,
        threshold: 0.4,
        duration: 2
    });

    gsap.to(camera.position, {
        z: 23,
        duration: 3,
        ease: 'power2.inOut'
    });

    gsap.to('.chapter', {
        color: '#e8c78a',
        duration: 2
    });

    gsap.to('.subtitle', {
        color: '#e5d4b5',
        duration: 2
    });
}
let startTime = 0;
let started = false;


const introScreen =
    document.querySelector('.intro-screen');

const beginButton =
    document.querySelector('.begin-button');



beginButton.addEventListener('click', async () => {

    if (started) return;

    beginButton.disabled = true;

    try {

        await audio.init();

        audio.play();

    } catch (error) {

        console.warn(
            'Audio initialization failed:',
            error
        );
    }

    startTime = performance.now();
    started = true;

    // Reveal the cinematic universe
    gsap.to(introScreen, {

        opacity: 0,
        duration: 1.5,
        ease: 'power2.inOut',

        onComplete: () => {
            introScreen.style.display = 'none';
        }
    });

    // Restart the opening text animations
    gsap.killTweensOf([
        '.chapter',
        '.title',
        '.subtitle'
    ]);

    gsap.fromTo(
        '.chapter',
        { opacity: 0 },
        { opacity: 1, duration: 1.5 }
    );

    gsap.fromTo(
        '.title',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 2 }
    );

    gsap.fromTo(
        '.subtitle',
        { opacity: 0 },
        { opacity: 1, duration: 2, delay: 1 }
    );
});

function animate() {

    if (!started) return;

    const time =
        (performance.now() - startTime) / 1000;

    // Chapter I: The Void
    if (time < 6) {

        voidScene.update(time);

        if (time >= 4) {

            const buildup = (time - 4) / 2;

            bloomPass.strength = 0.85 + buildup * 1.1;

            voidScene.group.scale.setScalar(
                1 - buildup * 0.65
            );
        }

        if (time >= 4.5) {

            const opacity = Math.max(
                0,
                1 - (time - 4.5) / 1.5
            );

            document.querySelector('.title')
                .style.opacity = opacity;

            subtitle.style.opacity = opacity;
        }
    }

    
// Chapter II: Creation
else if (time < 15) {

    if (currentChapter === 1) {
        enterCreation();
    }

    creationScene.update(time - 6);
}


// Chapter III: Consciousness
else if (time < 25) {

    if (currentChapter !== 3) {
        enterConsciousness();
    }

    consciousnessScene.update(
        time - 15,
        mouse
    );

    // Eye destabilizes before destruction
    if (time > 23) {

        const instability = (time - 23) / 2;

        consciousnessScene.group.rotation.z =
            Math.sin(time * 25) *
            instability * 0.025;

        consciousnessScene.group.scale.setScalar(
            1 - instability * 0.15
        );
    }
}


// Chapter IV: Destruction
else if (time < 35) {

    if (currentChapter !== 4) {
        enterDestruction();
    }

    destructionScene.update(time - 25);
}

// Chapter V: Rebirth
else {

    if (currentChapter !== 5) {
        enterRebirth();
    }

    rebirthScene.update(time - 35);
}



// Cinematic text fade before chapter changes

const chapterEnds = [6, 15, 25, 35, 45];

const remaining =
    chapterEnds[currentChapter - 1] - time;

if (remaining >= 0 && remaining < 1.2) {

    const fade = Math.max(0, remaining / 1.2);

    chapter.style.opacity = fade;
    subtitle.style.opacity = fade;
}

    // Smooth camera movement
    camera.position.x +=
        (mouse.x * 0.8 - camera.position.x) * 0.025;

    camera.position.y +=
        (mouse.y * 0.5 - camera.position.y) * 0.025;

// Camera vibration during gravitational collapse
if (time >= 25 && time < 28) {

    const intensity =
        (1 - (time - 25) / 3) * 0.045;

    camera.position.x +=
        Math.sin(time * 35) * intensity;

    camera.position.y +=
        Math.cos(time * 28) * intensity;
}

    camera.lookAt(0, 0, 0);

    composer.render();
}

renderer.setAnimationLoop(animate);

// Replay the cinematic sequence
document.querySelector('.replay')
    .addEventListener('click', () => {
        window.location.reload();
    });

