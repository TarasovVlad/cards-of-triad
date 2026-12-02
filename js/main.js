import { showScreen, showResult, renderStats } from './ui/screens.js'
import { loadStats, saveGameResult } from './save/storage.js'
import { startGame, getState, useCard, attackMob, getDamagePreview, endTurn } from './logic/game.js'
import { renderHud, renderMobs, renderQueue, renderTriad, onMobClick, animateMobHit, animatePlayerHit } from './ui/ui-board.js'
import { renderHand, onCardClick } from './ui/ui-cards.js'

const playButton = document.querySelector('#play-button')
const restartButton = document.querySelector('#restart-button')
const menuButton = document.querySelector('#menu-button')
const endTurnButton = document.querySelector('#end-turn-button')
const rulesButton = document.querySelector('#rules-button')
const rulesDialog = document.querySelector('#rules-dialog')

const render = () => {
  const state = getState()

  renderHud(state)
  renderMobs(state, getDamagePreview)
  renderQueue(state)
  renderTriad(state)
  renderHand(state)
}

const finishGameIfOver = () => {
  const state = getState()

  if (state.status === 'playing') {
    return
  }

  const stats = saveGameResult(state.status === 'won', state.turn)
  renderStats(stats)
  showResult(state)
}

const startNewGame = () => {
  startGame()
  render()
  showScreen('game')
}

playButton.addEventListener('click', startNewGame)
restartButton.addEventListener('click', startNewGame)
menuButton.addEventListener('click', () => {
  renderStats(loadStats())
  showScreen('menu')
})
rulesButton.addEventListener('click', () => rulesDialog.showModal())
endTurnButton.addEventListener('click', () => {
  const turnResult = endTurn()
  render()
  finishGameIfOver()
  if (turnResult.takenDamage > 0) {
    animatePlayerHit()
  }
})


onCardClick((cardId) => {
  useCard(cardId)
  render()
})

onMobClick(async (mobId) => {
  const attackResult = attackMob(mobId)
  if (attackResult) {
    await animateMobHit(mobId, attackResult)
  }
  render()
  finishGameIfOver()
})

renderStats(loadStats())
