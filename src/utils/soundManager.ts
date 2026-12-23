type SfxName = 'confetti' | 'pop';

const SFX_PATHS: Record<SfxName, string> = {
  confetti: '/audio/confetti.mp3',
  pop: '/audio/pop.mp3',
};

let bgmAudio: HTMLAudioElement | null = null;
let introAudio: HTMLAudioElement | null = null;
let isMuted = false;

// Preload supaya tidak ada jeda fetch/decode pas dipanggil
const sfxCache: Partial<Record<SfxName, HTMLAudioElement>> = {};

export const preloadSfx = (name: SfxName) => {
  if (typeof window === 'undefined') return;
  if (!sfxCache[name]) {
    const audio = new Audio(SFX_PATHS[name]);
    audio.preload = 'auto';
    audio.load();
    sfxCache[name] = audio;
  }
};

export const getMuted = () => isMuted;

export const playSfx = (name: SfxName, volume = 0.6) => {
  if (isMuted) return;
  let audio = sfxCache[name];
  if (!audio) {
    audio = new Audio(SFX_PATHS[name]);
    sfxCache[name] = audio;
  }
  audio.volume = volume;
  audio.currentTime = 0;
  audio.play().catch(() => {
    // Abaikan jika file belum ada atau diblokir browser
  });
};

export const playIntroBgm = (volume = 0.35) => {
  if (isMuted) return;
  if (!introAudio) {
    introAudio = new Audio('/audio/intro-bgm.mp3');
    introAudio.loop = true;
  }
  introAudio.volume = volume;
  introAudio.play().catch(() => {});
};

const fadeOutAudio = (audio: HTMLAudioElement, duration = 600) => {
  const stepTime = 50;
  const steps = duration / stepTime;
  const startVolume = audio.volume;
  let currentStep = 0;

  const timer = setInterval(() => {
    currentStep += 1;
    audio.volume = Math.max(0, startVolume * (1 - currentStep / steps));
    if (currentStep >= steps) {
      clearInterval(timer);
      audio.pause();
      audio.currentTime = 0;
    }
  }, stepTime);
};

export const playMainBgm = (targetVolume = 0.45) => {
  if (introAudio && !introAudio.paused) {
    fadeOutAudio(introAudio, 500);
  }

  if (!bgmAudio) {
    bgmAudio = new Audio('/audio/bgm.mp3');
    bgmAudio.loop = true;
  }

  if (isMuted) return;

  bgmAudio.volume = 0;
  bgmAudio
    .play()
    .then(() => {
      let vol = 0;
      const timer = setInterval(() => {
        if (!bgmAudio || isMuted) {
          clearInterval(timer);
          return;
        }
        vol = Math.min(targetVolume, vol + 0.04);
        bgmAudio.volume = vol;
        if (vol >= targetVolume) clearInterval(timer);
      }, 60);
    })
    .catch(() => {});
};

export const toggleMuteBgm = (): boolean => {
  isMuted = !isMuted;

  if (bgmAudio) {
    if (isMuted) {
      bgmAudio.pause();
    } else {
      bgmAudio.play().catch(() => {});
    }
  }

  if (introAudio && isMuted) {
    introAudio.pause();
  }

  return !isMuted; // return true jika sedang playing
};
