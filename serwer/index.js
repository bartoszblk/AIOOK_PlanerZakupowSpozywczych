import express from 'express'
import cors from 'cors'
import { existsSync, readFileSync, writeFileSync, renameSync } from 'node:fs'

const app = express()
app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

const plik = 'serwer/listy.json'

function odczytajListy() {
  const sciezka = existsSync(plik) ? plik : 'serwer/przyklady.json'
  return JSON.parse(readFileSync(sciezka, 'utf8'))
}

function poprawnaData(data) {
  if (typeof data !== 'string' || data.length !== 10) return false

  const dzien = new Date(data)
  if (isNaN(dzien.getTime())) return false

  // JavaScript może zamienić 31 lutego na dzień w marcu.
  const dataPoKonwersji = dzien.toISOString().split('T')[0]
  return dataPoKonwersji === data
}

function kolejneId(listy) {
  let najwiekszeId = 0

  for (const lista of listy) {
    if (lista.id > najwiekszeId) {
      najwiekszeId = lista.id
    }
  }

  return najwiekszeId + 1
}

app.get('/listy', (req, res) => {
  res.json(odczytajListy())
})

app.post('/listy', (req, res) => {
  const { nazwa, dataZakupow, budzet, sklep } = req.body ?? {}

  if (typeof nazwa !== 'string' || !nazwa.trim()) {
    return res.status(400).json({ blad: 'Podaj nazwę listy.' })
  }
  if (dataZakupow != null && !poprawnaData(dataZakupow)) {
    return res.status(400).json({ blad: 'Podaj poprawną datę zakupów.' })
  }
  if (budzet != null && (!Number.isFinite(budzet) || budzet < 0)) {
    return res.status(400).json({ blad: 'Budżet nie może być ujemny.' })
  }
  if (sklep != null && typeof sklep !== 'string') {
    return res.status(400).json({ blad: 'Podaj nazwę sklepu.' })
  }

  const listy = odczytajListy()
  const lista = {
    id: kolejneId(listy),
    nazwa: nazwa.trim(),
    dataUtworzenia: new Date().toISOString(),
    dataZakupow: dataZakupow ?? null,
    budzet: budzet ?? null,
    sklepInfo: sklep?.trim() ? { nazwa: sklep.trim(), adres: '' } : null,
    produkty: []
  }

  listy.unshift(lista)
  writeFileSync(plik + '.tmp', JSON.stringify(listy, null, 2))
  renameSync(plik + '.tmp', plik)
  res.status(201).json(lista)
})

app.use((blad, req, res, next) => {
  console.error(blad.message)
  res.status(blad.status || 500).json({ blad: 'Nie udało się przetworzyć danych.' })
})

app.listen(3001, 'localhost', () => {
  console.log('API działa na http://localhost:3001/listy')
})
