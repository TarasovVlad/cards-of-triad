const storageKey = 'cards-of-triad-stats'

const createEmptyStats = () => ({ games: 0, wins: 0, bestTurns: null })

export const loadStats = () => {
  try {
    const savedStats = localStorage.getItem(storageKey)

    return savedStats ? { ...createEmptyStats(), ...JSON.parse(savedStats) } : createEmptyStats()
  } catch {
    return createEmptyStats()
  }
}

export const saveGameResult = (isWin, turns) => {
  const stats = loadStats()
  stats.games += 1

  if (isWin) {
    stats.wins += 1
    stats.bestTurns = stats.bestTurns === null ? turns : Math.min(stats.bestTurns, turns)
  }

  localStorage.setItem(storageKey, JSON.stringify(stats))

  return stats
}
