import { useState } from 'react'

const emptyForm = { name: '', price: '', stockQuantity: '' }

export default function ProductForm({ onAdd }) {
  // Single state object for all form fields
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')

  // One handler for all inputs — uses the input's name attribute
  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })  // computed property key
  }

  const handleSubmit = (e) => {
    e.preventDefault()  // prevent the page from reloading

    // Basic validation
    if (!form.name.trim()) {
      setError('Name is required')
      return
    }
    if (!form.price || parseFloat(form.price) <= 0) {
      setError('Price must be greater than 0')
      return
    }

    setError('')

    // Call the parent's callback with the new product
    onAdd({
      name: form.name.trim(),
      price: parseFloat(form.price),
      stockQuantity: parseInt(form.stockQuantity) || 0,
    })

    // Reset the form
    setForm(emptyForm)
  }

  const inputStyle = {
    padding: '8px',
    border: '1px solid #d1d5db',
    borderRadius: '4px',
    width: '100%',
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '16px', border: '1px solid #e5e7eb', borderRadius: '8px', marginBottom: '24px' }}>
      <h3 style={{ margin: 0 }}>Add Product</h3>

      {error && <p style={{ color: '#dc2626', margin: 0 }}>{error}</p>}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Product name"
          style={inputStyle}
        />
        <input
          name="price"
          value={form.price}
          onChange={handleChange}
          placeholder="Price"
          type="number"
          min="0"
          step="0.01"
          style={inputStyle}
        />
        <input
          name="stockQuantity"
          value={form.stockQuantity}
          onChange={handleChange}
          placeholder="Stock qty"
          type="number"
          min="0"
          style={inputStyle}
        />
      </div>

      <button
        type="submit"
        style={{ padding: '8px 16px', background: '#1e40af', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', alignSelf: 'flex-start' }}
      >
        Add Product
      </button>
    </form>
  )
}
