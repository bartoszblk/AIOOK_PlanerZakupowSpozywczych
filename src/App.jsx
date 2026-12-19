import { useEffect, useState } from 'react'
import { Link, Routes, Route } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { CalendarDays, ShoppingBasket } from 'lucide-react'
import { pobierzListy } from './ListaZakupowService'
import { ustawListy } from './store'
import WidokList from './WidokList'
import WidokListy from './WidokListy'

export default function App() {
  const dispatch = useDispatch()
  const [status, setStatus] = useState('wczytywanie')
  const dzis = new Date().toLocaleDateString('pl-PL', {
    weekday: 'long', day: 'numeric', month: 'long'
  })

  useEffect(() => {
    pobierzListy()
      .then(listy => {
        dispatch(ustawListy(listy))
        setStatus('gotowe')
      })
      .catch(() => setStatus('blad'))
  }, [dispatch])

  return (
    <>
      <header>
        <div className="kontener pasek">
          <Link className="logo" to="/"><ShoppingBasket size={32} /> Koszyk</Link>
          <span><CalendarDays size={17} /> {dzis}</span>
        </div>
      </header>
      <main className="kontener">
        {status === 'wczytywanie' && <p>Wczytywanie list…</p>}
        {status === 'blad' && (
          <p role="alert">Nie udało się pobrać list. Sprawdź, czy serwer działa i odśwież stronę.</p>
        )}
        {status === 'gotowe' && (
          <Routes>
            <Route path="/" element={<WidokList />} />
            <Route path="/listy/:id" element={<WidokListy />} />
            <Route path="*" element={<Link to="/">Wróć do moich list</Link>} />
          </Routes>
        )}
      </main>
    </>
  )
}
