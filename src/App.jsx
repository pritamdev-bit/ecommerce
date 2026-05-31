import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    (async () => {
      const response = await fetch('https://api.freeapi.app/api/v1/public/randomproducts')
      const data = await response.json()
      setProducts(data.data.data)
    })()
  }, [])

  return (
    <main className="bg-[#F9FAFB] min-h-screen w-screen sm:p-10 p-5">
      <h1 className="text-2xl font-semibold">New Arrivals</h1>
      <p className="text-gray-700 my-4">Showing 1-10 of 100 products</p>
      <div className="products grid xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 sm:gap-10 gap-2">
        {products.length > 0 && products.map(product => (
          <div className="product bg-white rounded-lg shadow-md p-4 mb-10 space-y-2" key={product.id}>
            <img src={product.thumbnail} alt={product.title} className="w-full" />
            <h2 className="text-xl font-bold">{product.title}</h2>
            <h3 className="text-gray-600 font-semibold">{product.brand}</h3>
            <p className="text-gray-500 mt-2 min-w-0 truncate">{product.description}</p>
            <div className="flex justify-between">
              <p className="text-sm text-gray-700">${product.price}</p>
              <p className="text-sm text-gray-700">{product.rating}/5</p>
            </div>
            <div className="flex justify-between">
              <span className="bg-gray-200 px-4 py-1 text-center rounded-full">{product.category}</span>
              <span>Qty: {product.stock}</span>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}

export default App
