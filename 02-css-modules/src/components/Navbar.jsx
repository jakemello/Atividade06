import { useTheme } from '../context/ThemeContext'
import { AppBar, Toolbar, Typography, IconButton, Badge, InputBase, Box } from '@mui/material'
import Brightness4Icon from '@mui/icons-material/Brightness4'
import Brightness7Icon from '@mui/icons-material/Brightness7'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import styles from './Navbar.module.css'

export default function Navbar({ cartCount }) {
    const { mode, toggleTheme } = useTheme()

    const navbarClasses = `${styles.navbar} ${mode === 'dark' ? styles.dark : ''}`

    return (
        <AppBar position="sticky" color="transparent" elevation={0} className={navbarClasses}>
            <Toolbar>
                <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
                    Mercado Livre
                </Typography>
                <Box className={styles.searchBox}>
                    <InputBase placeholder="Buscar produtos..." className={styles.searchInput} />
                </Box>
                <Box>
                    <IconButton color="inherit">
                        <Badge badgeContent={cartCount} color="primary">
                            <ShoppingCartIcon />
                        </Badge>
                    </IconButton>
                    <IconButton color="inherit" onClick={toggleTheme}>
                        {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
                    </IconButton>
                </Box>
            </Toolbar>
        </AppBar>
    )
}