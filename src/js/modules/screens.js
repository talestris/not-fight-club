const app = document.querySelector("#app");

export const screens = {
  registration: () => `
    <div class="screen start-screen">
      <h1>Not a fight club: Star Wars Edition</h1>
      <form class="form reg-form" id="reg-form">
        <label for="username">Choose your name:</label>
        <input type="text" id="username" placeholder="Leia Organa" required maxlength="20">
        <button type="submit" class="btn start-btn">Start the game</button>
      </form>
    </div>
`,

  home: (state) => `
    <div class="screen home-screen">
      <h2>Rebel Command Center</h2>
      <p class="welcome-text">Welcome, <strong>${state.player.name}</strong>!</p>
      <nav class="menu">
        <div class="menu-btns">
          <button id="home-btn" class="btn">Home</button>
          <button id="profile-btn" class="btn">Profile</button>
          <button id="settings-btn" class="btn">Settings</button>
        </div>
      </nav>
    </div>
  `,

  battle: () => `
    <div class="screen battle-screen">
      <h2>May the Force be with you!</h2>
      <button type="button" class="btn" id="fight-btn">Fight!</button>
    </div>
  `,

  settings: () => `
    <div class="screen settings-screen">
      <h2>Here you can change the character's name</h2>
      <form class="form rename-form" id="rename-form">
        <label for="rename">Change the name:</label>
        <input type="text" id="rename" required maxlength="20">
        <button type="submit" class="btn rename-btn">Enter</button>
      </form>
    </div>
`,
};
