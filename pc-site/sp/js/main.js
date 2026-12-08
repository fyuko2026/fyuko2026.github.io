const soundToggle = document.querySelector("#sound-toggle");
const translations = {
    ja: {
        description: "ルールや常識を超えて、魂が望む場所へと向かう自由の記憶",
        pcLink: "PC版を表示",
        play: "馬の足音を再生",
        stop: "馬の足音を停止"
    },
    en: {
        description: "A memory of freedom that moves beyond rules and conventions toward what the soul desires",
        pcLink: "View PC version",
        play: "Play hoofbeats",
        stop: "Stop hoofbeats"
    },
    ru: {
        description: "Память о свободе, выходящая за правила и условности к тому месту, куда стремится душа",
        pcLink: "Показать ПК-версию",
        play: "Включить стук копыт",
        stop: "Выключить стук копыт"
    }
};

function applyLanguage(language) {
    const selected = translations[language] ? language : "ja";
    document.documentElement.lang = selected;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        element.textContent = translations[selected][element.dataset.i18n];
    });

    document.querySelectorAll("[data-language]").forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.language === selected));
    });

    soundToggle.textContent = isPlaying
        ? translations[selected].stop
        : translations[selected].play;

    localStorage.setItem("language", selected);
}

document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => applyLanguage(button.dataset.language));
});

applyLanguage(localStorage.getItem("language") || "ja");

let audioContext;
let hoofTimer;
let isPlaying = false;

function createHoofStep(time) {
    const duration = 0.12;
    const noiseBuffer = audioContext.createBuffer(
        1,
        Math.ceil(audioContext.sampleRate * duration),
        audioContext.sampleRate
    );
    const samples = noiseBuffer.getChannelData(0);

    for (let i = 0; i < samples.length; i += 1) {
        const decay = 1 - i / samples.length;
        samples[i] = (Math.random() * 2 - 1) * decay * decay;
    }

    const noise = audioContext.createBufferSource();
    const lowpass = audioContext.createBiquadFilter();
    const gain = audioContext.createGain();
    const thump = audioContext.createOscillator();
    const thumpGain = audioContext.createGain();

    noise.buffer = noiseBuffer;
    lowpass.type = "lowpass";
    lowpass.frequency.setValueAtTime(180, time);
    gain.gain.setValueAtTime(0.34, time);
    gain.gain.exponentialRampToValueAtTime(0.01, time + duration);

    thump.type = "triangle";
    thump.frequency.setValueAtTime(82, time);
    thump.frequency.exponentialRampToValueAtTime(38, time + 0.09);
    thumpGain.gain.setValueAtTime(0.42, time);
    thumpGain.gain.exponentialRampToValueAtTime(0.01, time + 0.09);

    noise.connect(lowpass).connect(gain).connect(audioContext.destination);
    thump.connect(thumpGain).connect(audioContext.destination);
    noise.start(time);
    thump.start(time);
    thump.stop(time + 0.1);
}

function scheduleGallop() {
    const pattern = [0, 170, 430, 600];

    const nextPattern = () => {
        if (!isPlaying) return;

        pattern.forEach((offset) => {
            window.setTimeout(() => {
                if (isPlaying) {
                    createHoofStep(audioContext.currentTime);
                }
            }, offset);
        });

        hoofTimer = window.setTimeout(nextPattern, 790);
    };

    nextPattern();
}

async function startHoofSound() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioContext ??= new AudioContextClass();
    await audioContext.resume();
    isPlaying = true;
    scheduleGallop();
    soundToggle.textContent = translations[document.documentElement.lang].stop;
    soundToggle.setAttribute("aria-pressed", "true");
}

function stopHoofSound() {
    isPlaying = false;
    window.clearTimeout(hoofTimer);
    soundToggle.textContent = translations[document.documentElement.lang].play;
    soundToggle.setAttribute("aria-pressed", "false");
}

soundToggle.addEventListener("click", () => {
    if (isPlaying) {
        stopHoofSound();
    } else {
        startHoofSound();
    }
});
