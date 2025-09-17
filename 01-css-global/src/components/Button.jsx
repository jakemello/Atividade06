import MuiButton from '@mui/material/Button'

export default function Button({ children, variant = "solid", icon, ...props }) {
  
  const muiVariant = variant === 'solid' ? 'contained' : variant;

  return (
    <MuiButton
      variant={muiVariant}
      startIcon={icon}

      {...props} 
    >
      {children}
    </MuiButton>
  )
}