import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', background: '#f0f4ff', borderRadius: '8px' }}>
      <button
        onClick={() => setCount(count - 1)}
        style={{ padding: '8px 16px', fontSize: '18px', cursor: 'pointer' }}
      >
        −
      </button>

      <span style={{ fontSize: '24px', fontWeight: 'bold', minWidth: '40px', textAlign: 'center' }}>
        {count}
      </span>

      <button
        onClick={() => setCount(count + 1)}
        style={{ padding: '8px 16px', fontSize: '18px', cursor: 'pointer' }}
      >
        +
      </button>

      <button
        onClick={() => setCount(0)}
        style={{ padding: '8px 16px', marginLeft: '8px', cursor: 'pointer', color: '#dc2626' }}
      >
        Reset
      </button>
    </div>
  )
}
