
import * as THREE from 'three';

export function createConsciousness(scene) {

    const group = new THREE.Group();
    scene.add(group);
    group.visible = false;

    const count = 30000;

    const positions = new Float32Array(count * 3);
    const starts = new Float32Array(count * 3);
    const targets = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const types = new Float32Array(count);
    const seeds = new Float32Array(count);

    const blue = new THREE.Color('#2979ff');
    const cyan = new THREE.Color('#36e8ff');
    const gold = new THREE.Color('#ffba55');
    const violet = new THREE.Color('#9164ff');
    const white = new THREE.Color('#c8dcff');

    for (let i = 0; i < count; i++) {

        const j = i * 3;

        // Starting galaxy configuration
        const galaxyRadius =
            Math.pow(Math.random(), 1.5) * 7;

        const galaxyAngle =
            (i % 5) / 5 * Math.PI * 2 +
            galaxyRadius * 1.05 - 1.5;

        starts[j] =
            Math.cos(galaxyAngle) * galaxyRadius;

        starts[j + 1] =
            Math.sin(galaxyAngle) * galaxyRadius * 0.6;

        starts[j + 2] =
            Math.sin(galaxyAngle) * galaxyRadius * 0.8;

        let x, y, z, color;

        const angle = Math.random() * Math.PI * 2;

        // 1. Detailed radial iris
        if (i < 18000) {

            const radius =
                0.85 + Math.random() * 1.65;

            const filament =
                Math.floor(Math.random() * 380);

            const a =
                filament / 380 * Math.PI * 2 +
                Math.sin(radius * 5 + filament) * 0.025;

            x = Math.cos(a) * radius;
            y = Math.sin(a) * radius;
            z = 0.4 - radius * radius * 0.045;

            color = radius < 1.3
                ? gold.clone().lerp(
                    cyan,
                    (radius - 0.85) / 0.45
                )
                : cyan.clone().lerp(
                    blue,
                    (radius - 1.3) / 1.2
                );

            types[i] = 1;
        }

        // 2. Outer iris boundary
        else if (i < 20500) {

            const radius =
                2.48 + Math.random() * 0.13;

            x = Math.cos(angle) * radius;
            y = Math.sin(angle) * radius;
            z = 0.1;

            color = blue.clone().lerp(
                violet,
                Math.random()
            );

            types[i] = 1;
        }

        // 3. Almond-shaped eye surface
        else if (i < 26000) {

            do {
                x = (Math.random() - 0.5) * 12;

                const height =
                    2.85 * Math.pow(
                        Math.max(0, 1 - (x / 6) ** 2),
                        0.85
                    );

                y = (Math.random() - 0.5) * height * 2;

            } while (x * x + y * y < 2.65 ** 2);

            z = -0.25 + Math.random() * 0.3;

            color = white.clone().lerp(
                violet,
                Math.random() * 0.65
            ).multiplyScalar(0.35);

            types[i] = 0;
        }

        // 4. Glowing eyelid contours
        else if (i < 29000) {

            const t = Math.random() * 2 - 1;

            x = t * 6;

            y = 2.85 *
                Math.pow(1 - t * t, 0.85) *
                (i % 2 === 0 ? 1 : -1);

            y += (Math.random() - 0.5) * 0.12;

            z = Math.random() * 0.2;

            color = cyan.clone().lerp(
                violet,
                Math.random()
            );

            types[i] = 0;
        }

        // 5. Floating cosmic dust
        else {

            const radius =
                6 + Math.random() * 6;

            x = Math.cos(angle) * radius;
            y = Math.sin(angle) * radius * 0.65;
            z = (Math.random() - 0.5) * 4;

            color = violet.clone().multiplyScalar(0.5);

            types[i] = 2;
        }

        targets[j] = x;
        targets[j + 1] = y;
        targets[j + 2] = z;

        colors[j] = color.r;
        colors[j + 1] = color.g;
        colors[j + 2] = color.b;

        sizes[i] = 0.7 + Math.random() * 1.5;
        seeds[i] = Math.random();
    }

    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute(
        'position',
        new THREE.BufferAttribute(positions, 3)
    );

    geometry.setAttribute(
        'aStart',
        new THREE.BufferAttribute(starts, 3)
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

    geometry.setAttribute(
        'aType',
        new THREE.BufferAttribute(types, 1)
    );

    geometry.setAttribute(
        'aSeed',
        new THREE.BufferAttribute(seeds, 1)
    );

    const material = new THREE.ShaderMaterial({

        uniforms: {
            uTime: { value: 0 },
            uMorph: { value: 0 },
            uBlink: { value: 1 },
            uDilation: { value: 1 },
            uMouse: {
                value: new THREE.Vector2()
            },
            uPixelRatio: {
                value: Math.min(
                    window.devicePixelRatio,
                    1.5
                )
            }
        },

        vertexShader: `
            attribute vec3 aStart;
            attribute vec3 aTarget;
            attribute vec3 aColor;
            attribute float aSize;
            attribute float aType;
            attribute float aSeed;

            uniform float uTime;
            uniform float uMorph;
            uniform float uBlink;
            uniform float uDilation;
            uniform vec2 uMouse;
            uniform float uPixelRatio;

            varying vec3 vColor;
            varying float vAlpha;

            void main() {

                vec3 target = aTarget;

                float radius = length(target.xy);

                // Iris movement and pupil dilation
                if (aType > 0.5 && aType < 1.5) {

                    float normalizedRadius =
                        clamp(
                            (radius - 0.85) / 1.65,
                            0.0,
                            1.0
                        );

                    float newRadius = mix(
                        0.85 * uDilation,
                        2.5,
                        normalizedRadius
                    );

                    if (radius < 2.48) {
                        target.xy *=
                            newRadius / max(radius, 0.001);
                    }

                    target.x += uMouse.x * 0.75;
                    target.y += uMouse.y * 0.22;

                    float wave = sin(
                        radius * 12.0 -
                        uTime * 3.5
                    );

                    target.z += wave * 0.045;
                }

                // Blinking motion
                if (aType < 1.5) {
                    target.y *= uBlink;
                }

                // Floating cosmic dust
                if (aType > 1.5) {

                    target.x += sin(
                        uTime * 0.3 + aSeed * 30.0
                    ) * 0.2;

                    target.y += cos(
                        uTime * 0.4 + aSeed * 20.0
                    ) * 0.2;
                }

                vec3 p = mix(
                    aStart,
                    target,
                    uMorph
                );

                // Turbulence during transformation
                float turbulence =
                    sin(uMorph * 3.14159265);

                p.x += sin(
                    aSeed * 100.0 + uTime * 3.0
                ) * turbulence * 0.7;

                p.y += cos(
                    aSeed * 80.0 + uTime * 2.0
                ) * turbulence * 0.7;

                vec4 mvPosition =
                    modelViewMatrix * vec4(p, 1.0);

                gl_Position =
                    projectionMatrix * mvPosition;

                gl_PointSize = clamp(
                    aSize * uPixelRatio *
                    (22.0 / max(1.0, -mvPosition.z)),
                    1.0,
                    6.0
                );

                float pulse = 0.75 + 0.25 *
                    sin(radius * 10.0 - uTime * 3.0);

                vColor = aColor * pulse;

                vAlpha = 0.85;

                if (aType > 0.5 && aType < 1.5) {
                    vAlpha *= mix(
                        1.0,
                        smoothstep(0.1, 0.6, uBlink),
                        uMorph
                    );
                }
            }
        `,

        fragmentShader: `
            varying vec3 vColor;
            varying float vAlpha;

            void main() {

                float d =
                    length(gl_PointCoord - vec2(0.5));

                if (d > 0.5) discard;

                float glow = exp(-d * d * 20.0);

                float alpha = glow *
                    (1.0 - smoothstep(0.3, 0.5, d));

                gl_FragColor = vec4(
                    vColor * 1.5,
                    alpha * vAlpha
                );
            }
        `,

        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

    const eye = new THREE.Points(
        geometry,
        material
    );

    eye.frustumCulled = false;
    group.add(eye);

    const smoothMouse = new THREE.Vector2();

    function update(time, mouse) {

        material.uniforms.uTime.value = time;

        material.uniforms.uMorph.value =
            THREE.MathUtils.smoothstep(
                time,
                0,
                3
            );

        // Smooth cursor tracking
        smoothMouse.x +=
            (mouse.x - smoothMouse.x) * 0.05;

        smoothMouse.y +=
            (mouse.y - smoothMouse.y) * 0.05;

        material.uniforms.uMouse.value.copy(
            smoothMouse
        );

        // Pupil reacts to cursor proximity
        const distance = Math.min(
            1,
            smoothMouse.length()
        );

        material.uniforms.uDilation.value =
            1.25 - distance * 0.45 +
            Math.sin(time * 1.5) * 0.06;

        // Natural periodic blinking
        const blinkPhase = (time - 3) % 4.5;

        let blink = 1;

        if (
            time > 3 &&
            blinkPhase >= 0 &&
            blinkPhase < 0.35
        ) {

            blink = 1 - Math.sin(
                blinkPhase / 0.35 * Math.PI
            ) * 0.97;
        }

        material.uniforms.uBlink.value = blink;

        group.rotation.y = smoothMouse.x * 0.06;
        group.rotation.x = -smoothMouse.y * 0.04;
    }

    return { group, update };
}
