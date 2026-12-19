import { useRef } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Plus } from 'lucide-react'
import KartaListy from './KartaListy'
import FormularzListy from './FormularzListy'
import { dodajListe } from './ListaZakupowService'
import { dodajDoList } from './store'

export default function WidokList() {
  const listy = useSelector(state => state.listy)
  const dispatch = useDispatch()
  const okno = useRef(null)

  async function zapisz(dane) {
    const lista = await dodajListe(dane)
    dispatch(dodajDoList(lista))
    okno.current.close()
  }

  return (
    <>
      <div className="pasek">
        <h1>Moje listy</h1>
        <button onClick={() => okno.current.showModal()}>
          <Plus size={19} /> Nowa lista
        </button>
      </div>
      {listy.length === 0 && <p>Dodaj pierwszą listę zakupów.</p>}
      <div className="siatka">
        {listy.map(lista => <KartaListy key={lista.id} lista={lista} />)}
      </div>
      <dialog ref={okno} aria-labelledby="tytul" onClose={() => okno.current.querySelector('form').reset()}>
        <FormularzListy onZapisz={zapisz} onAnuluj={() => okno.current.close()} />
      </dialog>
    </>
  )
}
