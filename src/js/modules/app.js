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
      [GameScreens.registration]: { submit_name: GameScreens.home },
      [GameScreens.home]: {
        go_settings: GameScreens.settings,
        start_battle: GameScreens.battle,
      },
      [GameScreens.settings]: { save_settings: GameScreens.home },
      [GameScreens.battle]: { exit_battle: GameScreens.home },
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

  render() {
    this.appContainer.innerHTML = screens[this.currentScreen](this);

    if (this.currentScreen === GameScreens.registration) {
      const form = document.querySelector("#reg-form");
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const inputName = document.querySelector("#username").value;
        this.dispatch("submit_name", { playerName: inputName });
      });
    }

    if (this.currentScreen === GameScreens.home) {
      document.querySelector("#settings-btn").onclick = () => {
        this.dispatch("go_settings");
      };
    }

    if (this.currentScreen === GameScreens.settings) {
      document.querySelector("#fight-btn").onclick = () =>
        this.dispatch("start_battle");
    }

    if (this.currentScreen === GameScreens.battle) {
    }
  }
}
