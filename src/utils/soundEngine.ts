import { EndingType, SoundSettings } from '../types';

const STORAGE_KEY = 'isb_sound_settings';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;

  // Ambient synth state
  private isAmbientPlaying = false;
  private ambientOscs: OscillatorNode[] = [];
  private ambientFilter: BiquadFilterNode | null = null;
  private ambientLFO: OscillatorNode | null = null;
  private currentAtmosphere: string = 'mystic';

  public settings: SoundSettings = {
    sfxEnabled: true,
    ambientEnabled: false,
    volume: 0.7,
  };

  constructor() {
    // Load persisted settings
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          this.settings = { ...this.settings, ...parsed };
        }
      } catch (e) {}

      // Auto unlock audio context on first user click or touch
      const unlockAudio = () => {
        this.ensureContext();
        window.removeEventListener('click', unlockAudio);
        window.removeEventListener('keydown', unlockAudio);
        window.removeEventListener('touchstart', unlockAudio);
      };
      window.addEventListener('click', unlockAudio, { passive: true });
      window.addEventListener('keydown', unlockAudio, { passive: true });
      window.addEventListener('touchstart', unlockAudio, { passive: true });
    }
  }

  private saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.settings));
    } catch (e) {}
  }

  public ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtxClass) return null;

      this.ctx = new AudioCtxClass();

      // Master Gain
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.settings.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      // SFX Sub-bus
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.setValueAtTime(this.settings.sfxEnabled ? 1 : 0, this.ctx.currentTime);
      this.sfxGain.connect(this.masterGain);

      // Ambient Sub-bus
      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.setValueAtTime(this.settings.ambientEnabled ? 0.35 : 0, this.ctx.currentTime);
      this.ambientGain.connect(this.masterGain);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    return this.ctx;
  }

  public updateSettings(newSettings: SoundSettings, atmosphere: string = this.currentAtmosphere) {
    this.setVolume(newSettings.volume);
    this.setSfxEnabled(newSettings.sfxEnabled);
    this.setAmbientEnabled(newSettings.ambientEnabled, atmosphere);
  }

  public setVolume(volume: number) {
    this.settings.volume = Math.max(0, Math.min(1, volume));
    this.saveSettings();
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.settings.volume, this.ctx.currentTime, 0.05);
    }
  }

  public setSfxEnabled(enabled: boolean) {
    this.settings.sfxEnabled = enabled;
    this.saveSettings();
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setTargetAtTime(enabled ? 1 : 0, this.ctx.currentTime, 0.05);
    }
    if (enabled) {
      this.playClickSound();
    }
  }

  public setAmbientEnabled(enabled: boolean, atmosphere: string = this.currentAtmosphere) {
    this.settings.ambientEnabled = enabled;
    this.saveSettings();

    if (enabled) {
      this.startAmbient(atmosphere);
    } else {
      this.stopAmbient();
    }
  }

  /* --------------------------------------------------------------------------
   * DRAMATIC SOUND EFFECTS (SFX)
   * -------------------------------------------------------------------------- */

  /**
   * Dramatic Cinematic Decision Hit / Boom
   * Triggered when a player locks in a choice!
   */
  public playChoiceBoom(impactTag?: 'Cautious' | 'Bold' | 'Clever' | 'Reckless' | string) {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;

    // 1. Sub-Bass Cinematic Drop (Deep resonance from 120Hz down to 32Hz)
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(130, now);
    subOsc.frequency.exponentialRampToValueAtTime(32, now + 0.65);

    subGain.gain.setValueAtTime(0.7, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);

    subOsc.connect(subGain);
    subGain.connect(this.sfxGain);

    subOsc.start(now);
    subOsc.stop(now + 0.75);

    // 2. High-Frequency Crisp Transient Click
    const clickOsc = ctx.createOscillator();
    const clickGain = ctx.createGain();
    clickOsc.type = 'triangle';
    clickOsc.frequency.setValueAtTime(1800, now);
    clickOsc.frequency.exponentialRampToValueAtTime(300, now + 0.08);

    clickGain.gain.setValueAtTime(0.4, now);
    clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    clickOsc.connect(clickGain);
    clickGain.connect(this.sfxGain);

    clickOsc.start(now);
    clickOsc.stop(now + 0.09);

    // 3. Filtered White Noise Whoosh (Acoustic air displacement)
    this.playNoiseSwoosh(now, 0.35, 600, 0.25);

    // 4. Flavor specific to the impact tag
    if (impactTag === 'Bold') {
      // Powerful War Drum / Brassy Thud
      const boldOsc = ctx.createOscillator();
      const boldGain = ctx.createGain();
      const boldFilter = ctx.createBiquadFilter();
      boldFilter.type = 'lowpass';
      boldFilter.frequency.setValueAtTime(380, now);

      boldOsc.type = 'sawtooth';
      boldOsc.frequency.setValueAtTime(95, now);
      boldOsc.frequency.exponentialRampToValueAtTime(45, now + 0.45);

      boldGain.gain.setValueAtTime(0.35, now);
      boldGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

      boldOsc.connect(boldFilter);
      boldFilter.connect(boldGain);
      boldGain.connect(this.sfxGain);

      boldOsc.start(now);
      boldOsc.stop(now + 0.55);
    } else if (impactTag === 'Clever') {
      // Crystalline Insight Arpeggio (Twinkling celestial bells)
      const freqs = [659.25, 880.0, 1174.66, 1760.0]; // E5, A5, D6, A6
      freqs.forEach((freq, idx) => {
        const chimeOsc = ctx.createOscillator();
        const chimeGain = ctx.createGain();
        chimeOsc.type = 'sine';
        chimeOsc.frequency.setValueAtTime(freq, now + idx * 0.05);

        chimeGain.gain.setValueAtTime(0, now);
        chimeGain.gain.setValueAtTime(0.18, now + idx * 0.05);
        chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.05 + 0.45);

        chimeOsc.connect(chimeGain);
        chimeGain.connect(this.sfxGain!);

        chimeOsc.start(now + idx * 0.05);
        chimeOsc.stop(now + idx * 0.05 + 0.5);
      });
    } else if (impactTag === 'Cautious') {
      // Muted Double Pulse (Stealth heartbeat)
      [0, 0.14].forEach((offset) => {
        const beatOsc = ctx.createOscillator();
        const beatGain = ctx.createGain();
        beatOsc.type = 'sine';
        beatOsc.frequency.setValueAtTime(65, now + offset);
        beatOsc.frequency.exponentialRampToValueAtTime(40, now + offset + 0.12);

        beatGain.gain.setValueAtTime(0.3, now + offset);
        beatGain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.13);

        beatOsc.connect(beatGain);
        beatGain.connect(this.sfxGain!);

        beatOsc.start(now + offset);
        beatOsc.stop(now + offset + 0.15);
      });
    } else if (impactTag === 'Reckless') {
      // Dissonant Razor Alert (Tritone sting)
      const alertOsc1 = ctx.createOscillator();
      const alertOsc2 = ctx.createOscillator();
      const alertGain = ctx.createGain();

      alertOsc1.type = 'sawtooth';
      alertOsc2.type = 'square';

      alertOsc1.frequency.setValueAtTime(220, now); // A3
      alertOsc2.frequency.setValueAtTime(311.13, now); // Eb4 (Tritone)

      alertGain.gain.setValueAtTime(0.22, now);
      alertGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      alertOsc1.connect(alertGain);
      alertOsc2.connect(alertGain);
      alertGain.connect(this.sfxGain);

      alertOsc1.start(now);
      alertOsc2.start(now);
      alertOsc1.stop(now + 0.38);
      alertOsc2.stop(now + 0.38);
    }
  }

  /**
   * Dramatic Atmosphere Transition Sting
   * Played as the user enters a new scene
   */
  public playSceneAtmosphere(tone?: string) {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const atmosphere = tone || 'mystic';

    // If ambient is active, also smoothly shift the ambient drone to this tone
    if (this.settings.ambientEnabled && this.isAmbientPlaying) {
      this.shiftAmbientAtmosphere(atmosphere);
    }

    switch (atmosphere) {
      case 'tense': {
        // Low suspense drone chord with slow tremolo
        const f1 = 73.42; // D2
        const f2 = 110.0; // A2
        [f1, f2].forEach((freq) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now);

          gain.gain.setValueAtTime(0.01, now);
          gain.gain.linearRampToValueAtTime(0.2, now + 0.2);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

          osc.connect(gain);
          gain.connect(this.sfxGain!);

          osc.start(now);
          osc.stop(now + 1.3);
        });
        break;
      }

      case 'hazardous': {
        // High danger dissonant horn sting
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(370, now); // F#4
        osc.frequency.exponentialRampToValueAtTime(185, now + 0.6);

        gain.gain.setValueAtTime(0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);

        osc.connect(gain);
        gain.connect(this.sfxGain);

        osc.start(now);
        osc.stop(now + 0.75);
        break;
      }

      case 'mystic': {
        // Ethereal celestial shimmer (A minor 9th cluster)
        const notes = [440, 554.37, 659.25, 830.61]; // A4, C#5, E5, G#5
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.08);

          gain.gain.setValueAtTime(0, now);
          gain.gain.setValueAtTime(0.12, now + idx * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 1.1);

          osc.connect(gain);
          gain.connect(this.sfxGain!);

          osc.start(now + idx * 0.08);
          osc.stop(now + idx * 0.08 + 1.2);
        });
        break;
      }

      case 'triumphant': {
        // Glorious Brass Fanfare Swell (C4 -> G4 -> C5)
        const notes = [261.63, 329.63, 392.0, 523.25];
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + idx * 0.06);

          gain.gain.setValueAtTime(0.02, now + idx * 0.06);
          gain.gain.linearRampToValueAtTime(0.16, now + idx * 0.06 + 0.1);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.9);

          osc.connect(gain);
          gain.connect(this.sfxGain!);

          osc.start(now + idx * 0.06);
          osc.stop(now + idx * 0.06 + 1.0);
        });
        break;
      }

      case 'somber': {
        // Deep Bronze Bell Gong with inharmonic overtones
        const baseFreq = 130.81; // C3
        const partials = [1, 1.5, 2.15, 2.76];
        partials.forEach((mult, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(baseFreq * mult, now);

          const vol = 0.2 / (idx + 1);
          gain.gain.setValueAtTime(vol, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

          osc.connect(gain);
          gain.connect(this.sfxGain!);

          osc.start(now);
          osc.stop(now + 1.5);
        });
        break;
      }

      default: {
        // Subtle ambient chime
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

        osc.connect(gain);
        gain.connect(this.sfxGain);

        osc.start(now);
        osc.stop(now + 0.65);
      }
    }
  }

  /**
   * Dramatic Ending Fanfare / Requiem
   * Played when the reader reaches a story ending
   */
  public playEndingFanfare(endingType?: EndingType) {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;

    switch (endingType) {
      case 'victory': {
        // Grand Triumphal Fanfare with shimmering resolution
        // Sub-boom
        this.playChoiceBoom('Bold');

        // Arpeggiated Victory Chords (Major Triad with soaring high note)
        const chord = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99, 1046.5];
        chord.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = idx >= 4 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(freq, now + idx * 0.08);

          gain.gain.setValueAtTime(0, now);
          gain.gain.setValueAtTime(0.2, now + idx * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 1.5);

          osc.connect(gain);
          gain.connect(this.sfxGain!);

          osc.start(now + idx * 0.08);
          osc.stop(now + idx * 0.08 + 1.6);
        });
        break;
      }

      case 'tragedy': {
        // Deep Funeral Bronze Gong & Descending Minor Triad
        const minorChord = [220.0, 174.61, 146.83, 110.0]; // A3, F3, D3, A2
        minorChord.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          const filter = ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(320, now);

          osc.frequency.setValueAtTime(freq, now + idx * 0.15);

          gain.gain.setValueAtTime(0.02, now + idx * 0.15);
          gain.gain.linearRampToValueAtTime(0.22, now + idx * 0.15 + 0.08);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.15 + 1.8);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(this.sfxGain!);

          osc.start(now + idx * 0.15);
          osc.stop(now + idx * 0.15 + 2.0);
        });
        break;
      }

      case 'mystery': {
        // Enigmatic Suspended Fifth & Cosmic Shimmer
        const mysteryNotes = [293.66, 440.0, 659.25, 880.0, 1318.51];
        mysteryNotes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.1);

          gain.gain.setValueAtTime(0, now);
          gain.gain.setValueAtTime(0.18, now + idx * 0.1);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.1 + 1.8);

          osc.connect(gain);
          gain.connect(this.sfxGain!);

          osc.start(now + idx * 0.1);
          osc.stop(now + idx * 0.1 + 2.0);
        });
        break;
      }

      case 'survival':
      default: {
        // Warm Dawn Horizon Chord (Relief and quiet perseverance)
        const warmNotes = [329.63, 392.0, 493.88, 587.33, 987.77];
        warmNotes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + idx * 0.08);

          gain.gain.setValueAtTime(0.01, now + idx * 0.08);
          gain.gain.linearRampToValueAtTime(0.16, now + idx * 0.08 + 0.06);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 1.4);

          osc.connect(gain);
          gain.connect(this.sfxGain!);

          osc.start(now + idx * 0.08);
          osc.stop(now + idx * 0.08 + 1.5);
        });
        break;
      }
    }
  }

  /**
   * Temporal Rewind Sound (Reverse warp pitch sweep)
   * Played when the reader rewinds or undoes a step
   */
  public playRewindSound() {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sawtooth';
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(3.0, now);

    // Fast upward laser sweep (rewind effect)
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(950, now + 0.28);

    filter.frequency.setValueAtTime(200, now);
    filter.frequency.exponentialRampToValueAtTime(1600, now + 0.28);

    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + 0.32);
  }

  /**
   * Dramatic Story Prologue Swell
   * Played when the reader initiates a narrative
   */
  public playStoryBeginSound() {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;

    // 1. Heavy cinematic bass hit
    this.playChoiceBoom('Bold');

    // 2. Rising choral pad swell
    const padFreqs = [174.61, 261.63, 349.23, 440.0]; // F minor
    padFreqs.forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + 0.1);

      gain.gain.setValueAtTime(0.01, now + 0.1);
      gain.gain.linearRampToValueAtTime(0.14, now + 0.4);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

      osc.connect(gain);
      gain.connect(this.sfxGain!);

      osc.start(now + 0.1);
      osc.stop(now + 1.5);
    });
  }

  /**
   * Subtle Acoustic Click for UI buttons
   */
  public playClickSound() {
    if (!this.settings.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(900, now);
    osc.frequency.exponentialRampToValueAtTime(250, now + 0.035);

    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + 0.04);
  }

  /**
   * Noise generator utility for whooshes / cinematic impacts
   */
  private playNoiseSwoosh(startTime: number, duration: number, cutoff: number, peakVol: number) {
    if (!this.ctx || !this.sfxGain) return;
    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, startTime);
    filter.frequency.exponentialRampToValueAtTime(100, startTime + duration);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(peakVol, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);

    noise.start(startTime);
    noise.stop(startTime + duration);
  }

  /* --------------------------------------------------------------------------
   * GENERATIVE AMBIENT SOUNDTRACK ENGINE
   * Continuous atmospheric synth drone tailored to active scene tone
   * -------------------------------------------------------------------------- */

  public startAmbient(atmosphere: string = 'mystic') {
    const ctx = this.ensureContext();
    if (!ctx || !this.ambientGain) return;

    if (this.isAmbientPlaying) {
      this.shiftAmbientAtmosphere(atmosphere);
      return;
    }

    this.stopAmbient();
    this.currentAtmosphere = atmosphere;
    this.isAmbientPlaying = true;

    const now = ctx.currentTime;
    const freqs = this.getAmbientFrequencies(atmosphere);

    this.ambientFilter = ctx.createBiquadFilter();
    this.ambientFilter.type = 'lowpass';
    this.ambientFilter.frequency.setValueAtTime(450, now);

    // Subtle LFO modulation on filter cutoff for breathing movement
    this.ambientLFO = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    this.ambientLFO.frequency.setValueAtTime(0.18, now); // Slow breath
    lfoGain.gain.setValueAtTime(120, now);
    this.ambientLFO.connect(lfoGain);
    lfoGain.connect(this.ambientFilter.frequency);
    this.ambientLFO.start(now);

    this.ambientOscs = freqs.map((freq) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.connect(this.ambientFilter!);
      osc.start(now);
      return osc;
    });

    this.ambientFilter.connect(this.ambientGain);

    // Smooth fade in
    this.ambientGain.gain.cancelScheduledValues(now);
    this.ambientGain.gain.setValueAtTime(0, now);
    this.ambientGain.gain.linearRampToValueAtTime(0.25, now + 1.5);
  }

  public shiftAmbientAtmosphere(atmosphere: string) {
    if (!this.ctx || !this.isAmbientPlaying || !this.ambientOscs.length) {
      if (this.settings.ambientEnabled) {
        this.startAmbient(atmosphere);
      }
      return;
    }

    this.currentAtmosphere = atmosphere;
    const now = this.ctx.currentTime;
    const newFreqs = this.getAmbientFrequencies(atmosphere);

    this.ambientOscs.forEach((osc, idx) => {
      const targetFreq = newFreqs[idx % newFreqs.length];
      osc.frequency.setTargetAtTime(targetFreq, now, 1.2);
    });

    if (this.ambientFilter) {
      const targetCutoff = atmosphere === 'hazardous' || atmosphere === 'triumphant' ? 750 : 400;
      this.ambientFilter.frequency.setTargetAtTime(targetCutoff, now, 1.0);
    }
  }

  public stopAmbient() {
    if (!this.isAmbientPlaying || !this.ctx) return;

    const now = this.ctx.currentTime;
    if (this.ambientGain) {
      this.ambientGain.gain.cancelScheduledValues(now);
      this.ambientGain.gain.linearRampToValueAtTime(0, now + 0.8);
    }

    setTimeout(() => {
      this.ambientOscs.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch (e) {}
      });
      this.ambientOscs = [];

      if (this.ambientLFO) {
        try {
          this.ambientLFO.stop();
          this.ambientLFO.disconnect();
        } catch (e) {}
        this.ambientLFO = null;
      }

      this.ambientFilter = null;
      this.isAmbientPlaying = false;
    }, 850);
  }

  private getAmbientFrequencies(atmosphere: string): number[] {
    switch (atmosphere) {
      case 'tense':
        return [73.42, 110.0, 146.83, 220.0]; // D minor base
      case 'hazardous':
        return [82.41, 123.47, 164.81, 233.08]; // E minor dissonant tritone
      case 'mystic':
        return [130.81, 196.0, 261.63, 392.0]; // Open pure 5ths
      case 'triumphant':
        return [130.81, 164.81, 196.0, 261.63]; // C Major warmth
      case 'somber':
        return [87.31, 130.81, 174.61, 261.63]; // F minor depth
      case 'quiet':
      default:
        return [110.0, 164.81, 220.0, 329.63]; // A peaceful
    }
  }

  public isAmbientActive(): boolean {
    return this.isAmbientPlaying;
  }
}

export const soundEngine = new SoundEngine();
