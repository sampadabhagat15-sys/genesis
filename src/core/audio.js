
export function createAudioEngine() {

    let ctx;
    let master;
    let noiseBuffer;
    let activeSources = [];
    let enabled = false;

    // Initialize the Web Audio API
    async function init() {

        if (!ctx) {

            ctx = new (
                window.AudioContext ||
                window.webkitAudioContext
            )();

            master = ctx.createGain();
            master.gain.value = 0.35;

            // Prevent excessively loud peaks
            const compressor =
                ctx.createDynamicsCompressor();

            compressor.threshold.value = -18;
            compressor.knee.value = 24;
            compressor.ratio.value = 8;
            compressor.attack.value = 0.003;
            compressor.release.value = 0.3;

            master.connect(compressor);
            compressor.connect(ctx.destination);

            // Generate procedural white noise
            noiseBuffer = ctx.createBuffer(
                1,
                ctx.sampleRate * 3,
                ctx.sampleRate
            );

            const data =
                noiseBuffer.getChannelData(0);

            for (let i = 0; i < data.length; i++) {
                data[i] = Math.random() * 2 - 1;
            }
        }

        await ctx.resume();
        enabled = ctx.state === 'running';
    }

    function track(source) {

        activeSources.push(source);

        source.onended = () => {

            activeSources = activeSources.filter(
                s => s !== source
            );

            source.disconnect();
        };
    }

    // Generate a cinematic synthesizer tone
    function tone(
        frequency,
        start,
        duration,
        volume = 0.1,
        type = 'sine',
        attack = 0.5,
        endFrequency = frequency
    ) {

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;

        osc.frequency.setValueAtTime(
            frequency,
            start
        );

        osc.frequency.exponentialRampToValueAtTime(
            Math.max(1, endFrequency),
            start + duration
        );

        gain.gain.setValueAtTime(
            0.0001,
            start
        );

        gain.gain.exponentialRampToValueAtTime(
            Math.max(0.0001, volume),
            start + Math.min(attack, duration * 0.4)
        );

        gain.gain.exponentialRampToValueAtTime(
            0.0001,
            start + duration
        );

        osc.connect(gain);
        gain.connect(master);

        track(osc);

        osc.onended = () => {

            activeSources = activeSources.filter(
                s => s !== osc
            );

            osc.disconnect();
            gain.disconnect();
        };

        osc.start(start);
        osc.stop(start + duration + 0.05);
    }

    // Filtered cosmic noise
    function noise(
        start,
        duration,
        volume,
        frequency,
        attack = 0.5,
        endFrequency = frequency
    ) {

        const source = ctx.createBufferSource();
        source.buffer = noiseBuffer;
        source.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';

        filter.frequency.setValueAtTime(
            frequency,
            start
        );

        filter.frequency.exponentialRampToValueAtTime(
            Math.max(20, endFrequency),
            start + duration
        );

        const gain = ctx.createGain();

        gain.gain.setValueAtTime(
            0.0001,
            start
        );

        gain.gain.exponentialRampToValueAtTime(
            volume,
            start + Math.min(attack, duration * 0.4)
        );

        gain.gain.exponentialRampToValueAtTime(
            0.0001,
            start + duration
        );

        source.connect(filter);
        filter.connect(gain);
        gain.connect(master);

        track(source);

        source.onended = () => {

            activeSources = activeSources.filter(
                s => s !== source
            );

            source.disconnect();
            filter.disconnect();
            gain.disconnect();
        };

        source.start(start);
        source.stop(start + duration + 0.05);
    }

    // Layered atmospheric chords
    function pad(
        frequencies,
        start,
        duration,
        volume = 0.06
    ) {

        frequencies.forEach(frequency => {

            tone(
                frequency,
                start,
                duration,
                volume,
                'sine',
                1.8
            );

            tone(
                frequency * 1.002,
                start,
                duration,
                volume * 0.35,
                'triangle',
                2
            );
        });
    }

    // Cinematic bass impact
    function impact(start, volume = 0.4) {

        tone(
            110,
            start,
            2.5,
            volume,
            'sine',
            0.015,
            32
        );

        noise(
            start,
            2.2,
            volume * 0.65,
            1800,
            0.015,
            90
        );
    }

    // Heartbeat: lub-dub
    function heartbeat(start) {

        tone(
            75,
            start,
            0.23,
            0.22,
            'sine',
            0.015,
            42
        );

        tone(
            60,
            start + 0.26,
            0.20,
            0.14,
            'sine',
            0.015,
            35
        );
    }

    // Stop all currently scheduled sounds
    function stop() {

        activeSources.forEach(source => {

            try {
                source.stop();
            } catch (error) {
                // Source may already have stopped
            }
        });

        activeSources = [];
    }

    // Schedule the complete 45-second soundtrack
    function play() {

        if (!enabled) return;

        stop();

        const start = ctx.currentTime + 0.03;

        // ==============================
        // CHAPTER I — THE VOID
        // ==============================

        tone(
            55,
            start,
            6,
            0.18,
            'sine',
            2
        );

        pad(
            [110, 164.81, 220],
            start,
            6,
            0.035
        );

        noise(
            start + 2,
            4,
            0.12,
            80,
            2,
            1200
        );

        tone(
            45,
            start + 3.5,
            2.5,
            0.10,
            'sine',
            1,
            180
        );

        // ==============================
        // CHAPTER II — CREATION
        // ==============================

        impact(start + 6, 0.55);

        pad(
            [130.81, 164.81, 196, 261.63],
            start + 6,
            9,
            0.065
        );

        noise(
            start + 6,
            7,
            0.08,
            1400,
            0.1,
            200
        );

        // Shimmering cosmic notes
        const creationNotes = [
            523.25,
            659.25,
            783.99,
            1046.50
        ];

        creationNotes.forEach((note, i) => {

            tone(
                note,
                start + 7 + i * 1.5,
                2.5,
                0.025,
                'sine',
                0.1
            );
        });

        // ==============================
        // CHAPTER III — CONSCIOUSNESS
        // ==============================

        pad(
            [146.83, 174.61, 220, 293.66],
            start + 15,
            10,
            0.055
        );

        tone(
            587.33,
            start + 15,
            7,
            0.025,
            'sine',
            2
        );

        // Heartbeat accelerates gradually
        let beatTime = 15.5;
        let interval = 1.3;

        while (beatTime < 24.4) {

            heartbeat(start + beatTime);

            beatTime += interval;

            interval = Math.max(
                0.55,
                interval - 0.10
            );
        }

        noise(
            start + 23,
            2,
            0.12,
            200,
            0.8,
            900
        );

        // ==============================
        // CHAPTER IV — DESTRUCTION
        // ==============================

        impact(start + 25, 0.5);

        tone(
            65,
            start + 25,
            9,
            0.20,
            'sine',
            1,
            30
        );

        pad(
            [55, 58.27, 82.41],
            start + 25,
            9,
            0.08
        );

        noise(
            start + 25,
            9,
            0.25,
            900,
            1,
            50
        );

        tone(
            240,
            start + 30,
            4,
            0.05,
            'triangle',
            0.8,
            35
        );

        // ==============================
        // CHAPTER V — REBIRTH
        // ==============================

        tone(
            261.63,
            start + 35,
            3,
            0.05,
            'sine',
            1.2
        );

        pad(
            [130.81, 196, 261.63, 329.63],
            start + 36,
            8.5,
            0.075
        );

        // Ascending phoenix melody
        const rebirthNotes = [
            261.63,
            329.63,
            392,
            523.25,
            659.25,
            783.99
        ];

        rebirthNotes.forEach((note, i) => {

            tone(
                note,
                start + 37 + i * 0.8,
                2.5,
                0.045,
                'sine',
                0.3
            );
        });

        noise(
            start + 37,
            5,
            0.06,
            400,
            2,
            2500
        );

        impact(start + 39, 0.18);

        // Return to the original cosmic drone
        pad(
            [55, 110, 164.81],
            start + 42,
            3,
            0.04
        );
    }

    function setVolume(value) {

        if (!master) return;

        master.gain.setTargetAtTime(
            Math.max(0, Math.min(1, value)),
            ctx.currentTime,
            0.2
        );
    }
    return {
    init,
    play,
    stop,
    setVolume
};
}
