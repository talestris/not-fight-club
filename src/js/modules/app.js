import { screens } from "./screens";

export class GameScreens {
  static registration = "registration";
  static home = "home";
  static settings = "settings";
  static battle = "battle";
}

export class GameApp {
  constructor() {
    this.appContainer = document.querySelector("#app");

    this.player = {
      name: "",
      avatarUrl: "default-avatar.webp",
      wins: 0,
      losses: 0,
    };

    this.currentScreen = GameScreens.registration;

    this.transitions = {
      [GameScreens.registration]: { submit_name: GameScreens.settings },
      [GameScreens.home]: {
        go_settings: GameScreens.settings,
        start_battle: GameScreens.battle,
        go_home: GameScreens.home,
      },
      [GameScreens.settings]: {
        save_settings: GameScreens.home,
        go_home: GameScreens.home,
        start_battle: GameScreens.battle,
      },
      [GameScreens.battle]: {
        exit_battle: GameScreens.home,
        go_home: GameScreens.home,
        go_settings: GameScreens.settings,
      },
    };
  }

  dispatch(event, payload = null) {
    const nextScreen = this.transitions[this.currentScreen]?.[event];

    if (nextScreen) {
      if (payload && payload.playerName) {
        this.player.name = payload.playerName;
      }
      if (payload && payload.avatarUrl) {
        this.player.avatarUrl = payload.avatarUrl;
      }

      this.currentScreen = nextScreen;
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
        <div class="menu-btns">
          <button type="button" id="nav-home-btn" class="btn">Home</button>
          <button type="button" id="nav-settings-btn" class="btn">Settings</button>
        </div>
      `;

      this.appContainer.prepend(nav);

      document.querySelector("#nav-home-btn").onclick = () =>
        this.dispatch("go_home");
      document.querySelector("#nav-settings-btn").onclick = () =>
        this.dispatch("go_settings");
    }

    if (this.currentScreen === GameScreens.registration) {
      nav.style.display = "none";
    } else {
      nav.style.display = "flex";
    }
  }

  render() {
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
        const inputName = document.querySelector("#username").value;
        this.dispatch("submit_name", { playerName: inputName });
      });
    }

    if (this.currentScreen === GameScreens.home) {
      document.querySelector("#start-battle-btn").onclick = () => {
        this.dispatch("start_battle");
      };
    }

    if (this.currentScreen === GameScreens.settings) {
      const form = document.querySelector("#rename-form");
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const newName = document.querySelector("#rename").value;
        const selectedAvatar = document.querySelector(
          'input[name="player-avatar"]:checked',
        ).value;
        this.dispatch("save_settings", {
          playerName: newName,
          avatarUrl: selectedAvatar,
        });
      });
    }

    if (this.currentScreen === GameScreens.battle) {
      document.querySelector;
    }
  }
}
