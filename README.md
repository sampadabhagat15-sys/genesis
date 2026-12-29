
<div align="center">

# G E N E S I S

### A Procedural Universe

*Before everything, there was nothing.*

An immersive cinematic journey through the birth, evolution, consciousness, destruction and rebirth of the universe.

![Three.js](https://img.shields.io/badge/Three.js-WebGL-black?style=for-the-badge&logo=three.js)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-Build_Tool-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![GLSL](https://img.shields.io/badge/GLSL-Custom_Shaders-5586A4?style=for-the-badge)
![GSAP](https://img.shields.io/badge/GSAP-Animation-88CE02?style=for-the-badge)
![Web Audio API](https://img.shields.io/badge/Web_Audio_API-Procedural_Audio-FF6B35?style=for-the-badge)

<br>

<img src="docs/screenshots/Opening%20screen.png" width="100%" alt="GENESIS Opening Screen">

**Five Chapters · 45 Seconds · One Universe**

*Headphones recommended for the complete experience.*

</div>

---

## Overview

GENESIS is a browser-based cinematic experience that explores the cycle of existence through real-time 3D graphics, procedural particle systems, custom GPU shaders and an original synthesized soundtrack.

Rather than relying on pre-rendered videos, imported 3D models or recorded music, GENESIS generates its visual and auditory experience programmatically inside the browser.

The project combines creative coding, computer graphics, mathematics and sound synthesis to transform an abstract narrative into an immersive digital experience.

## The Five Chapters

### Chapter I — The Void

> Before everything, there was nothing.

<img src="docs/screenshots/Chapter%20I%20-%20The%20Void.png" width="100%" alt="The Void">

An infinite darkness containing the earliest traces of cosmic energy. Particles gather as atmospheric tension builds toward the birth of existence.

### Chapter II — Creation

> And from nothing, everything emerged.

<img src="docs/screenshots/Chapter%20II%20-%20Creation.png" width="100%" alt="Creation">

A dramatic cosmic explosion gives rise to a swirling galaxy, representing the emergence of matter, energy and structure.

### Chapter III — Consciousness

> And the universe opened its eyes.

<img src="docs/screenshots/Chapter%20III%20-%20Consciousness.png" width="100%" alt="Consciousness">

Cosmic particles form an enormous eye, symbolizing the emergence of awareness. Subtle pointer interactions and a synchronized heartbeat bring the scene to life.

### Chapter IV — Destruction

> Even eternity must come to an end.

<img src="docs/screenshots/Chapter%20IV%20-%20Destruction.png" width="100%" alt="Destruction">

A black hole consumes surrounding matter through a stylized accretion disk, luminous photon ring and opposing particle jets.

### Chapter V — Rebirth

> For every ending is another beginning.

<img src="docs/screenshots/Chapter%20V%20-%20Rebirth.png" width="100%" alt="Rebirth">

A golden phoenix emerges from the remnants of destruction, representing renewal and transformation, before dissolving into a final energy core.

---

## Features

- Five procedurally generated cinematic scenes
- GPU-driven particle animations
- Custom GLSL vertex and fragment shaders
- Real-time WebGL rendering
- Bloom post-processing and luminous particle effects
- Cinematic chapter transitions
- Smooth camera movement and pointer interaction
- Procedurally synthesized soundtrack
- Chapter-specific sound effects
- Synchronized visual and auditory storytelling
- Cinematic opening interface
- Manual replay functionality
- No external audio files or API keys required

## Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript (ES6+) | Application logic and scene orchestration |
| Three.js | Real-time 3D rendering |
| WebGL | GPU-accelerated graphics |
| GLSL | Custom particle shaders and visual effects |
| GSAP | Cinematic transitions and animation |
| Web Audio API | Procedural music and sound synthesis |
| Vite | Development server and production bundling |
| HTML5 & CSS3 | Interface, typography and visual overlays |

## System Architecture

```mermaid
flowchart TD
    A[User Interface] --> B[Animation Orchestrator]
    B --> C[Scene Management]
    B --> D[Procedural Audio Engine]
    C --> E[The Void]
    C --> F[Creation]
    C --> G[Consciousness]
    C --> H[Destruction]
    C --> I[Rebirth]
    E --> J[Three.js Renderer]
    F --> J
    G --> J
    H --> J
    I --> J
    J --> K[GLSL Shaders and GPU]
    K --> L[Bloom Post-Processing]
    L --> M[Browser Display]
    D --> N[Oscillators and Filtered Noise]
    N --> O[Gain Envelopes and Compression]
    O --> P[Audio Output]
```

## Engineering Highlights

### GPU-Driven Particle Systems

GENESIS uses custom buffer attributes and GLSL shaders to calculate particle movement and appearance on the GPU.

This approach enables complex particle formations without requiring individual JavaScript updates for every particle on every frame.

### Procedural Geometry

Cosmic structures are generated mathematically using trigonometric functions, randomized distributions and interpolation.

The galaxy, cosmic eye, black hole and phoenix are generated through code rather than imported 3D models.

### Shader-Based Animation

Custom vertex and fragment shaders control:

- Particle positions and movement
- Shape transformations
- Color interpolation
- Particle size and transparency
- Energy pulses and luminous effects
- Particle dissolution

### Cinematic Orchestration

A centralized animation timeline coordinates scene visibility, camera movement, chapter narration, bloom intensity and cinematic transitions.

GSAP provides smooth interpolation between visual states.

### Procedural Sound Design

The original soundtrack is synthesized in real time using the Web Audio API.

The audio engine combines:

- Sine and triangle wave oscillators
- Layered harmonic frequencies
- Filtered procedural noise
- Frequency modulation through scheduled ramps
- Gain envelopes
- Dynamic range compression
- Scheduled cinematic sound effects

Each chapter has a distinct sonic identity, from the atmospheric drone of The Void to the ascending harmonies of Rebirth.

No prerecorded soundtrack is required.

## Cinematic Timeline

| Chapter | Time | Visual Experience | Audio Experience |
|---|---|---|---|
| I — The Void | 0–6s | Cosmic energy buildup | Atmospheric drone |
| II — Creation | 6–15s | Explosion and galaxy formation | Bass impact and cosmic harmonies |
| III — Consciousness | 15–25s | Cosmic eye formation | Ethereal tones and heartbeat |
| IV — Destruction | 25–35s | Black hole and gravitational collapse | Dark rumbling and bass |
| V — Rebirth | 35–45s | Phoenix formation and dissolution | Ascending harmonic crescendo |

## Project Structure

```text
genesis/
├── docs/
│   └── screenshots/
├── public/
│   └── genesis.svg
├── src/
│   ├── core/
│   │   ├── renderer.js
│   │   └── audio.js
│   ├── scenes/
│   │   ├── void.js
│   │   ├── creation.js
│   │   ├── consciousness.js
│   │   ├── destruction.js
│   │   └── rebirth.js
│   ├── main.js
│   └── style.css
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js compatible with Vite 8
- npm
- A modern browser with WebGL support

### Installation

Clone the repository:

```bash
git clone https://github.com/sampadabhagat15-sys/genesis.git
```

Navigate to the project directory:

```bash
cd genesis
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

Click **Begin Experience** to activate the cinematic sequence and its soundtrack.

### Production Build

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Performance Considerations

GENESIS uses GPU-based particle processing, buffer geometries and shader-driven animation to support complex visual formations.

Rendering performance may vary depending on the device, graphics hardware, browser and display resolution.

The experience is best viewed on a modern desktop or laptop browser with hardware acceleration enabled.

## Future Enhancements

- Adaptive graphics quality
- Mobile performance optimization
- Additional procedural cosmic environments
- Spatial audio effects
- Expanded interactive storytelling

## Author

**Sampada Bhagat**

Computer Science and Engineering Student

[GitHub](https://github.com/sampadabhagat15-sys)

## Acknowledgements

Built using Three.js, GSAP, Vite and the Web Audio API.

Inspired by the mysteries of the universe and the intersection of mathematics, technology and digital art.

---

<div align="center">

### G E N E S I S

*For every ending is another beginning.*

If you enjoyed this project, consider giving the repository a star.

</div>
