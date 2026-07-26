import { heroes } from "./characters";
import { enemies } from "./characters";

//const app = document.querySelector("#app");

export const screens = {
  registration: () => `
    <div class="screen start-screen">
      <h1 class="title-main">Not a fight club: Star Wars Edition</h1>
      <form class="form reg-form" id="reg-form">
        <label for="username">Choose your name:</label>
        <input type="text" id="username" placeholder="Leia Organa" required maxlength="20">
        <button type="submit" class="btn start-btn">Welcome to Galaxy</button>
      </form>
    </div>
`,

  home: (state) => `
    <div class="screen home-screen">
      <h2 class="subtitle">Rebel Command Center</h2>
      <div class="main-actions">
        <button type="button" id="start-battle-btn" class="btn action-btn">Start the battle!</button>
      </div>
    </div>
  `,

  character: (state) => {
    const avatarsHtml = heroes
      .map((hero) => {
        const isChecked =
          state.player.avatarUrl === hero.avatarUrl ? "checked" : "";
        return `
          <label class="avatar-option">
            <input type="radio" name="player-avatar" value="${hero.avatarUrl}" ${isChecked} required>
            <div class="avatar-card">
              <img src="src/assets/images/${hero.avatarUrl}" alt="${hero.name}">
              <span class="text">${hero.name}</span>
            </div>
          </label>
        `;
      })
      .join("");
    return `
      <div class="screen character-screen">
        <h2 class="subtitle">Character Profile</h2>
        <div class="character-profile">
          <img class="menu-avatar" alt="avatar" src="src/assets/images/${state.player.avatarUrl}">
          <p class="text welcome-text">Welcome, <strong>${state.player.name}</strong>!</p>
        </div>
        <div class="player-stats">
          <p class="text">Wins: ${state.player.wins} | Losses: ${state.player.losses}</p>
        </div>
        <form class="avatar-form" id="avatar-form">
          <div class="avatars">${avatarsHtml}</div>
          <button type="submit" class="btn save-btn">Save Avatar</button>
        </form>
      </div>
    `;
  },

  settings: (state) => `
      <div class="screen settings-screen">
        <h2 class="subtitle">Profile configuration</h2>
        <form class="form rename-form" id="rename-form">
            <label for="rename">Your name:</label>
            <input type="text" id="rename" value="${state.player.name}" required maxlength="20">
          <button type="submit" class="btn rename-btn">Save Profile</button>
        </form>
      </div>
    `,

  battle: (state) => {
    const player = state.player;
    const enemy = state.currentOpponent;
    const playerHpPercent = (player.currentHp / player.maxHp) * 100;
    const enemyHpPercent = (enemy.currentHp / enemy.maxHp) * 100;

    const isDefChecked = (zone) =>
      state.roundSelection.defense.includes(zone) ? "checked" : "";
    const isAttackChecked = (zone) =>
      state.roundSelection.attack.includes(zone) ? "checked" : "";

    const logsHtml =
      state.battleLogData.length === 0
        ? `<p class="log-placeholder">The battle has begun... May the Force be with you!</p>`
        : [...state.battleLogData]
            .map((log) => {
              let statusText = "";
              if (log.isCrit)
                statusText = `<span class="log-crit">CRITICAL DAMAGE!</span>`;
              else if (log.isBlocked)
                statusText = `<span class="log-blocked">(BLOCKED)</span>`;

              return `
              <div class="log-entry ${log.isPlayer ? "player-action" : "enemy-action"}">
                <span class="log-who">${log.who}</span> attacked
                <span class="log-whom">${log.whom}</span> in the
                <span class="log-zone">[${log.zone.toUpperCase()}]</span>.
                Dealt <span class="log-damage">${log.damage} DMG</span> ${statusText}
              </div>
            `;
            })
            .join("");

    return `
    <div class="screen battle-screen">
      <div class="arena">
        <div class="fighter player-side">
          <h3 class="char-name">${player.name}</h3>
          <div class="avatar-card">
            <img src="src/assets/images/${player.avatarUrl}" alt="player">
          </div>
          <div class="hp">
            <div class="hp-bar-container">
              <div class="hp-bar" style="width: ${playerHpPercent}%"></div>
            </div>
            <span class="hp-txt">${player.currentHp} / ${player.maxHp} HP</span>
          </div>
        </div>
      <div class="battle-controls">
        <div class="subtitle vs-label">VS</div>
        <div class="zones">
          <div class="zones-list">
            <h4 class="title-zones">Select <strong>2</strong> Defense Zones</h4>
            <label class="zone-item">
              <input type="checkbox" name="defense-zone" value="head" ${isDefChecked("head")}>
              <span class="zone-txt">Head</span>
            </label>
            <label class="zone-item">
              <input type="checkbox" name="defense-zone" value="neck" ${isDefChecked("neck")}>
              <span class="zone-txt">Neck</span>
            </label>
            <label class="zone-item">
              <input type="checkbox" name="defense-zone" value="chest" ${isDefChecked("chest")}>
              <span class="zone-txt">Chest</span>
            </label>
            <label class="zone-item">
              <input type="checkbox" name="defense-zone" value="belly" ${isDefChecked("belly")}>
              <span class="zone-txt">Belly</span>
            </label>
            <label class="zone-item">
              <input type="checkbox" name="defense-zone" value="legs" ${isDefChecked("legs")}>
              <span class="zone-txt">Legs</span>
            </label>
          </div>
          <div class="zones-list">
            <h4 class="title-zones">Select <strong> 1 </strong> Attack Zone</h4>
            <label class="zone-item">
              <input type="radio" name="attack-zone" value="head" ${isAttackChecked("head")}>
              <span class="zone-txt">Head</span>
            </label>
            <label class="zone-item">
              <input type="radio" name="attack-zone" value="neck" ${isAttackChecked("neck")}>
              <span class="zone-txt">Neck</span>
            </label>
            <label class="zone-item">
              <input type="radio" name="attack-zone" value="chest" ${isAttackChecked("chest")}>
              <span class="zone-txt">Chest</span>
            </label>
            <label class="zone-item">
              <input type="radio" name="attack-zone" value="belly" ${isAttackChecked("belly")}>
              <span class="zone-txt">Belly</span>
            </label>
            <label class="zone-item">
              <input type="radio" name="attack-zone" value="legs" ${isAttackChecked("legs")}>
              <span class="zone-txt">Legs</span>
            </label>
          </div>
        </div>
        <button type="button" class="btn" id="fight-btn" disabled>Fight!</button>
      </div>
        <div class="fighter enemy-side">
          <h3 class="char-name">${enemy.name}</h3>
          <div class="avatar-card">
            <img src="src/assets/images/${enemy.avatarUrl}" alt="enemy">
          </div>
          <div class="hp">
            <div class="hp-bar-container">
              <div class="hp-bar" style="width: ${enemyHpPercent}%"></div>
            </div>
            <span class="hp-txt">${enemy.currentHp} / ${enemy.maxHp} HP</span>
          </div>
        </div>
      </div>
      <div class="battle-actions">

      </div>
      <div class="battle-log" id="battle-log">
        ${logsHtml}
      </div>
    </div>
  `;
  },
};
