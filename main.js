const sampleLine1 = 'Slow and steady wins the race'
const sampleLine2 = 'You can say that again'

function symbolCounter (text, char) {
  let total = 0
  for (let idx = 0; idx < text.length; idx++) {
    if (text[idx].toLowerCase() === char.toLowerCase()) {
      total++
    }
  }
  return total
}

function chooseLine (lineA, lineB, char = 'a') {
  const amount1 = symbolCounter(lineA, char)
  const amount2 = symbolCounter(lineB, char)

  return amount1 >= amount2 ? lineA : lineB
}

function runLettersCheck () {
  const line1 = prompt('Введіть перший рядок:', sampleLine1)
  const line2 = prompt('Введіть другий рядок:', sampleLine2)
  const target = prompt('Яку букву перевірити?', 'a')

  const output = chooseLine(line1, line2, target)
  alert(`Рядок з більшою кількістю "${target}":\n${output}`)
}

// --- Завдання 2 ---

function normalizePhone (input) {
  let nums = input.replace(/\D/g, '')

  if (nums.length === 12 && nums.startsWith('380')) {
    nums = '+' + nums
  } else if (nums.length === 11 && nums.startsWith('80')) {
    nums = '+3' + nums
  } else if (nums.length === 10 && nums.startsWith('0')) {
    nums = '+38' + nums
  } else if (nums.length === 13 && nums.startsWith('380')) {
    nums = '+' + nums
  } else {
    return 'Формат номера невірний'
  }

  let operator = nums.slice(3, 6)
  let block1 = nums.slice(6, 9)
  let block2 = nums.slice(9, 11)
  let block3 = nums.slice(11, 13)

  return `+38 (${operator}) ${block1}-${block2}-${block3}`
}

function runPhoneTask () {
  const userInput = prompt(
    'Введіть номер телефону у форматі +380..., 380..., 0...'
  )
  const result = normalizePhone(userInput)
  alert(`Відформатований номер:\n${result}`)
}
