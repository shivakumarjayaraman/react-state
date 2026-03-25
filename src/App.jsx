// npm install && npm run dev

import { useState } from 'react'
import Counter from './components/Counter'
import ProductForm from './components/ProductForm'
import ProductList from './components/ProductList'

export default function App() {
  // Lifting state up — products state lives here so both
  // ProductForm (writes) and ProductList (reads) can access it
  const [products, setProducts] = useState([
    { id: 1, name: 'Laptop',  price: 999.99, stockQuantity: 5  },
    { id: 2, name: 'Mouse',   price: 29.99,  stockQuantity: 0  },
  ])

  const handleAddProduct = (newProduct) => {
    // Add immutably — create a new array
    setProducts([
      ...products,
      { ...newProduct, id: Date.now() },
    ])
  }

  const handleDelete = (id) => {
    // Remove immutably — filter out the deleted item
    setProducts(products.filter(p => p.id !== id))
  }

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '24px', fontFamily: 'sans-serif' }}>
      <h1>React State </h1>

      {/* Example 1: Simple counter */}
      <section style={{ marginBottom: '32px' }}>
        <h2>Counter (simple state)</h2>
        <Counter />
      </section>

      {/* Example 2: Lifted state — form adds to list */}
      <section>
        <h2>Products (lifted state)</h2>
        <ProductForm onAdd={handleAddProduct} />
        <ProductList
          products={products}
          onDelete={handleDelete}
        />
      </section>
    </div>
  )
}
