const adres = 'http://localhost:3001/listy'

export async function pobierzListy() {
  const odpowiedz = await fetch(adres)
  if (!odpowiedz.ok) throw new Error('Błąd odczytu list')
  return odpowiedz.json()
}

export async function dodajListe(lista) {
  const odpowiedz = await fetch(adres, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(lista)
  })
  const dane = await odpowiedz.json()
  if (!odpowiedz.ok) throw new Error(dane.blad)
  return dane
}
