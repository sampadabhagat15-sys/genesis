
import * as THREE from 'three';

export function createDestruction(scene) {

    const group = new THREE.Group();
    scene.add(group);
    group.visible = false;

    const count = 45000;

    const positions = new Float32Array(count * 3);
    const starts = new Float32Array(count * 3);
    const radii = new Float32Array(count);
    const angles = new Float32Array(count);
    const heights = new Float32Array(count);
    const seeds = new Float32Array(count);
    const sizes = new Float32Array(count);
    const types = new Float32Array(count);

    // Generate cosmic matter
    for (let i = 0; i < count; i++) {

        const j = i * 3;

        const a = Math.random() * Math.PI * 2;
        const r = 0.85 + Math.random() * 1.7;

        // Approximate starting eye configuration
        if (i < 28000) {

            starts[j] = Math.cos(a) * r;
            starts[j + 1] = Math.sin(a) * r;
            starts[j + 2] = Math.random() * 0.3;

        } else {

            const x = (Math.random() - 0.5) * 12;

            const h = 2.85 * Math.pow(
                Math.max(0, 1 - (x / 6) ** 2),
                0.85
            );

            starts[j] = x;
            starts[j + 1] =
                h * (Math.random() * 2 - 1);

            starts[j + 2] = 0;
        }

        radii[i] =
            1.65 + Math.pow(Math.random(), 1.7) * 6.5;

        angles[i] = Math.random() * Math.PI * 2;

        heights[i] =
            (Math.random() - 0.5) * 0.4;

        seeds[i] = Math.random();

        sizes[i] = 0.6 + Math.random() * 1.8;

        // Particle categories
        if (i < 35000) {
            types[i] = 0; // Accretion disk
        } else if (i < 42000) {
            types[i] = 1; // Lensing arcs
        } else {
            types[i] = 2; // Polar jets
        }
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
        'aRadius',
        new THREE.BufferAttribute(radii, 1)
    );

    geometry.setAttribute(
        'aAngle',
        new THREE.BufferAttribute(angles, 1)
    );

    geometry.setAttribute(
        'aHeight',
        new THREE.BufferAttribute(heights, 1)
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

    const material = new THREE.ShaderMaterial({

        uniforms: {
            uTime: { value: 0 },
            uMorph: { value: 0 },
            uConsume: { value: 0 },
            uFade: { value: 1 },

            uPixelRatio: {
                value: Math.min(
                    window.devicePixelRatio,
                    1.5
                )
            }
        },

        vertexShader: `
            attribute vec3 aStart;
            attribute float aRadius;
            attribute float aAngle;
            attribute float aHeight;
            attribute float aSeed;
            attribute float aSize;
            attribute float aType;

            uniform float uTime;
            uniform float uMorph;
            uniform float uConsume;
            uniform float uFade;
            uniform float uPixelRatio;

            varying vec3 vColor;
            varying float vAlpha;

            void main() {

                float radius = aRadius;

                // Matter spirals towards the horizon
                radius -= uConsume *
                    (radius + aSeed * 2.0);

                float speed =
                    2.5 / pow(max(radius, 0.8), 1.3);

                float angle =
                    aAngle +
                    uTime * speed +
                    uConsume * 8.0;

                vec3 target;

                // 1. Rotating accretion disk
                if (aType < 0.5) {

                    float x = cos(angle) * radius;
                    float z = sin(angle) * radius;

                    target = vec3(
                        x,
                        aHeight + z * 0.24,
                        z * 0.97
                    );
                }

                // 2. Stylized gravitational lensing arcs
                else if (aType < 1.5) {

                    float arcRadius =
                        1.8 + aSeed * 1.8;

                    arcRadius *=
                        1.0 - uConsume * 0.8;

                    target = vec3(
                        cos(angle) * arcRadius,
                        sin(angle) * arcRadius * 0.85,
                        -0.8 - aSeed
                    );
                }

                // 3. Opposing polar energy jets
                else {

                    float direction =
                        aSeed > 0.5 ? 1.0 : -1.0;

                    float flow = fract(
                        aSeed * 20.0 +
                        uTime * 0.3
                    );

                    float height =
                        1.4 + flow * 5.0;

                    float width =
                        0.1 + flow * 0.4;

                    target = vec3(
                        cos(angle) * width,
                        height * direction,
                        sin(angle) * width
                    );

                    target *= 1.0 - uConsume;
                }

                vec3 p = mix(
                    aStart,
                    target,
                    uMorph
                );

                // Turbulence during collapse
                float chaos =
                    sin(uMorph * 3.14159265);

                p.x += sin(
                    aSeed * 100.0 + uTime * 8.0
                ) * chaos * 0.3;

                p.y += cos(
                    aSeed * 80.0 + uTime * 6.0
                ) * chaos * 0.3;

                // Temperature-based colours
                vec3 hot = vec3(1.0, 0.85, 0.5);
                vec3 warm = vec3(1.0, 0.25, 0.035);
                vec3 cold = vec3(0.4, 0.015, 0.005);

                float temperature = clamp(
                    (aRadius - 1.65) / 6.5,
                    0.0,
                    1.0
                );

                vec3 diskColor = temperature < 0.5
                    ? mix(hot, warm, temperature * 2.0)
                    : mix(warm, cold,
                        (temperature - 0.5) * 2.0);

                if (aType > 1.5) {

                    diskColor = mix(
                        vec3(1.0, 0.8, 0.5),
                        vec3(0.35, 0.5, 1.0),
                        aSeed
                    );
                }

                vColor = mix(
                    vec3(0.2, 0.7, 1.0),
                    diskColor,
                    uMorph
                );

                // Hide matter crossing the horizon
                float visibleMatter = smoothstep(
                    1.35,
                    1.75,
                    radius
                );

                if (aType > 0.5 && aType < 1.5) {

                    visibleMatter = 1.0 -
                        smoothstep(0.3, 0.95, uConsume);
                }

                if (aType > 1.5) {

                    visibleMatter = 1.0 -
                        smoothstep(0.1, 0.8, uConsume);
                }

                vAlpha = mix(
                    1.0,
                    visibleMatter,
                    uMorph
                ) * uFade;

                float flicker = 0.75 + 0.25 *
                    sin(uTime * 5.0 + aSeed * 50.0);

                vAlpha *= flicker;

                vec4 mvPosition =
                    modelViewMatrix * vec4(p, 1.0);

                gl_Position =
                    projectionMatrix * mvPosition;

                gl_PointSize = clamp(
                    aSize * uPixelRatio *
                    (24.0 / max(1.0, -mvPosition.z)),
                    1.0,
                    7.0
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

                float glow = exp(-d * d * 22.0);

                float alpha = glow *
                    (1.0 - smoothstep(0.3, 0.5, d));

                gl_FragColor = vec4(
    vColor * 0.85,
    alpha * vAlpha * 0.65
);
            }
        `,

        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(
        geometry,
        material
    );

    particles.frustumCulled = false;
    group.add(particles);

    // Black event horizon
const horizon = new THREE.Mesh(
    new THREE.SphereGeometry(1.4, 64, 64),

    new THREE.MeshBasicMaterial({
        color: 0x000000,
        depthWrite: true,
        depthTest: true,
        toneMapped: false
    })
);

horizon.scale.setScalar(0.001);
group.add(horizon);

    // Glowing photon ring
    const photonRing = new THREE.Mesh(

        new THREE.TorusGeometry(
            1.48,
            0.025,
            16,
            160
        ),

        new THREE.MeshBasicMaterial({

            color: new THREE.Color(1.6, 0.65, 0.15),
            transparent: true,
            opacity: 0,
            depthWrite: false,

            blending: THREE.AdditiveBlending
        })
    );

    photonRing.position.z = 0.1;
    group.add(photonRing);

    // Atmospheric glow surrounding the horizon
    const haloMaterial = new THREE.ShaderMaterial({

        uniforms: {
            uOpacity: { value: 0 },
            uTime: { value: 0 }
        },

        vertexShader: `
            varying vec2 vUv;

            void main() {

                vUv = uv;

                gl_Position =
                    projectionMatrix *
                    modelViewMatrix *
                    vec4(position, 1.0);
            }
        `,

        
fragmentShader: `
    varying vec2 vUv;

    uniform float uOpacity;
    uniform float uTime;

    void main() {

        float d = length(vUv - 0.5) * 2.0;

        // Remove the rectangular boundary
        if (d >= 1.0) discard;

        // Glowing photon ring
        float ring = exp(
            -pow((d - 0.36) * 16.0, 2.0)
        );

        // Soft atmospheric glow
        float outerGlow =
            exp(-d * 5.5) *
            smoothstep(0.35, 0.45, d);

        // Preserve the dark central region
        float innerMask =
            smoothstep(0.30, 0.36, d);

        // Smoothly fade the outer edges
        float edgeFade =
            1.0 - smoothstep(0.55, 1.0, d);

        float pulse =
            0.9 + sin(uTime * 3.0) * 0.1;

        vec3 color =
            vec3(1.0, 0.30, 0.055);

        float alpha =
            (ring * 0.22 + outerGlow * 0.6) *
            innerMask *
            edgeFade *
            uOpacity *
            pulse;

        gl_FragColor = vec4(color, alpha);
    }
`,


        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

    const halo = new THREE.Mesh(
        new THREE.PlaneGeometry(8, 8),
        haloMaterial
    );

    halo.position.z = -1.5;
    group.add(halo);

    function update(time) {

        const morph = THREE.MathUtils.smoothstep(
            time,
            0,
            2.5
        );

        const consume = THREE.MathUtils.smoothstep(
            time,
            5.5,
            9
        );

        const fade = 1 - THREE.MathUtils.smoothstep(
            time,
            8.5,
            10
        );

        material.uniforms.uTime.value = time;
        material.uniforms.uMorph.value = morph;
        material.uniforms.uConsume.value = consume;
        material.uniforms.uFade.value = fade;

        // Grow the black hole
        horizon.scale.setScalar(
            Math.max(
                0.001,
                morph * (1 + consume * 0.35)
            )
        );

        photonRing.scale.setScalar(
            Math.max(
                0.001,
                morph * (1 + consume * 0.35)
            )
        );

        photonRing.material.opacity =
    morph * fade * 0.65;

        haloMaterial.uniforms.uTime.value = time;

        haloMaterial.uniforms.uOpacity.value =
            morph * fade;

        // Subtle cinematic tilt
        group.rotation.z =
            Math.sin(time * 0.3) * 0.08;
    }

    return { group, update };
}
