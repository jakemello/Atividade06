import { useState, useEffect } from 'react'
import Navbar from "./components/Navbar"
import ProductCard from "./components/ProductCard"
import { products as initialProducts } from "./data/products"

export default function App() {

    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        setTimeout(() => {
            setProducts(initialProducts);
            setLoading(false)
        }, 1500)
    }, [])

    return (

      <div className="bg-gray-100 dark:bg-slate-900 min-h-screen font-sans">
          <Navbar cartCount={2} />
          <main className="p-4 sm:p-6 lg:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {loading ? (
                      Array.from(new Array(8)).map((_, index) => (
                        <div key={index} className="bg-white dark:bg-slate-800 rounded-xl shadow-md animate-pulse">
                          <div className="h-48 bg-slate-200 dark:bg-slate-700 rounded-t-xl"></div>
                          <div className="p-6">
                            <div className="h-6 w-3/4 bg-slate-200 dark:bg-slate-700 rounded"></div>
                            <div className="mt-4 h-8 w-1/2 bg-slate-200 dark:bg-slate-700 rounded"></div>
                          </div>
                        </div>
                      ))
                  ) : (
                      products.map(p => (
                          <ProductCard key={p.id} product={p} />
                      ))
                  )}
              </div>
          </main>
      </div>
    )
}