import { Box, Button, Paper } from '@mui/material'
import BackspaceIcon from '@mui/icons-material/Backspace'

interface NumberPadProps {
  onDigit: (digit: string) => void
  onDecimal: () => void
  onDelete: () => void
  disabled?: boolean
}

const ROWS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
]

export default function NumberPad({
  onDigit,
  onDecimal,
  onDelete,
  disabled = false,
}: NumberPadProps) {
  return (
    <Paper
      elevation={3}
      sx={{
        p: 1.5,
        borderRadius: 3,
        maxWidth: 360,
        width: '100%',
        mx: 'auto',
      }}
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 1,
        }}
      >
        {ROWS.flat().map((digit) => (
          <Button
            key={digit}
            variant="contained"
            onClick={() => onDigit(digit)}
            disabled={disabled}
            sx={{ minHeight: 56, fontSize: '1.5rem', fontWeight: 700 }}
          >
            {digit}
          </Button>
        ))}

        <Button
          variant="outlined"
          color="error"
          onClick={onDelete}
          disabled={disabled}
          sx={{ minHeight: 56 }}
          aria-label="Delete"
        >
          <BackspaceIcon />
        </Button>

        <Button
          variant="contained"
          onClick={() => onDigit('0')}
          disabled={disabled}
          sx={{ minHeight: 56, fontSize: '1.5rem', fontWeight: 700 }}
        >
          0
        </Button>

        <Button
          variant="outlined"
          onClick={onDecimal}
          disabled={disabled}
          sx={{ minHeight: 56, fontSize: '1.5rem', fontWeight: 700 }}
          aria-label="Decimal point"
        >
          .
        </Button>
      </Box>
    </Paper>
  )
}
