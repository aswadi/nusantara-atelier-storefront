/* ==========================================================================
   Nusantara Atelier — Day/Night Sequential Background Music & Tactile Audio
   Strictly NO Autoplay · Local-Time Playlist Selection · MIT License
   ========================================================================== */

class AmbientMusicController {
  /**
   * @param {object} playlistsConfig - playlists object from store-config.json
   * @param {() => string} getLang - returns active language code ('id'|'en'|'ko')
   * @param {(state: object) => void} onStateChange - UI update callback
   */
  constructor(playlistsConfig, getLang, onStateChange) {
    this.config = playlistsConfig || { dayHoursStart: 6, nightHoursStart: 18, day: [], night: [] };
    this.getLang = getLang;
    this.onStateChange = onStateChange;

    this.mode = this.detectLocalPeriod();
    this.isAutoMode = true;
    this.trackIndex = 0;
    this.isPlaying = false;
    this.uiSoundEnabled = false;

    this.audio = new Audio();
    this.audio.preload = "none";
    this.audio.autoplay = false;
    this.audio.volume = 0.45;

    this.audio.addEventListener("ended", () => {
      this.nextTrack(true);
    });

    this.audio.addEventListener("error", () => {
      this.isPlaying = false;
      this.emitState();
    });

    this.audioCtx = null;
  }

  detectLocalPeriod(date = new Date()) {
    const hour = date.getHours();
    const dayStart = Number(this.config.dayHoursStart ?? 6);
    const nightStart = Number(this.config.nightHoursStart ?? 18);
    return hour >= dayStart && hour < nightStart ? "day" : "night";
  }

  getActivePlaylist() {
    return (this.config[this.mode] && this.config[this.mode].length > 0)
      ? this.config[this.mode]
      : [];
  }

  getCurrentTrack() {
    const list = this.getActivePlaylist();
    if (!list.length) return null;
    return list[this.trackIndex % list.length];
  }

  getLocalizedTrackTitle() {
    const track = this.getCurrentTrack();
    if (!track) return "—";
    const lang = this.getLang();
    return (track.title && (track.title[lang] || track.title.en || track.title.id)) || track.id;
  }

  async togglePlay() {
    const track = this.getCurrentTrack();
    if (!track) return;

    if (this.isPlaying) {
      this.audio.pause();
      this.isPlaying = false;
      this.emitState();
      return;
    }

    if (!this.audio.src || !this.audio.src.endsWith(track.src)) {
      this.audio.src = track.src;
    }

    try {
      await this.audio.play();
      this.isPlaying = true;
    } catch (_) {
      this.isPlaying = false;
    }
    this.emitState();
  }

  async nextTrack(keepPlaying = this.isPlaying) {
    const list = this.getActivePlaylist();
    if (!list.length) return;
    this.trackIndex = (this.trackIndex + 1) % list.length;
    const track = this.getCurrentTrack();
    this.audio.src = track.src;
    if (keepPlaying) {
      try {
        await this.audio.play();
        this.isPlaying = true;
      } catch (_) {
        this.isPlaying = false;
      }
    }
    this.emitState();
  }

  async toggleDayNightMode() {
    this.mode = this.mode === "day" ? "night" : "day";
    this.isAutoMode = false;
    this.trackIndex = 0;
    const track = this.getCurrentTrack();
    if (track) {
      this.audio.src = track.src;
      if (this.isPlaying) {
        try {
          await this.audio.play();
        } catch (_) {
          this.isPlaying = false;
        }
      }
    }
    this.emitState();
  }

  toggleUiSound() {
    this.uiSoundEnabled = !this.uiSoundEnabled;
    if (this.uiSoundEnabled) {
      this.playClickChime();
    }
    this.emitState();
  }

  playClickChime() {
    if (!this.uiSoundEnabled) return;
    try {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;
      if (!this.audioCtx) this.audioCtx = new AudioContextCtor();
      if (this.audioCtx.state === "suspended") this.audioCtx.resume();

      const now = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.045);

      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    } catch (_) {
      // Ignore audio errors on restricted devices
    }
  }

  emitState() {
    if (typeof this.onStateChange === "function") {
      this.onStateChange({
        mode: this.mode,
        isAutoMode: this.isAutoMode,
        isPlaying: this.isPlaying,
        trackIndex: this.trackIndex,
        totalTracks: this.getActivePlaylist().length,
        trackTitle: this.getLocalizedTrackTitle(),
        uiSoundEnabled: this.uiSoundEnabled,
      });
    }
  }
}

window.AmbientMusicController = AmbientMusicController;
