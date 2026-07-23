export class Character {
  constructor(name, role, avatarUrl, sound, attackPower, defensePower) {
    this.name = name;
    this.role = role;
    this.avatarUrl = avatarUrl;
    this.sound = sound;
    this.maxHp = 100;
    this.currentHp = 100;
    this.attackPower = attackPower;
    this.defensePower = defensePower;
  }
  //methods
}

export const heroes = [
  new Character("Luke Skywalker", "hero", "luke.webp", "lightsaber"),
  new Character("Leia Organa", "hero", "princess-leia.webp", "blaster"),
  new Character("Padme Amidala", "hero", "padme.webp", "blaster_fast"),
  new Character("Chewbacca", "hero", "chewbacca.webp", "blaster"),
];

export const enemies = [
  new Character("Darth Vader", "enemy", "darth-vader.webp", "force_choke"),
  new Character(
    "Emperor Palpatine",
    "enemy",
    "emperor-palpatine.webp",
    "force_lightning",
  ),
  new Character(
    "Imperial Trooper",
    "enemy",
    "imperial-soldier.webp",
    "blaster_miss",
  ),
  new Character("Jabba The Hutt", "enemy", "jabba.webp", "blaster"),
];
