import type { Question, QuestionType } from '../types'

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function createQuestion(id: number, type: QuestionType): Question {
  switch (type) {
    case 'one-digit-addition': {
      const a = randomInt(1, 9)
      const b = randomInt(1, 9)
      return {
        id,
        type,
        operandA: a,
        operandB: b,
        operator: '+',
        answer: a + b,
        display: `${a} + ${b}`,
      }
    }
    case 'one-digit-subtraction': {
      const a = randomInt(2, 9)
      const b = randomInt(1, a - 1)
      return {
        id,
        type,
        operandA: a,
        operandB: b,
        operator: '-',
        answer: a - b,
        display: `${a} - ${b}`,
      }
    }
    case 'two-digit-addition': {
      const a = randomInt(10, 99)
      const b = randomInt(10, 99)
      return {
        id,
        type,
        operandA: a,
        operandB: b,
        operator: '+',
        answer: a + b,
        display: `${a} + ${b}`,
      }
    }
    case 'two-digit-subtraction': {
      const a = randomInt(20, 99)
      const b = randomInt(10, a - 1)
      return {
        id,
        type,
        operandA: a,
        operandB: b,
        operator: '-',
        answer: a - b,
        display: `${a} - ${b}`,
      }
    }
  }
}

const QUESTION_SEQUENCE: QuestionType[] = [
  'one-digit-addition',
  'one-digit-subtraction',
  'two-digit-addition',
  'two-digit-subtraction',
]

export function generateQuestions(countPerType = 5): Question[] {
  const questions: Question[] = []
  let id = 1

  for (const type of QUESTION_SEQUENCE) {
    for (let i = 0; i < countPerType; i++) {
      questions.push(createQuestion(id, type))
      id += 1
    }
  }

  return questions
}

export const TOTAL_QUESTIONS = QUESTION_SEQUENCE.length * 5
export const PENALTY_SECONDS = 5
