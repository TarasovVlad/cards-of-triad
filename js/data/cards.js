export const cardTypes = {
  strike: { name: 'Удар', icon: '⚔️' },
  shield: { name: 'Щит', icon: '🛡️' },
}

export const cards = [
  { name: 'Искра', element: 'fire', type: 'strike', cost: 0, power: 2, art: 'fire-spark.webp' },
  { name: 'Огненный удар', element: 'fire', type: 'strike', cost: 1, power: 5, art: 'fire-strike.webp' },
  { name: 'Огненный удар', element: 'fire', type: 'strike', cost: 1, power: 5, art: 'fire-strike.webp' },
  { name: 'Пламя', element: 'fire', type: 'strike', cost: 2, power: 9, art: 'fire-flame.webp' },
  { name: 'Извержение', element: 'fire', type: 'strike', cost: 3, power: 14, art: 'fire-eruption.webp' },
  { name: 'Тлеющий щит', element: 'fire', type: 'shield', cost: 0, power: 3, art: 'fire-ember-shield.webp' },
  { name: 'Огненная стена', element: 'fire', type: 'shield', cost: 1, power: 6, art: 'fire-fire-wall.webp' },

  { name: 'Капля', element: 'water', type: 'strike', cost: 0, power: 2, art: 'water-drop.webp' },
  { name: 'Водный удар', element: 'water', type: 'strike', cost: 1, power: 5, art: 'water-strike.webp' },
  { name: 'Водный удар', element: 'water', type: 'strike', cost: 1, power: 5, art: 'water-strike.webp' },
  { name: 'Волна', element: 'water', type: 'strike', cost: 2, power: 9, art: 'water-wave.webp' },
  { name: 'Цунами', element: 'water', type: 'strike', cost: 3, power: 14, art: 'water-tsunami.webp' },
  { name: 'Пена', element: 'water', type: 'shield', cost: 0, power: 3, art: 'water-foam.webp' },
  { name: 'Ледяная стена', element: 'water', type: 'shield', cost: 1, power: 6, art: 'water-ice-wall.webp' },

  { name: 'Шип', element: 'nature', type: 'strike', cost: 0, power: 2, art: 'nature-thorn.webp' },
  { name: 'Удар лозой', element: 'nature', type: 'strike', cost: 1, power: 5, art: 'nature-vine-strike.webp' },
  { name: 'Удар лозой', element: 'nature', type: 'strike', cost: 1, power: 5, art: 'nature-vine-strike.webp' },
  { name: 'Терновник', element: 'nature', type: 'strike', cost: 2, power: 9, art: 'nature-brambles.webp' },
  { name: 'Гнев леса', element: 'nature', type: 'strike', cost: 3, power: 14, art: 'nature-forest-wrath.webp' },
  { name: 'Листва', element: 'nature', type: 'shield', cost: 0, power: 3, art: 'nature-leaves.webp' },
  { name: 'Кора', element: 'nature', type: 'shield', cost: 1, power: 6, art: 'nature-bark.webp' },
]
