# Todo API (Harjoitustyö)

## Perustiedot

| | |
|--------|-------|
| **Aihe** | Todo REST API + yksinkertainen käyttöliittymä |
| **Tekijä** | Kari Jänkälä |
| **Päivämäärä** | 24.4.2026 |
---

## Kuvaus

Tässä harjoitustyössä toteutin yksinkertaisen palvelinpuolen web-sovelluksen Node.js- ja Express-teknologioilla.

Sovellus tarjoaa REST API -rajapinnan, jonka avulla voidaan hallita tehtävälistaa (todo). Lisäksi sovelluksessa on kevyt selainkäyttöliittymä, joka kommunikoi API:n kanssa fetch-kutsuilla.

Sovellus tukee kaikkia CRUD-toimintoja:

- **Create** – luo tehtävä
- **Read** – hae tehtävät
- **Update** – päivitä tehtävä
- **Delete** – poista tehtävä

---

## Käytetyt teknologiat

- Node.js
- Express
- JavaScript (ES Modules)
- UUID (yksilölliset tunnisteet)
- dotenv (ympäristömuuttujat)
- CORS
- HTML + CSS + JavaScript (frontend)

---

## Projektin rakenne

```text
H11/
├── app.js
├── data.json
├── routes/
│   └── todos.js
├── controllers/
│   └── todoController.js
├── public/
│   ├── index.html
│   ├── script.js
│   └── style.css
├── .env
├── package.json
└── README.md
```

---

## Arkkitehtuuri

Sovellus noudattaa yksinkertaista kerrosarkkitehtuuria:

```
[Browser]
    ↓
[Frontend (HTML + JS)]
    ↓ fetch API
[Express REST API]
    ↓
[Controller (liiketoimintalogiikka)]
    ↓
[data.json (tiedostotallennus)]
```

---

## Tiedon tallennus

Sovellus ei käytä erillistä tietokantaa, vaan tiedot tallennetaan JSON-tiedostoon (`data.json`).

- Kaikki tehtävät luetaan tiedostosta jokaisella pyynnöllä
- Muutokset kirjoitetaan takaisin tiedostoon
- Data säilyy palvelimen uudelleenkäynnistyksen jälkeen

---

## Asennus

Asenna riippuvuudet:

```bash
npm install
```

### Käynnistys

```bash
npm start
```

Kehitystilassa:

```bash
npm run dev
```

Sovellus käynnistyy osoitteeseen:

```
http://localhost:3000
```

---

## Käyttö

Avaa selaimessa:

```
http://localhost:3000
```

Voit:

- lisätä tehtäviä
- merkitä tehtävän valmiiksi
- poistaa tehtävän

---

## API-endpointit

| Metodi | Osoite | Kuvaus |
|--------|--------|--------|
| `GET` | `/todos` | Hakee kaikki tehtävät |
| `POST` | `/todos` | Luo uuden tehtävän |
| `PUT` | `/todos/:id` | Päivittää tehtävän |
| `DELETE` | `/todos/:id` | Poistaa tehtävän |

### Esimerkkipyyntö

```http
POST /todos
Content-Type: application/json

{
  "text": "Tee harjoitustyö"
}
```

---

## Lisäominaisuudet

Projektissa on käytetty myös kurssimateriaalin ulkopuolisia ratkaisuja:

- **UUID** – yksilöllisten tunnisteiden generointiin
- **dotenv** – ympäristömuuttujien hallintaan
- **Frontend** – käyttää fetch API:a backendin kanssa

---

## Ajan käyttö

Projektin toteutukseen käytettiin noin **7 tuntia**.

| Työvaihe |
|----------|
| Projektin suunnittelu |
| Backendin toteutus (Express API) |
| Tiedon tallennuksen toteutus (JSON) |
| Frontendin toteutus |
| Dokumentointi |

Työ tehtiin yksin.

---

## Itsearviointi

Projektissa onnistuin toteuttamaan toimivan REST API -sovelluksen sekä yksinkertaisen käyttöliittymän. Sovellus sisältää kaikki CRUD-toiminnot sekä tiedon tallennuksen tiedostoon. Lisäksi koodi on jaettu selkeästi reitteihin ja controllereihin.

Opin erityisesti backend-sovelluksen rakenteen suunnittelua sekä API:n ja frontendin välistä kommunikointia.

Jatkokehityksenä voisin lisätä tietokannan (esim. MongoDB), autentikoinnin sekä laajemman käyttöliittymän.

**Piste-ehdotus: 25–28 / 30**

---

## Videodemo

Klikkaa kuvaa -->  

[![Katso video](logo.png)](https://jamkstudent-my.sharepoint.com/:v:/g/personal/ag3021_student_jamk_fi/IQBQoUzAuaR-QqxSfFj4rTc1AbR5MjzaBY-bYiaa_0pbbO0?nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&e=2ToIT3)

