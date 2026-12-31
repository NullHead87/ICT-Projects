# Palvelinkehitys · Todo REST API

Toteutin tehtävälistan selaimessa toimivan käyttöliittymän sekä Node.js- ja Express-palvelimen. Tehtävät tallentuvat paikalliseen JSON-tiedostoon.

## Mistä aloittaa?

- **[Projektikuvaus](backend-tt00cd85-3004-main/harjoitusty%C3%B6/readme.md)** — Harjoitustyön rakenne ja käyttö.
- **[Selaimen koodi](backend-tt00cd85-3004-main/harjoitusty%C3%B6/public/script.js)** — Miten käyttöliittymä lähettää pyynnön.
- **[Palvelin](backend-tt00cd85-3004-main/harjoitusty%C3%B6/app.js)** — Express-sovelluksen käynnistys.
- **[Reititys](backend-tt00cd85-3004-main/harjoitusty%C3%B6/routes/todos.js)** — HTTP-pyyntöjen ohjaus käsittelijöille.
- **[Tehtävien käsittely](backend-tt00cd85-3004-main/harjoitusty%C3%B6/controllers/todoController.js)** — Tietojen lukeminen ja kirjoittaminen.

## Esimerkki

Kun käyttäjä lisää tehtävän, selain lähettää POST-pyynnön polkuun `/todos`. Reititin ohjaa sen `createTodo`-funktiolle. Käsittelijä lukee tehtävät tiedostosta ja tallentaa päivitetyn listan. Käytä kokeiluun erillistä kopiota, sillä muutokset tallentuvat levylle.

[Kaikki kurssitiedostot](backend-tt00cd85-3004-main/) · [Takaisin etusivulle](../README.md)
