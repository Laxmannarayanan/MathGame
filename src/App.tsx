import { useCallback, useEffect, useRef, useState } from 'react'
import {
  Box,
  Button,
  Container,
  CssBaseline,
  LinearProgress,
  Paper,
  ThemeProvider,
  Typography,
  createTheme,
} from '@mui/material'
import NumberPad from './components/NumberPad'
import type { GamePhase, Question } from './types'
import {
  PENALTY_SECONDS,
  TOTAL_QUESTIONS,
  generateQuestions,
} from './utils/questions'
import {
  playCorrectSound,
  playIncorrectSound,
  resumeAudio,
} from './utils/sounds'
import { formatTime } from './utils/time'

const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
    success: { main: '#2e7d32' },
    error: { main: '#d32f2f' },
    background: { default: '#f5f5f5' },
  },
  typography: {
    fontFamily: '"Nunito", "Roboto", "Helvetica", "Arial", sans-serif',
  },
})

const COUNTDOWN_START = 5

export default function App() {
  const [phase, setPhase] = useState<GamePhase>('welcome')
  const [countdown, setCountdown] = useState(COUNTDOWN_START)
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [input, setInput] = useState('')
  const [inputError, setInputError] = useState(false)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [penaltySeconds, setPenaltySeconds] = useState(0)
  const [isChecking, setIsChecking] = useState(false)

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const totalTime = elapsedSeconds + penaltySeconds
  const currentQuestion = questions[currentIndex]

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const clearCountdown = useCallback(() => {
    if (countdownRef.current) {
      clearInterval(countdownRef.current)
      countdownRef.current = null
    }
  }, [])

  const startGame = useCallback(async () => {
    await resumeAudio()
    setQuestions(generateQuestions())
    setCurrentIndex(0)
    setInput('')
    setInputError(false)
    setElapsedSeconds(0)
    setPenaltySeconds(0)
    setCountdown(COUNTDOWN_START)
    setPhase('countdown')
  }, [])

  useEffect(() => {
    if (phase !== 'countdown') return

    countdownRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearCountdown()
          setPhase('playing')
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return clearCountdown
  }, [phase, clearCountdown])

  useEffect(() => {
    if (phase !== 'playing') {
      clearTimer()
      return
    }

    timerRef.current = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1)
    }, 1000)

    return clearTimer
  }, [phase, clearTimer])

  const handleDigit = (digit: string) => {
    if (isChecking || phase !== 'playing') return
    setInput((prev) => (prev.length < 6 ? prev + digit : prev))
  }

  const handleDecimal = () => {
    if (isChecking || phase !== 'playing') return
    setInput((prev) => (prev.includes('.') ? prev : prev ? `${prev}.` : '0.'))
  }

  const handleDelete = () => {
    if (isChecking || phase !== 'playing') return
    setInput((prev) => prev.slice(0, -1))
  }

  const handleCorrect = useCallback(() => {
    playCorrectSound()
    setInput('')
    setInputError(false)

    if (currentIndex + 1 >= TOTAL_QUESTIONS) {
      clearTimer()
      setPhase('finished')
    } else {
      setCurrentIndex((prev) => prev + 1)
    }
    setIsChecking(false)
  }, [currentIndex, clearTimer])

  const handleIncorrect = useCallback(() => {
    playIncorrectSound()
    setPenaltySeconds((prev) => prev + PENALTY_SECONDS)
    setInputError(true)

    setTimeout(() => {
      setInput('')
      setInputError(false)
      setIsChecking(false)
    }, 100)
  }, [])

  useEffect(() => {
    if (phase !== 'playing' || !input || isChecking || !currentQuestion) return

    const userAnswer = Number(input)
    if (Number.isNaN(userAnswer)) return

    const answerLength = String(currentQuestion.answer).length

    if (userAnswer === currentQuestion.answer) {
      setIsChecking(true)
      handleCorrect()
      return
    }

    if (input.length >= answerLength) {
      setIsChecking(true)
      handleIncorrect()
    }
  }, [input, phase, isChecking, currentQuestion, handleCorrect, handleIncorrect])

  const handlePlayAgain = () => {
    clearTimer()
    clearCountdown()
    setPhase('welcome')
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100dvh',
          display: 'flex',
          flexDirection: 'column',
          bgcolor: 'background.default',
          py: 2,
          px: 1,
        }}
      >
        <Container maxWidth="sm" sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <Typography
            variant="h4"
            component="h1"
            align="center"
            color="primary"
            sx={{ mb: 2, fontWeight: 800 }}
          >
            Math Challenge
          </Typography>

          {phase === 'welcome' && (
            <Box
              sx={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 3,
              }}
            >
              <Typography variant="h6" align="center" color="text.secondary">
                Solve 20 math questions as fast as you can!
              </Typography>
              <Button
                variant="contained"
                size="large"
                onClick={startGame}
                sx={{ px: 6, py: 1.5, fontSize: '1.25rem', borderRadius: 3 }}
              >
                Start
              </Button>
            </Box>
          )}

          {phase === 'countdown' && (
            <Box
              sx={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 3,
                textAlign: 'center',
              }}
            >
              <Typography variant="h1" color="primary" sx={{ fontWeight: 800 }}>
                {countdown}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 320 }}>
                You will be given 20 questions to solve. Each wrong answer will get a
                penalty of 5 seconds.
              </Typography>
            </Box>
          )}

          {phase === 'playing' && currentQuestion && (
            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                  Question {currentIndex + 1} / {TOTAL_QUESTIONS}
                </Typography>
                <Typography variant="h5" color="primary" sx={{ fontWeight: 700 }}>
                  {formatTime(totalTime)}
                </Typography>
              </Box>

              <LinearProgress
                variant="determinate"
                value={((currentIndex + 1) / TOTAL_QUESTIONS) * 100}
                sx={{ height: 8, borderRadius: 4 }}
              />

              <Paper
                elevation={2}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  textAlign: 'center',
                  flex: '0 0 auto',
                }}
              >
                <Typography variant="h3" sx={{ mb: 2, fontWeight: 800 }}>
                  {currentQuestion.display} =
                </Typography>

                <Box
                  sx={{
                    minHeight: 64,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 2,
                    bgcolor: 'grey.100',
                    px: 2,
                  }}
                >
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 700,
                      color: inputError ? 'error.main' : 'text.primary',
                      transition: 'color 0.05s',
                      minWidth: 40,
                    }}
                  >
                    {input || '\u00A0'}
                  </Typography>
                </Box>
              </Paper>

              <Box sx={{ mt: 'auto' }}>
                <NumberPad
                  onDigit={handleDigit}
                  onDecimal={handleDecimal}
                  onDelete={handleDelete}
                  disabled={isChecking}
                />
              </Box>
            </Box>
          )}

          {phase === 'finished' && (
            <Box
              sx={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 3,
                textAlign: 'center',
              }}
            >
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                Great job!
              </Typography>
              <Paper elevation={2} sx={{ p: 4, borderRadius: 3, width: '100%', maxWidth: 320 }}>
                <Typography variant="body1" color="text.secondary" gutterBottom>
                  You solved all 20 questions in
                </Typography>
                <Typography variant="h2" color="primary" sx={{ fontWeight: 800 }}>
                  {formatTime(totalTime)}
                </Typography>
                {penaltySeconds > 0 && (
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    (includes {penaltySeconds}s penalty)
                  </Typography>
                )}
              </Paper>
              <Button
                variant="contained"
                size="large"
                onClick={handlePlayAgain}
                sx={{ px: 4, py: 1.5, fontSize: '1.1rem', borderRadius: 3 }}
              >
                Play Again
              </Button>
            </Box>
          )}
        </Container>
      </Box>
    </ThemeProvider>
  )
}
