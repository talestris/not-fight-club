export class SoundManager {
  constructor() {
    this.sounds = {
      lightsaber: new Audio("src/assets/sounds/lightsaber.mp3"),
      blaster: new Audio("src/assets/sounds/blaster.mp3"),
      blaster_heavy: new Audio("src/assets/sounds/heavy-blaster-shot.mp3"),
      palpatin: new Audio("src/assets/sounds/palpatin.mp3"),
    };

    this.bgMusic = new Audio("src/assets/sounds/imperial-march");
    this.bgMusic.loop = true;
    this.bgMusic.volume = 0.3;
  }

  playEffect(soundName, isMuted) {
    if (isMuted || !this.sounds[soundName]) return;
    this.sounds[soundName].currentTime = 0;
    this.sounds[soundName]
      .play()
      .catch((err) => console.log("Audio play blocked", err));
  }

  playMusic(isMuted) {
    if (isMuted) {
      this.bgMusic.pause();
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
}
