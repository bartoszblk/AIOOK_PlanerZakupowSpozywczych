import { Link, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { ArrowLeft } from 'lucide-react'
import KartaListy from './KartaListy'

export default function WidokListy() {
  const { id } = useParams()
  const lista = useSelector(state => state.listy.find(lista => lista.id === Number(id)))

  return (
    <section>
      <Link to="/"><ArrowLeft size={17} /> Moje listy</Link>
      {lista ? (
        <>
          <h1>{lista.nazwa}</h1>
          <KartaListy lista={lista} szczegoly />
        </>
      ) : <p>Nie znaleziono listy.</p>}
    </section>
  )
}
