export type QuestionType =
  | 'one-digit-addition'
  | 'one-digit-subtraction'
  | 'two-digit-addition'
  | 'two-digit-subtraction'

export interface Question {
  id: number
  type: QuestionType
  operandA: number
  operandB: number
  operator: '+' | '-'
  answer: number
  display: string
}

export type GamePhase = 'welcome' | 'countdown' | 'playing' | 'finished'
