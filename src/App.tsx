import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ textAlign: 'center', padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1>✨ Starz Naked Tarot ✨</h1>
      <p>Modern tarot reading experience coming soon.</p>
      <div style={{ marginTop: '2rem' }}>
        <button onClick={() => setCount(c => c + 1)}>
          Count is {count}
        </button>
      </div>
    </div>
  )
}

export default App
