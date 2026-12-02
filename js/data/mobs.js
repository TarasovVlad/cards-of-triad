const mobTypes = {
  wolf: { name: 'Волк', element: 'nature', health: 10, attack: 3 },
  salamander: { name: 'Саламандра', element: 'fire', health: 12, attack: 3 },
  waterElemental: { name: 'Водный элементаль', element: 'water', health: 11, attack: 3 },

  golem: { name: 'Голем', element: 'nature', health: 22, attack: 2 },
  slime: { name: 'Слизень', element: 'water', health: 16, attack: 2 },
  lavaGuard: { name: 'Лавовый страж', element: 'fire', health: 19, attack: 2 },

  imp: { name: 'Имп', element: 'fire', health: 6, attack: 5 },
  siren: { name: 'Сирена', element: 'water', health: 7, attack: 6 },
  spider: { name: 'Ядовитый паук', element: 'nature', health: 8, attack: 5 },

  dragon: { name: 'Огненный дракон', element: 'fire', health: 60, attack: 8, isBoss: true },
  iceDragon: { name: 'Ледяной дракон', element: 'water', health: 60, attack: 8, isBoss: true },
  ancientEnt: { name: 'Древний энт', element: 'nature', health: 60, attack: 8, isBoss: true },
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
