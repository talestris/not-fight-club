import { screens } from "./screens";
import { enemies, heroes } from "./characters";
import { SoundManager } from "./utils";

export class GameScreens {
  static registration = "registration";
  static home = "home";
  static character = "character";
  static settings = "settings";
  static battle = "battle";
}

export class GameApp {
  constructor() {
    this.appContainer = document.querySelector("#app");
    this.soundManager = new SoundManager();

    const savedState = localStorage.getItem("talestris_not_fight_club_state");

    if (savedState) {
      const parsed = JSON.parse(savedState);
      this.player = parsed.player;
      this.currentOpponent = parsed.currentOpponent;
      this.currentScreen = parsed.currentScreen;
      this.battleLogData = parsed.battleLogData || [];
    } else {
      this.player = {
        name: "",
        avatarUrl: "princess-leia.webp",
        wins: 0,
        losses: 0,
        maxHp: 100,
        currentHp: 100,
        attackPower: 25,
        isMuted: false,
      };
      this.currentOpponent = null;
      this.currentScreen = GameScreens.registration;
      this.battleLogData = [];
    }

    this.roundSelection = {
      attack: [],
      defense: [],
    };

    this.transitions = {
      [GameScreens.registration]: { submit_name: GameScreens.home },
      [GameScreens.home]: {
        go_character: GameScreens.character,
        go_settings: GameScreens.settings,
        start_battle: GameScreens.battle,
      },
      [GameScreens.character]: {
        save_character: GameScreens.home,
        go_settings: GameScreens.settings,
        go_home: GameScreens.home,
        start_battle: GameScreens.battle,
      },
      [GameScreens.settings]: {
        save_settings: GameScreens.home,
        go_home: GameScreens.home,
        go_character: GameScreens.character,
        start_battle: GameScreens.battle,
      },
      [GameScreens.battle]: {
        finish_battle: GameScreens.home,
      },
    };
  }

  saveToStorage() {
    localStorage.setItem(
      "talestris_not_fight_club_state",
      JSON.stringify({
        player: this.player,
        currentOpponent: this.currentOpponent,
        currentScreen: this.currentScreen,
        battleLogData: this.battleLogData,
      }),
    );
  }

  dispatch(event, payload = null) {
    const nextScreen = this.transitions[this.currentScreen]?.[event];

    if (nextScreen) {
      if (payload) {
        if (payload.playerName !== undefined)
          this.player.name = payload.playerName;
        if (payload.avatarUrl !== undefined)
          this.player.avatarUrl = payload.avatarUrl;
      }

      this.currentScreen = nextScreen;
      this.saveToStorage();
      this.render();
    } else {
      console.warn(
        `Action "${event}" is missing for screen "${this.currentScreen}"`,
      );
    }
  }

  initNavigation() {
    let nav = document.querySelector("#global-nav");

    if (!nav) {
      nav = document.createElement("nav");
      nav.id = "global-nav";
      nav.className = "menu";
      nav.innerHTML = `
        <button type="button" id="nav-mute-btn" class="btn mute-btn">
          ${this.player.isMuted ? "🔇 Sound: OFF" : "🔊 Sound: ON"}
        </button>
        <div class="menu-btns" id="menu-btns">
          <button type="button" id="nav-home-btn" class="btn">Home</button>
          <button type="button" id="nav-char-btn" class="btn">Character</button>
          <button type="button" id="nav-settings-btn" class="btn">Settings</button>
        </div>
      `;

      this.appContainer.prepend(nav);

      document.querySelector("#nav-home-btn").addEventListener("click", () => {
        this.dispatch("go_home");
      });

      document.querySelector("#nav-char-btn").addEventListener("click", () => {
        this.dispatch("go_character");
      });

      document
        .querySelector("#nav-settings-btn")
        .addEventListener("click", () => {
          this.dispatch("go_settings");
        });
    }

    const menuBtns = nav.querySelector("#menu-btns");
    const muteBtn = nav.querySelector("#nav-mute-btn");

    muteBtn.addEventListener("click", () => {
      this.player.isMuted = !this.player.isMuted;
      this.soundManager.playMusic(this.player.isMuted);
      muteBtn.innerHTML = this.player.isMuted
        ? "🔇 Sound: OFF"
        : "🔊 Sound: ON";
      this.saveToStorage();
    });

    if (this.currentScreen === GameScreens.registration) {
      nav.style.display = "none";
    } else if (this.currentScreen === GameScreens.battle) {
      nav.style.display = "flex";
      menuBtns.style.display = "none";
      muteBtn.style.display = "inline-flex";
    } else {
      nav.style.display = "flex";
      menuBtns.style.display = "flex";
      muteBtn.style.display = "none";
    }
  }

  getRandomZones(zones, count) {
    const shuffled = [...zones].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  }

  processTurn() {
    const zones = ["head", "neck", "chest", "belly", "legs"];
    const enemy = this.currentOpponent;

    const playerAvatar = this.player.avatarUrl;

    const currentHeroData = heroes.find((hero) =>
      playerAvatar.includes(hero.avatarUrl),
    );
    const playerSound = currentHeroData ? currentHeroData.sound : "blaster";

    const enemyAttacks = this.getRandomZones(zones, enemy.attackZoneCount);
    const enemyDefenses = this.getRandomZones(zones, enemy.defenseZonesCount);

    const playerAttacks = this.roundSelection.attack;
    const playerDefenses = this.roundSelection.defense;

    let turnLogs = [];

    playerAttacks.forEach((zone) => {
      const isBlocked = enemyDefenses.includes(zone);
      const isCrit = Math.random() < 0.2;
      let damageDealt = 0;

      if (isCrit) {
        damageDealt = Math.round(this.player.attackPower * 1.5);
      } else if (!isBlocked) {
        damageDealt = this.player.attackPower;
      }

      enemy.currentHp -= damageDealt;
      if (enemy.currentHp < 0) enemy.currentHp = 0;

      this.soundManager.playEffect(playerSound, this.player.isMuted);

      turnLogs.push({
        who: this.player.name,
        whom: enemy.name,
        zone: zone,
        damage: damageDealt,
        isCrit: isCrit,
        isBlocked: isBlocked && !isCrit,
        isPlayer: true,
      });
    });

    enemyAttacks.forEach((zone) => {
      const isBlocked = playerDefenses.includes(zone);
      const isCrit = Math.random() < 0.2;
      let damageDealt = 0;

      if (isCrit) {
        damageDealt = Math.round(enemy.attackPower * 1.5);
      } else if (!isBlocked) {
        damageDealt = enemy.attackPower;
      }

      this.player.currentHp -= damageDealt;
      if (this.player.currentHp < 0) this.player.currentHp = 0;

      this.soundManager.playEffect(enemy.sound, this.player.isMuted);

      turnLogs.push({
        who: enemy.name,
        whom: this.player.name,
        zone: zone,
        damage: damageDealt,
        isCrit: isCrit,
        isBlocked: isBlocked && !isCrit,
        isPlayer: false,
      });
    });

    this.battleLogData = [...turnLogs, ...this.battleLogData];

    if (this.player.currentHp <= 0 || enemy.currentHp <= 0) {
      this.soundManager.stopAllEffects();
      this.soundManager.stopMusic();

      const vsLabel = document.querySelector(".vs-label");

      if (this.player.currentHp <= 0 && enemy.currentHp <= 0) {
        if (vsLabel) {
          vsLabel.innerHTML = "<span class='log-crit'>IT'S A DRAW!</span>";
        }

        this.battleLogData.unshift({
          who: "SYSTEM",
          whom: "GALAXY",
          zone: "arena",
          damage: 0,
          isCrit: true,
          isBlocked: false,
          isPlayer: true,
        });

        this.soundManager.playEffect("main_theme", this.player.isMuted);
      } else if (this.player.currentHp <= 0) {
        if (vsLabel)
          vsLabel.innerHTML = "<span class='log-whom'>DEFEAT...</span>";
        this.player.losses += 1;
        this.soundManager.playEffect("loss", this.player.isMuted);
      } else {
        if (vsLabel)
          vsLabel.innerHTML = "<span class='log-who'>VICTORY!</span>";
        this.player.wins += 1;
        this.soundManager.playEffect("win", this.player.isMuted);
      }

      this.currentOpponent = null;
      setTimeout(() => {
        this.soundManager.stopMusic();
        Object.values(this.soundManager.sounds).forEach((sound) => {
          sound.pause();
          sound.currentTime = 0;
        });

        this.dispatch("finish_battle");
      }, 7000);

      return;
    }
    //this.roundSelection = { attack: [], defense: [] };
    this.saveToStorage();
    this.render();
  }

  render() {
    this.initNavigation();

    let screenContainer = document.querySelector("#screen-content");

    if (!screenContainer) {
      screenContainer = document.createElement("div");
      screenContainer.id = "screen-content";
      this.appContainer.appendChild(screenContainer);
    }

    screenContainer.innerHTML = screens[this.currentScreen](this);

    if (this.currentScreen === GameScreens.registration) {
      const form = document.querySelector("#reg-form");
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const inputRaw = document.querySelector("#username").value;

        let inputName = inputRaw.trim();

        if (inputName === "") {
          inputName = "Rebel Soldier";
        }

        this.dispatch("submit_name", { playerName: inputName });
      });
    }

    if (this.currentScreen === GameScreens.home) {
      const startBattleBtn = document.querySelector("#start-battle-btn");
      startBattleBtn.addEventListener("click", () => {
        let randomIndex;
        let selectedEnemy;

        do {
          randomIndex = Math.floor(Math.random() * enemies.length);
          selectedEnemy = enemies[randomIndex];
        } while (
          this.lastOpponentName &&
          selectedEnemy.name === this.lastOpponentName
        );

        this.lastOpponentName = selectedEnemy.name;

        this.soundManager.playMusic(this.player.isMuted);

        this.currentOpponent = {
          name: selectedEnemy.name,
          avatarUrl: selectedEnemy.avatarUrl,
          currentHp: selectedEnemy.maxHp,
          maxHp: selectedEnemy.maxHp,
          attackPower: selectedEnemy.attackPower,
          defensePower: selectedEnemy.defensePower,
          attackZoneCount: selectedEnemy.attackZoneCount,
          defenseZonesCount: selectedEnemy.defenseZonesCount,
          sound: selectedEnemy.sound,
        };

        this.player.currentHp = this.player.maxHp;
        this.battleLogData = [];
        this.roundSelection = { attack: [], defense: [] };

        this.dispatch("start_battle");
      });
    }

    if (this.currentScreen === GameScreens.character) {
      const form = document.querySelector("#avatar-form");
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const selectedAvatar = document.querySelector(
          'input[name="player-avatar"]:checked',
        ).value;
        this.dispatch("save_character", { avatarUrl: selectedAvatar });
      });
    }

    if (this.currentScreen === GameScreens.settings) {
      const form = document.querySelector("#rename-form");
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const inputRaw = document.querySelector("#rename").value;

        let newName = inputRaw.trim();

        if (newNameName === "") {
          newNameName = "Rebel Soldier";
        }

        this.dispatch("save_settings", { playerName: newName });
      });
    }

    if (this.currentScreen === GameScreens.battle) {
      const fightBtn = document.querySelector("#fight-btn");
      const attackInputs = document.querySelectorAll(
        'input[name="attack-zone"]',
      );
      const defenseInputs = document.querySelectorAll(
        'input[name="defense-zone"]',
      );

      if (!this.player.isMuted) {
        const startMusicOnFirstClick = () => {
          this.soundManager.playMusic(this.player.isMuted);
          window.removeEventListener("click", startMusicOnFirstClick);
        };
        window.addEventListener("click", startMusicOnFirstClick);
      }

      const updateInputsState = (e) => {
        const checkedDefense = Array.from(defenseInputs).filter(
          (i) => i.checked,
        );

        if (
          e &&
          e.target.name === "defense-zone" &&
          checkedDefense.length > 2
        ) {
          e.target.checked = false;
          return;
        }

        this.roundSelection.attack = Array.from(attackInputs)
          .filter((i) => i.checked)
          .map((i) => i.value);

        this.roundSelection.defense = Array.from(defenseInputs)
          .filter((i) => i.checked)
          .map((i) => i.value);

        if (
          this.roundSelection.attack.length === 1 &&
          this.roundSelection.defense.length === 2
        ) {
          fightBtn.removeAttribute("disabled");
        } else {
          fightBtn.setAttribute("disabled", "true");
        }
      };

      attackInputs.forEach((input) =>
        input.addEventListener("change", (e) => updateInputsState(e)),
      );
      defenseInputs.forEach((input) =>
        input.addEventListener("change", (e) => updateInputsState(e)),
      );

      updateInputsState();

      fightBtn.addEventListener("click", () => {
        this.processTurn();
      });
    }
  }
}
