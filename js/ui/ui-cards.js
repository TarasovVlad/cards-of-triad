import { elements } from '../data/config.js'
import { cardTypes } from '../data/cards.js'
import { createElement } from '../utils/dom.js'
import { isTriadMove } from '../logic/rules.js'

const handElement = document.querySelector('#hand')

const appearDelay = 0.07
let lastRenderedTurn = 0

const createCardElement = (card, state) => {
  const cardElement = createElement('button', 'card')
  cardElement.type = 'button'
  cardElement.dataset.id = card.id
  cardElement.dataset.element = card.element
  cardElement.dataset.type = card.type
  const artUrl = new URL(`../../assets/cards/${card.art}`, import.meta.url)
  cardElement.style.setProperty('--card-art', `url("${artUrl.href}")`)
  cardElement.disabled = card.cost > state.energy
  cardElement.classList.toggle('card--selected', card.id === state.selectedCardId)
  cardElement.classList.toggle('card--triad', isTriadMove(state.triadChain, card.element))

  cardElement.append(
    createElement('span', 'card__cost', card.cost),
    createElement('span', 'card__element', elements[card.element].icon),
    createElement('span', 'card__name', card.name),
    createElement('span', 'card__type', cardTypes[card.type].name),
    createElement('span', 'card__power', `${cardTypes[card.type].icon} ${card.power}`),
  )

  return cardElement
}

export const renderHand = (state) => {
  const isNewTurn = state.turn !== lastRenderedTurn
  lastRenderedTurn = state.turn

  const cardElements = state.deck.hand.map((card, index) => {
    const cardElement = createCardElement(card, state)

    if (isNewTurn) {
      cardElement.classList.add('card--appear')
      cardElement.style.animationDelay = `${index * appearDelay}s`
    }

    return cardElement
  })

  handElement.replaceChildren(...cardElements)
}


export const onCardClick = (handler) => {
  handElement.addEventListener('click', (event) => {
    const cardElement = event.target.closest('.card')

    if (cardElement) {
      handler(Number(cardElement.dataset.id))
    }
  })
}
