import { useState } from 'react'

export default function FormularzListy({ onZapisz, onAnuluj }) {
  const [blad, setBlad] = useState('')
  const [zapisuje, setZapisuje] = useState(false)

  async function wyslij(event) {
    event.preventDefault()
    const formularz = event.currentTarget
    const pola = new FormData(formularz)
    const nazwa = pola.get('nazwa').trim()
    const budzet = pola.get('budzet')

    if (!nazwa) {
      setBlad('Podaj nazwę listy.')
      return
    }

    setZapisuje(true)
    setBlad('')
    try {
      await onZapisz({
        nazwa,
        dataZakupow: pola.get('data') || null,
        budzet: budzet === '' ? null : Number(budzet),
        sklep: pola.get('sklep').trim()
      })
    } catch (error) {
      setBlad(error instanceof TypeError ? 'Brak połączenia z serwerem.' : error.message)
    } finally {
      setZapisuje(false)
    }
  }

  return (
    <form onSubmit={wyslij} onReset={() => setBlad('')}>
      <h2 id="tytul">Nowa lista</h2>
      <label>Nazwa listy *
        <input name="nazwa" placeholder="np. Niedzielne śniadanie" required />
      </label>
      <label>Data zakupów
        <input type="date" name="data" />
      </label>
      <label>Sklep
        <input name="sklep" placeholder="np. Lidl" />
      </label>
      <label>Budżet (zł)
        <input type="number" name="budzet" min="0" step="0.01" placeholder="Bez limitu" />
      </label>
      {blad && <p role="alert">{blad}</p>}
      <div className="pasek">
        <button className="anuluj" type="button" onClick={onAnuluj} disabled={zapisuje}>Anuluj</button>
        <button disabled={zapisuje}>{zapisuje ? 'Zapisywanie…' : 'Dodaj listę'}</button>
      </div>
    </form>
  )
}
