import { useState, useEffect, useMemo } from 'react'
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { Card, CardContent } from '@mui/material'
import Skeleton from '@mui/material/Skeleton'
import { useTheme } from './context/ThemeContext'
import Navbar from "./components/Navbar"
import ProductCard from "./components/ProductCard"
import { products as initialProducts } from "./data/products"

import styles from './App.module.css'

export default function App() {

    const { mode } = useTheme(); 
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
        },
        typography: { fontFamily: "'Poppins', sans-serif" },
        shape: { borderRadius: 14 },
    }), [mode])

    return (
        <MuiThemeProvider theme={theme}>
            <CssBaseline />
            <Navbar cartCount={2} />
            <main className={styles.container}>
                <div className={styles.productsGrid}>
                    {loading ? (
                        Array.from(new Array(8)).map((_, index) => (
                            <Card key={index}>
                                <Skeleton variant="rectangular" animation="wave" width="100%" height={160} />
                                <CardContent>
                                    <Skeleton animation="wave" height={24} style={{ marginBottom: 6 }} />
                                    <Skeleton animation="wave" height={28} width="40%" />
                                </CardContent>
                            </Card>
                        ))
                    ) : (
                        products.map(p => (
                            <ProductCard key={p.id} product={p} />
                        ))
                    )}
                </div>
            </main>
        </MuiThemeProvider>
    )
}