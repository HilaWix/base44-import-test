import { useState } from 'react'
import './App.css'

function App() {
  const [clicks, setClicks] = useState(0)

  return (
    <main className="lab">
      <h1>Base Code Test Lab</h1>
      <p>
        This is a disposable docs test fixture for verifying the Base Code
        connect, change, preview, and pull request flow.
      </p>
      <button type="button" onClick={() => setClicks((count) => count + 1)}>
        Click me
      </button>
      <p>
        Clicked {clicks} {clicks === 1 ? 'time' : 'times'}
      </p>
    </main>
  )
}

export default App
