
import * as THREE from 'three';

export function createVoid(scene) {

    const group = new THREE.Group();
    scene.add(group);

    // 1. Central energy core
    const coreGeometry = new THREE.SphereGeometry(0.18, 48, 48);

    const coreMaterial = new THREE.MeshBasicMaterial({
        color: new THREE.Color(3, 4, 7)
    });

    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    group.add(core);

    // 2. Procedural energy glow
    const glowMaterial = new THREE.ShaderMaterial({
        uniforms: {
            uTime: { value: 0 }
        },

        vertexShader: `
            varying vec2 vUv;

            void main() {
                vUv = uv;

                gl_Position = projectionMatrix *
                    modelViewMatrix *
                    vec4(position, 1.0);
            }
        `,

        fragmentShader: `
            varying vec2 vUv;
            uniform float uTime;

            void main() {
                float d = length(vUv - 0.5) * 2.0;

                float glow = exp(-d * 6.0);
                float pulse = 0.8 + sin(uTime * 2.0) * 0.2;
                float fade = 1.0 - smoothstep(0.65, 1.0, d);

                vec3 color = vec3(0.25, 0.4, 1.0);

                gl_FragColor = vec4(
                    color * glow * 2.0,
                    glow * pulse * fade
                );
            }
        `,

        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

    const glow = new THREE.Mesh(
        new THREE.PlaneGeometry(5, 5),
        glowMaterial
    );

    group.add(glow);

    // 3. Background stars
    const starCount = 4000;
    const starPositions = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
        starPositions[i * 3] = (Math.random() - 0.5) * 250;
        starPositions[i * 3 + 1] = (Math.random() - 0.5) * 250;
        starPositions[i * 3 + 2] = -Math.random() * 200 - 5;
    }

    const starGeometry = new THREE.BufferGeometry();

    starGeometry.setAttribute(
        'position',
        new THREE.BufferAttribute(starPositions, 3)
    );

    const stars = new THREE.Points(
        starGeometry,
        new THREE.PointsMaterial({
            color: 0x9daeff,
            size: 0.09,
            transparent: true,
            opacity: 0.4,
            depthWrite: false
        })
    );

    group.add(stars);

    // 4. Orbiting energy particles
    const particleCount = 1500;
    const positions = new Float32Array(particleCount * 3);
    const orbitData = [];

    for (let i = 0; i < particleCount; i++) {
        orbitData.push({
            radius: 0.4 + Math.random() * 2.2,
            angle: Math.random() * Math.PI * 2,
            speed: 0.2 + Math.random() * 0.8,
            height: (Math.random() - 0.5) * 1.5
        });
    }

    const particleGeometry = new THREE.BufferGeometry();

    particleGeometry.setAttribute(
        'position',
        new THREE.BufferAttribute(positions, 3)
    );

    const particles = new THREE.Points(
        particleGeometry,
        new THREE.PointsMaterial({
            color: 0x6688ff,
            size: 0.025,
            transparent: true,
            opacity: 0.65,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        })
    );

    group.add(particles);

    // 5. Animation
    function update(time) {

        const pulse = 1 + Math.sin(time * 2) * 0.18;

        core.scale.setScalar(pulse);
        glow.scale.setScalar(pulse);
        glowMaterial.uniforms.uTime.value = time;

        stars.rotation.z = time * 0.003;

        for (let i = 0; i < particleCount; i++) {

            const p = orbitData[i];
            const angle = p.angle + time * p.speed;

            const radius =
                p.radius + Math.sin(time * 1.5 + i) * 0.1;

            positions[i * 3] =
                Math.cos(angle) * radius;

            positions[i * 3 + 1] =
                p.height + Math.sin(angle * 2) * 0.3;

            positions[i * 3 + 2] =
                Math.sin(angle) * radius;
        }

        particleGeometry.attributes.position.needsUpdate = true;

        particles.rotation.z = Math.sin(time * 0.2) * 0.3;
    }

    return { group, update };
}
