
import * as THREE from 'three';

export function createCreation(scene) {

    const group = new THREE.Group();
    scene.add(group);

    group.visible = false;

    const count = 30000;

    const positions = new Float32Array(count * 3);
    const directions = new Float32Array(count * 3);
    const targets = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    const innerColor = new THREE.Color('#ffcf80');
    const middleColor = new THREE.Color('#bd65ff');
    const outerColor = new THREE.Color('#426dff');

    // Generate the future galaxy
    for (let i = 0; i < count; i++) {

        const i3 = i * 3;

        const radius = Math.pow(Math.random(), 1.5) * 7;
        const arm = i % 5;

        const angle =
            arm / 5 * Math.PI * 2 +
            radius * 1.05;

        const spread = 0.12 + radius * 0.07;

        targets[i3] =
            Math.cos(angle) * radius +
            (Math.random() - 0.5) * spread * 2;

        targets[i3 + 1] =
            (Math.random() - 0.5) *
            (0.25 + Math.exp(-radius) * 0.8);

        targets[i3 + 2] =
            Math.sin(angle) * radius +
            (Math.random() - 0.5) * spread * 2;

        // Random explosion direction
        const direction = new THREE.Vector3(
            Math.random() - 0.5,
            Math.random() - 0.5,
            Math.random() - 0.5
        ).normalize();

        const speed = 0.5 + Math.random() * 1.5;

        directions[i3] = direction.x * speed;
        directions[i3 + 1] = direction.y * speed;
        directions[i3 + 2] = direction.z * speed;

        // Galaxy colour gradient
        const mixedColor = radius < 3
            ? innerColor.clone().lerp(middleColor, radius / 3)
            : middleColor.clone().lerp(outerColor, (radius - 3) / 4);

        colors[i3] = mixedColor.r;
        colors[i3 + 1] = mixedColor.g;
        colors[i3 + 2] = mixedColor.b;

        sizes[i] = 0.6 + Math.random() * 1.8;
    }

    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute(
        'position',
        new THREE.BufferAttribute(positions, 3)
    );

    geometry.setAttribute(
        'aDirection',
        new THREE.BufferAttribute(directions, 3)
    );

    geometry.setAttribute(
        'aTarget',
        new THREE.BufferAttribute(targets, 3)
    );

    geometry.setAttribute(
        'aColor',
        new THREE.BufferAttribute(colors, 3)
    );

    geometry.setAttribute(
        'aSize',
        new THREE.BufferAttribute(sizes, 1)
    );

    // GPU particle animation
    const material = new THREE.ShaderMaterial({

        uniforms: {
            uTime: { value: 0 },
            uExplosion: { value: 0 },
            uFormation: { value: 0 },
            uPixelRatio: {
                value: Math.min(window.devicePixelRatio, 1.5)
            }
        },

        vertexShader: `
            attribute vec3 aDirection;
            attribute vec3 aTarget;
            attribute vec3 aColor;
            attribute float aSize;

            uniform float uTime;
            uniform float uExplosion;
            uniform float uFormation;
            uniform float uPixelRatio;

            varying vec3 vColor;

            void main() {

                vec3 exploded =
                    aDirection * uExplosion;

                vec3 galaxy = aTarget;

                float radius = length(galaxy.xz);

                float angle =
                    uTime * 0.22 /
                    (1.0 + radius * 0.15);

                float s = sin(angle);
                float c = cos(angle);

                galaxy.xz = mat2(c, -s, s, c) * galaxy.xz;

                vec3 finalPosition = mix(
                    exploded,
                    galaxy,
                    uFormation
                );

                vec4 mvPosition =
                    modelViewMatrix *
                    vec4(finalPosition, 1.0);

                gl_Position =
                    projectionMatrix * mvPosition;

                gl_PointSize = clamp(
                    aSize * uPixelRatio *
                    (22.0 / max(1.0, -mvPosition.z)),
                    1.0,
                    8.0
                );

                vColor = mix(
                    vec3(1.0, 0.85, 0.65),
                    aColor,
                    uFormation
                );
            }
        `,

        fragmentShader: `
            varying vec3 vColor;

            void main() {

                float d =
                    length(gl_PointCoord - vec2(0.5));

                if (d > 0.5) discard;

                float glow = exp(-d * d * 18.0);
                float alpha =
                    glow * (1.0 - smoothstep(0.3, 0.5, d));

                gl_FragColor = vec4(
                    vColor * 1.8,
                    alpha * 0.8
                );
            }
        `,

        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

    const galaxy = new THREE.Points(geometry, material);

    // Positions are generated in the shader
    galaxy.frustumCulled = false;

    galaxy.rotation.x = 0.65;

    group.add(galaxy);

    // Expanding cosmic shockwaves
    const shockwaves = [];

    for (let i = 0; i < 3; i++) {

        const ring = new THREE.Mesh(
            new THREE.RingGeometry(0.96, 1.0, 128),

            new THREE.MeshBasicMaterial({
                color: i === 0 ? 0xffddaa : 0x7799ff,
                transparent: true,
                opacity: 0,
                side: THREE.DoubleSide,
                blending: THREE.AdditiveBlending,
                depthWrite: false
            })
        );

        ring.rotation.x = i * 0.6;

        group.add(ring);
        shockwaves.push(ring);
    }

    function update(time) {

        material.uniforms.uTime.value = time;

        const explosion = Math.min(time * 3.5, 10);

        material.uniforms.uExplosion.value = explosion;

        const formation = THREE.MathUtils.smoothstep(
            time,
            2.0,
            7.0
        );

        material.uniforms.uFormation.value = formation;

        galaxy.rotation.x =
            0.65 + Math.sin(time * 0.25) * 0.1;

        galaxy.rotation.z =
            Math.sin(time * 0.15) * 0.15;

        shockwaves.forEach((ring, i) => {

            const t = time - i * 0.35;

            ring.visible = t >= 0 && t < 3;

            if (ring.visible) {

                ring.scale.setScalar(0.2 + t * 5);

                ring.material.opacity =
                    Math.max(0, 1 - t / 3) * 0.5;
            }
        });
    }

    return { group, update };
}
