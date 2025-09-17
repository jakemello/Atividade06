import  { useContext, useState, useEffect } from 'react'
import  { createGlobalStyle } from 'styled-components'
import { ThemeContext } from './context/ThemeContext'
import Navbar from "./components/Navbar"
import ProductCard from "./components/ProductCard"
import Skeleton from './components/Skeleton'
import { products as initialProducts } from "./data/products"

const GlobalStyle = createGlobalStyle`
body {
background-color: ${props => props.theme.body};
 color: ${props => props.theme.text};
 font-family: ${props => props.theme.fontFamily};
 margin: 0;
 transition: all 0.25s linear;
}
`

export default function App() {
  const { toggleTheme, themeName } = useContext(ThemeContext)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => {
      setProducts(initialProducts);
      setLoading(false)
    }, 1500)
  }, [])

  return (
    <>
      <GlobalStyle />
      <Navbar
        cartCount={2}
        toggleTheme={toggleTheme}
        isDarkMode={themeName === 'dark'}
      />
      <main style={{ padding: '1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' }}>
          {loading ? (
            Array.from(new Array(8)).map((_, index) => (
              <Skeleton key={index} />
            ))
          ) : (
            products.map(p => (
              <ProductCard key={p.id} product={p} />
            ))
          )}
        </div>
      </main>
    </>
  )
}