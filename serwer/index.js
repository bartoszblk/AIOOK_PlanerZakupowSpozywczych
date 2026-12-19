import express from 'express'
import cors from 'cors'
import { readFileSync } from 'node:fs'

const app = express()
app.use(cors({ origin: 'http://localhost:5173' }))

app.get('/listy', (req, res) => {
  const dane = readFileSync('serwer/przyklady.json', 'utf8')
  res.json(JSON.parse(dane))
})

app.listen(3001, 'localhost', () => {
  console.log('API działa na http://localhost:3001/listy')
})
