import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, Store, Wallet } from 'lucide-react'

export default function KartaListy({ lista, szczegoly = false }) {
  const produkty = szczegoly ? lista.produkty : lista.produkty.slice(0, 3)
  const data = lista.dataZakupow
    ? new Date(lista.dataZakupow + 'T00:00:00').toLocaleDateString('pl-PL')
    : 'Bez terminu'

  return (
    <article>
      {!szczegoly && (
        <h2><Link to={`/listy/${lista.id}`}>{lista.nazwa}<ArrowRight size={20} /></Link></h2>
      )}
      <div className="info">
        <span><CalendarDays size={16} /> {data}</span>
        {lista.sklepInfo && <span><Store size={16} /> {lista.sklepInfo.nazwa}</span>}
      </div>
      <ul>
        {produkty.length === 0 && <li>Brak produktów</li>}
        {produkty.map(produkt => (
          <li key={produkt.id}>
            <div>
              {produkt.nazwa}
              {szczegoly && (
                <span>{produkt.kategoria.join(', ')} · {produkt.cena.toLocaleString('pl-PL')} zł / {produkt.jednostka}</span>
              )}
            </div>
            <span>{produkt.ilosc.toLocaleString('pl-PL')} {produkt.jednostka}</span>
          </li>
        ))}
      </ul>
      <div className="pasek budzet">
        <span><Wallet size={17} /> Budżet</span>
        <strong>{lista.budzet === null ? 'Bez limitu' : lista.budzet.toLocaleString('pl-PL') + ' zł'}</strong>
      </div>
    </article>
  )
}
