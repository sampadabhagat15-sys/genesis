
import * as THREE from 'three';

export function createRebirth(scene) {

    const group = new THREE.Group();
    scene.add(group);
    group.visible = false;

    const count = 60000;

    const positions = new Float32Array(count * 3);
    const targets = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    const sizes = new Float32Array(count);
    const types = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    const gold = new THREE.Color('#ffc247');
    const orange = new THREE.Color('#ff6500');
    const red = new THREE.Color('#b52a08');
    const white = new THREE.Color('#fff5d6');

    for (let i = 0; i < count; i++) {

        const j = i * 3;

        let x, y, z, color;

        const seed = Math.random();

        // 1. Large feathered wings
        if (i < 36000) {

            const side = i % 2 === 0 ? 1 : -1;

            const feather = Math.floor(
                Math.random() * 24
            );

            const f = feather / 23;
            const t = Math.random();

            const rootX = 0.45 + f * 4.5;
            const rootY = 0.5 + f * 2.8;

            const length =
                2.2 + Math.sin(f * Math.PI) * 2.2;

            const angle =
                -1.25 + f * 1.95;

            const width =
                Math.sin(t * Math.PI) *
                (Math.random() - 0.5) * 0.48;

            x = side * (
                rootX +
                Math.cos(angle) * length * t +
                width
            );

            y = rootY +
                Math.sin(angle) * length * t +
                Math.sin(t * Math.PI) * 0.3;

            z = Math.sin(f * Math.PI) * 0.4 +
                (Math.random() - 0.5) * 0.25;

            color = white.clone()
                .lerp(gold, t)
                .lerp(orange, f * t * 0.8);

            types[i] = 1;
        }

        // 2. Inner wing coverts
        else if (i < 42000) {

            const side = i % 2 === 0 ? 1 : -1;

            const t = Math.random();
            const spread = Math.random();

            x = side * (0.4 + t * 4.5);

            y = 0.6 + t * 2.5 -
                spread * (1.2 + t);

            z = (Math.random() - 0.5) * 0.4;

            color = gold.clone().lerp(
                orange,
                spread
            );

            types[i] = 1;
        }

        // 3. Phoenix body
        else if (i < 48000) {

            const t = Math.random() * 2 - 1;
            const angle = Math.random() * Math.PI * 2;

            const radius =
                Math.sqrt(1 - t * t);

            x = Math.cos(angle) * radius * 0.65;

            y = t * 1.8;

            z = Math.sin(angle) * radius * 0.45;

            color = white.clone().lerp(
                gold,
                Math.random()
            );

            types[i] = 0;
        }

        // 4. Head and curved neck
        else if (i < 51000) {

            const angle = Math.random() * Math.PI * 2;
            const t = Math.random();

            x = Math.cos(angle) * 0.38 *
                Math.sin(t * Math.PI);

            y = 1.25 + t * 1.45;

            z = Math.sin(angle) * 0.3 +
                t * 0.2;

            color = white.clone().lerp(
                gold,
                Math.random() * 0.5
            );

            types[i] = 0;
        }

        // 5. Beak
        else if (i < 51500) {

            const t = Math.random();

            x = 0.15 + t * 0.65;

            y = 2.25 - t * 0.2 +
                (Math.random() - 0.5) *
                0.2 * (1 - t);

            z = 0.2 +
                (Math.random() - 0.5) *
                0.2 * (1 - t);

            color = gold.clone();

            types[i] = 0;
        }

        // 6. Crown feathers
        else if (i < 53000) {

            const t = Math.random();
            const feather = i % 5;

            x = (feather - 2) * 0.13 -
                t * 0.25;

            y = 2.45 + t *
                (0.7 + feather * 0.12);

            z = (Math.random() - 0.5) * 0.12;

            color = gold.clone().lerp(
                orange,
                t
            );

            types[i] = 0;
        }

        // 7. Long flowing tail feathers
        else if (i < 58000) {

            const t = Math.random();

            const feather = i % 9 - 4;

            x = feather * 0.22 +
                Math.sin(t * Math.PI * 1.3) *
                feather * 0.42;

            x += (Math.random() - 0.5) *
                Math.sin(t * Math.PI) * 0.3;

            y = -1.1 - t *
                (4.8 - Math.abs(feather) * 0.3);

            z = Math.sin(t * 5 + feather) * 0.25;

            color = gold.clone()
                .lerp(orange, t)
                .lerp(red, t * t * 0.65);

            types[i] = 2;
        }

        // 8. Floating fire embers
        else {

            const angle = Math.random() * Math.PI * 2;
            const radius = 2 + Math.random() * 7;

            x = Math.cos(angle) * radius;
            y = Math.sin(angle) * radius;
            z = (Math.random() - 0.5) * 4;

            color = orange.clone().lerp(
                gold,
                Math.random()
            );

            types[i] = 3;
        }

        targets[j] = x;
        targets[j + 1] = y;
        targets[j + 2] = z;

        colors[j] = color.r;
        colors[j + 1] = color.g;
        colors[j + 2] = color.b;

        seeds[i] = seed;
        sizes[i] = 0.6 + Math.random() * 1.7;
    }

    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute(
        'position',
        new THREE.BufferAttribute(positions, 3)
    );

    geometry.setAttribute(
        'aTarget',
        new THREE.BufferAttribute(targets, 3)
    );

    geometry.setAttribute(
        'aSeed',
        new THREE.BufferAttribute(seeds, 1)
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
        'aColor',
        new THREE.BufferAttribute(colors, 3)
    );

    const material = new THREE.ShaderMaterial({

        uniforms: {

            uTime: { value: 0 },
            uMorph: { value: 0 },
            uDissolve: { value: 0 },
            uOpacity: { value: 0 },

            uPixelRatio: {
                value: Math.min(
                    window.devicePixelRatio,
                    1.5
                )
            }
        },

        vertexShader: `
            attribute vec3 aTarget;
            attribute vec3 aColor;
            attribute float aSeed;
            attribute float aSize;
            attribute float aType;

            uniform float uTime;
            uniform float uMorph;
            uniform float uDissolve;
            uniform float uOpacity;
            uniform float uPixelRatio;

            varying vec3 vColor;
            varying float vAlpha;

            void main() {

                vec3 target = aTarget;

                // Animated wing flapping
                if (aType > 0.5 && aType < 1.5) {

                    float distanceFromBody =
                        max(abs(target.x) - 0.4, 0.0);

                    float flap =
                        sin(uTime * 2.4) * 0.30;

                    target.y +=
                        distanceFromBody * flap;

                    target.z +=
                        distanceFromBody *
                        sin(uTime * 2.4 + 0.7) * 0.22;

                    target.x *=
                        0.96 + sin(uTime * 2.4) * 0.04;
                }

                // Flowing tail feathers
                if (aType > 1.5 && aType < 2.5) {

                    float tailLength =
                        max(-target.y - 1.0, 0.0);

                    target.x +=
                        sin(uTime * 2.0 + tailLength) *
                        tailLength * 0.10;

                    target.z +=
                        cos(uTime * 1.8 + tailLength) *
                        tailLength * 0.10;
                }

                // Rising embers
                if (aType > 2.5) {

                    target.y += fract(
                        aSeed + uTime * 0.15
                    ) * 3.0;

                    target.x +=
                        sin(uTime + aSeed * 50.0) * 0.5;
                }

                // Original golden ember
                float angle = aSeed * 628.3185;

                vec3 start = vec3(
                    cos(angle) * aSeed * 0.3,
                    sin(angle) * aSeed * 0.3,
                    sin(angle * 2.0) * 0.2
                );

                // Staggered particle assembly
                float assembly = smoothstep(
                    0.0,
                    1.0,
                    clamp(
                        uMorph * 1.4 - aSeed * 0.4,
                        0.0,
                        1.0
                    )
                );

                vec3 p = mix(
                    start,
                    target,
                    assembly
                );

                float turbulence =
                    sin(assembly * 3.14159265);

                p.x += sin(
                    aSeed * 100.0 + uTime * 3.0
                ) * turbulence * 1.3;

                p.y += cos(
                    aSeed * 80.0 + uTime * 4.0
                ) * turbulence * 1.3;

                // Phoenix ascension
                p.y += smoothstep(
                    6.5,
                    8.5,
                    uTime
                ) * 2.0;

                // Disintegration into cosmic dust
                vec3 scatter = vec3(
                    cos(angle),
                    sin(angle),
                    sin(angle * 0.7)
                ) * (2.0 + aSeed * 8.0);

                float disperse = smoothstep(
                    0.0,
                    0.55,
                    uDissolve
                );

                p += scatter * disperse;

                // Return to the original energy core
                float returnToCore = smoothstep(
                    0.55,
                    1.0,
                    uDissolve
                );

                p = mix(
                    p,
                    start,
                    returnToCore
                );

                vec4 mvPosition =
                    modelViewMatrix * vec4(p, 1.0);

                gl_Position =
                    projectionMatrix * mvPosition;

                gl_PointSize = clamp(
                    aSize * uPixelRatio *
                    (24.0 / max(1.0, -mvPosition.z)),
                    1.0,
                    6.0
                );

                float flicker =
                    0.75 + 0.25 *
                    sin(uTime * 5.0 + aSeed * 80.0);

                vColor = aColor * flicker;

                // Golden particles turn blue at the end
                vColor = mix(
                    vColor,
                    vec3(0.5, 0.65, 1.0),
                    returnToCore
                );

                vAlpha = uOpacity * 0.85;

                if (aType > 2.5) {
                    vAlpha *= 0.5;
                }

                // Prevent excessive brightness at the core
                vAlpha *= mix(
                    0.035,
                    1.0,
                    assembly
                );

                vAlpha *= mix(
                    1.0,
                    0.035,
                    returnToCore
                );
            }
        `,

        fragmentShader: `
            varying vec3 vColor;
            varying float vAlpha;

            void main() {

                float d = length(
                    gl_PointCoord - vec2(0.5)
                );

                if (d > 0.5) discard;

                float glow =
                    exp(-d * d * 22.0);

                float alpha = glow *
                    (1.0 - smoothstep(0.3, 0.5, d));

                gl_FragColor = vec4(
                    vColor * 1.3,
                    alpha * vAlpha
                );
            }
        `,

        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

    const phoenix = new THREE.Points(
        geometry,
        material
    );

    phoenix.frustumCulled = false;
    group.add(phoenix);

    function update(time) {

        const t = Math.min(time, 10);

        material.uniforms.uTime.value = t;

        material.uniforms.uOpacity.value =
            THREE.MathUtils.smoothstep(
                t,
                0,
                1.5
            );

        material.uniforms.uMorph.value =
            THREE.MathUtils.smoothstep(
                t,
                1.2,
                4.0
            );

        material.uniforms.uDissolve.value =
            THREE.MathUtils.smoothstep(
                t,
                7,
                10
            );

        group.rotation.y =
            Math.sin(t * 0.5) * 0.12;

        group.rotation.z =
            Math.sin(t * 0.4) * 0.025;
    }

    return { group, update };
}
