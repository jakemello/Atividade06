import { useContext } from 'react'
import { useTheme } from '@mui/material/styles'
import { AppBar, Toolbar, Typography, IconButton, Badge, InputBase, Box } from '@mui/material'
import Brightness4Icon from '@mui/icons-material/Brightness4'
import Brightness7Icon from '@mui/icons-material/Brightness7'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import { ThemeContext } from '../context/ThemeContext'

export default function Navbar({ cartCount }) {
    const theme = useTheme()
    const { toggleTheme } = useContext(ThemeContext)

    return (
        <AppBar
            position="sticky"
            color="default" 
            elevation={0}
            sx={{
                backdropFilter: 'blur(8px)',
                border: `1px solid ${theme.palette.divider}`,
                boxShadow: `0 6px 18px rgba(27, 93, 199, 0.06)`,
                borderRadius: theme.shape.borderRadius,
                m: { xs: 1, sm: 2 },
                width: 'auto',
            }}
        >
            <Toolbar>
                <Typography variant="h6" component="div" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
                    Mercado Livre
                </Typography>

                <Box sx={{ flexGrow: 1, mx: 2, display: { xs: 'none', md: 'block' } }}>
                    <InputBase
                        placeholder="Buscar produtos..."
                        sx={{
                            width: '100%',
                            p: '2px 10px',
                            borderRadius: theme.shape.borderRadius,
                            backgroundColor: 'action.hover',
                        }}
                    />
                </Box>

                <Box>
                    <IconButton sx={{ color: 'text.primary' }}>
                        <Badge badgeContent={cartCount} color="primary">
                            <ShoppingCartIcon />
                        </Badge>
                    </IconButton>
                    <IconButton onClick={toggleTheme} sx={{ color: 'text.primary' }}>
                        {theme.palette.mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
                    </IconButton>
                </Box>
            </Toolbar>
        </AppBar>
    )
}