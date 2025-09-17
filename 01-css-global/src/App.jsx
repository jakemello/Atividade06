import { useState, useEffect, useContext, useMemo } from 'react'
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import { Card, CardActions, CardContent } from '@mui/material'
import Skeleton from '@mui/material/Skeleton'
import { ThemeContext } from './context/ThemeContext'
import Navbar from "./components/Navbar"
import ProductCard from "./components/ProductCard"
import { products as initialProducts } from "./data/products"
import './index.css'

export default function App() {
    const { mode } = useContext(ThemeContext)
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        setTimeout(() => {
            setProducts(initialProducts)
            setLoading(false)
        }, 2000)
    }, [])

    const theme = useMemo(() => createTheme({
        palette: {
            mode: mode,
            primary: { main: '#7b2ff7' },
            secondary: { main: '#2af598' },
            background: {
                default: mode === 'light' ? '#f4f6f8' : '#05060a',
                paper: mode === 'light' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(255, 255, 255, 0.04)',
            },
            text: {
                primary: mode === 'light' ? '#0f1724' : '#e6eef6',
                secondary: mode === 'light' ? '#5b6b78' : '#9aa6b2',
            }
        },
        typography: { fontFamily: "'Poppins', sans-serif" },
        shape: { borderRadius: 14 },
    }), [mode])

    return (
        <MuiThemeProvider theme={theme}>
            <CssBaseline />
            <Navbar cartCount={2} />
            <Container component="main" sx={{ py: 3 }}>
                <Box className="products-grid">
                    {loading ? (
                        Array.from(new Array(8)).map((item, index) => (
                            <Card key={index}>
                                <Skeleton variant="rectangular" animation="wave" width="100%" height={160} />
                                
                                <CardContent>
                                    <Skeleton animation="wave" height={24} style={{ marginBottom: 6 }} />
                                    <Skeleton animation="wave" height={28} width="40%" />
                                </CardContent>

                                <CardActions sx={{ px: 2, pb: 2 }}>
                                    <Skeleton variant="rectangular" animation="wave" width="100%" height={36} />
                                </CardActions>
                            </Card>
                        ))
                    ) : (
                        products.map(p => (
                            <ProductCard key={p.id} product={p} />
                        ))
                    )}
                </Box>
            </Container>
        </MuiThemeProvider>
    )
}