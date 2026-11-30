export const createElement = (tag, className, text = '') => {
  const element = document.createElement(tag)
  element.className = className
  element.textContent = text

  return element
}

export const playAnimation = (element, className) => new
  Promise((resolve) => {
    const handleAnimationEnd = (event) => {
      if (event.target !== element) {
        return
      }
      element.removeEventListener('animationend', handleAnimationEnd)
      element.classList.remove(className)
      resolve()
    }
    element.addEventListener('animationend', handleAnimationEnd)
    element.classList.add(className)
})


