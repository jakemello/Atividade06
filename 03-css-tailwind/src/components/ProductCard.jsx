export default function ProductCard({ product }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
      <div>
        <img className="h-48 w-full object-cover" src={product.image} alt={product.name} />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">{product.name}</h3>
        <p className="mt-2 text-slate-500 dark:text-slate-400">{product.description}</p>
        <p className="mt-4 text-2xl font-bold text-primary">
          R$ {product.price.toFixed(2)}
        </p>
        <button className="mt-6 w-full bg-primary text-white font-semibold py-2 px-4 rounded-lg hover:opacity-90 transition-opacity">
          Adicionar ao Carrinho
        </button>
      </div>
    </div>
  )
}