import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'

function App() {
  const [listy, setListy] = useState([])
  const [blad, setBlad] = useState(false)

  useEffect(() => {
    fetch('http://localhost:3001/listy')
      .then(odpowiedz => {
        if (!odpowiedz.ok) throw new Error()
        return odpowiedz.json()
      })
      .then(setListy)
      .catch(() => setBlad(true))
  }, [])

  return (
    <main>
      <h1>Koszyk</h1>
      {blad && <p>Nie udało się pobrać list.</p>}
      <ul>
        {listy.map(lista => <li key={lista.id}>{lista.nazwa}</li>)}
      </ul>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
