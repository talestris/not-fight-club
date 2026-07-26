export class SoundManager {
  constructor() {
    this.sounds = {
      lightsaber: new Audio("src/assets/sounds/lightsaber.mp3"),
      blaster: new Audio("src/assets/sounds/blaster.mp3"),
      //blaster_heavy: new Audio("src/assets/sounds/heavy-blaster-shot.wav"),
      palpatin: new Audio("src/assets/sounds/palpatin.mp3"),
      jabba_blaster: new Audio("src/assets/sounds/jabba-blaster.mp3"),
      roar: new Audio("src/assets/sounds/roar-chewie.mp3"),
      main_theme: new Audio("src/assets/sounds/main-theme.mp3"),
      loss: new Audio("src/assets/sounds/lack-of-faith.mp3"),
      win: new Audio("src/assets/sounds/unlimited-power.mp3"),
    };

    this.bgMusic = new Audio("src/assets/sounds/imperial-march.mp3");
    this.bgMusic.loop = true;
    this.bgMusic.volume = 0.3;
  }

  playEffect(soundName, isMuted) {
    if (isMuted || !this.sounds[soundName]) return;

    const sound = this.sounds[soundName];
    sound.currentTime = 0;

    const playPromise = sound.play();

    if (playPromise !== undefined) {
      playPromise.catch((err) => {
        console.log(
          `Audio ${soundName} status: interrupted or blocked safety.`,
        );
      });
    }
  }

  playMusic(isMuted) {
    if (isMuted) {
      this.bgMusic.pause();

      Object.values(this.sounds).forEach((sound) => {
        sound.pause();
        sound.currentTime = 0;
      });
    } else {
      this.bgMusic
        .play()
        .catch((err) => console.log("Music play blocked", err));
    }
  }

  stopMusic() {
    this.bgMusic.pause();
    this.bgMusic.currentTime = 0;
  }

  stopAllEffects() {
    /*Object.values(this.sounds).forEach((sound) => {
      sound.pause();
      sound.currentTime = 0;
    });*/
    const battleSounds = [
      "lightsaber",
      "blaster",
      "palpatin",
      "jabba_blaster",
      "roar",
    ];

    battleSounds.forEach((soundName) => {
      const sound = this.sounds[soundName];
      if (sound) {
        sound.pause();
        sound.currentTime = 0;
      }
    });
  }
}
