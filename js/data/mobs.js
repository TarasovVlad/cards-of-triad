const mobTypes = {
  wolf: { name: 'Волк', element: 'nature', health: 10, attack: 3, art: 'wolf.webp' },
  salamander: { name: 'Саламандра', element: 'fire', health: 12, attack: 3, art: 'salamander.webp' },
  waterElemental: { name: 'Водный элементаль', element: 'water', health: 11, attack: 3, art: 'water-elemental.webp' },

  golem: { name: 'Голем', element: 'nature', health: 22, attack: 2, art: 'golem.webp' },
  slime: { name: 'Слизень', element: 'water', health: 16, attack: 2, art: 'slime.webp' },
  lavaGuard: { name: 'Лавовый страж', element: 'fire', health: 19, attack: 2, art: 'lava-guard.webp' },

  imp: { name: 'Имп', element: 'fire', health: 6, attack: 5, art: 'imp.webp' },
  siren: { name: 'Сирена', element: 'water', health: 7, attack: 6, art: 'siren.webp' },
  spider: { name: 'Ядовитый паук', element: 'nature', health: 8, attack: 5, art: 'spider.webp' },

  dragon: { name: 'Огненный дракон', element: 'fire', health: 60, attack: 8, isBoss: true, art: 'fire-dragon.webp' },
  iceDragon: { name: 'Ледяной дракон', element: 'water', health: 60, attack: 8, isBoss: true, art: 'ice-dragon.webp' },
  ancientEnt: { name: 'Древний энт', element: 'nature', health: 60, attack: 8, isBoss: true, art: 'ancient-ent.webp' },
}

const mobGroups = {
  normal: ['wolf', 'salamander', 'waterElemental'],
  tank: ['golem', 'slime', 'lavaGuard'],
  glass: ['imp', 'siren', 'spider'],
  boss: ['dragon', 'iceDragon', 'ancientEnt'],
}

export const waves = [
  ['normal', 'glass', 'tank', 'normal'],
  ['normal', 'glass', 'tank', 'glass', 'normal'],
  ['tank', 'glass', 'normal', 'boss'],
]

let lastMobId = 0

const getRandomMob = (group) => {
  const availableMobs = mobGroups[group]
  const randomIndex = Math.floor(Math.random() * availableMobs.length)

  return availableMobs[randomIndex]
}

const createMob = (typeKey) => {
  const mobType = mobTypes[typeKey]
  lastMobId += 1

  return { ...mobType, id: lastMobId, maxHealth: mobType.health }
}

export const createWave = (waveIndex) => {
  return waves[waveIndex].map((group) => {
    const typeKey = getRandomMob(group)

    return createMob(typeKey)
  })
}
