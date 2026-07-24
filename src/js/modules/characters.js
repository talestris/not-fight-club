export class Character {
  constructor(
    name,
    role,
    avatarUrl,
    sound,
    attackPower,
    defensePower,
    attackZoneCount = 1,
    defenseZonesCount = 2,
  ) {
    this.name = name;
    this.role = role;
    this.avatarUrl = avatarUrl;
    this.sound = sound;
    this.maxHp = 100;
    this.currentHp = 100;
    this.attackPower = attackPower;
    this.defensePower = defensePower;
    this.attackZoneCount = attackZoneCount;
    this.defenseZonesCount = defenseZonesCount;
  }
}

export const heroes = [
  new Character("Luke Skywalker", "hero", "luke.webp", "lightsaber", 25, 0),
  new Character(
    "Leia Organa",
    "hero",
    "princess-leia.webp",
    "lightsaber",
    25,
    0,
  ),
  new Character("Padme Amidala", "hero", "padme.webp", "blaster_fast", 25, 0),
  new Character("Chewbacca", "hero", "chewbacca.webp", "blaster", 25, 0),
];

export const enemies = [
  new Character(
    "Darth Vader",
    "enemy",
    "darth-vader.webp",
    "force_choke",
    20,
    0,
    2,
    1,
  ),
  new Character(
    "Emperor Palpatine",
    "enemy",
    "emperor-palpatine.webp",
    "force_lightning",
    30,
    0,
    1,
    3,
  ),
  new Character(
    "Imperial Trooper",
    "enemy",
    "imperial-soldier.webp",
    "blaster_miss",
    15,
    0,
    1,
    2,
  ),
  new Character(
    "Jabba The Hutt",
    "enemy",
    "jabba.webp",
    "blaster",
    25,
    0,
    1,
    1,
  ),
];
