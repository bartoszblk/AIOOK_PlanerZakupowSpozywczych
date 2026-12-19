# Koszyk

Planer zakupów spożywczych na zajęcia z przedmiotu „Aplikacje internetowe oparte o komponenty”.

Aplikacja ma ułatwić tworzenie list zakupów, planowanie wydatków i zaznaczanie kupionych produktów.

## Autorzy

- Dawid Grygorowicz
- Bartosz Białokoziewicz

## Technologia

React

## Projekt

W pierwszej wersji można utworzyć listę i otworzyć jej szczegóły. W formularzu wymagana jest nazwa. Można też podać termin, sklep i budżet w złotych.

## Uruchomienie

W katalogu z `package.json` zainstaluj:

```sh
npm ci
npm run serwer
```

W drugim terminalu, w tym samym katalogu, uruchom stronę.

```sh
npm run dev
```

Otwórz [http://localhost:5173](http://localhost:5173). Kolejne uruchomienie: `npm run`

## Program

1. Kliknij **Nowa lista**, wpisz nazwę i wybierz **Dodaj listę**.
2. Otwórz nową kartę. W adresie `/listy/:id` zostanie dodany numer nadany przez serwer.
3. Odśwież stronę. Lista powinna nadal być widoczna.

React Router obsługuje oba widoki. Redux Toolkit przechowuje listy w trakcie działania strony. Serwer Express udostępnia dwie operacje.

| Żądanie | Wynik |
| --- | --- |
| [GET /listy](http://localhost:3001/listy) | Pobranie wszystkich list (200) |
| POST /listy | Utworzenie listy (201) lub błąd danych (400) |

Na początku serwer czyta trzy listy z `serwer/przyklady.json`. Przy pierwszym zapisie tworzy lokalny plik `serwer/listy.json` z pełną zawartością.