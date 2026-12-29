## Tehtävä H07

### H07T01 - Login sessiolla ja evästeillä

Tässä tehtävässä toteutin albumisovellukseen istuntopohjaisen kirjautumisen käyttäen `express-session`-, `passport`- ja `passport-local` -kirjastoja.

Kirjautuminen toimii käyttäjätunnuksella ja salasanalla. Onnistuneen kirjautumisen jälkeen käyttäjälle luodaan sessio, joka säilyy pyyntöjen välillä evästeen avulla. Lisäksi toteutin uloskirjautumisreitin, joka poistaa istunnon.

Sovelluksessa kirjautumattomat käyttäjät voivat lukea albumitietoja, mutta eivät voi lisätä uusia albumeita. Albumin lisäämistä varten toteutin Pug-mallipohjilla lomakkeen.

Toteutin seuraavat toiminnot:

- `GET /login` näyttää kirjautumislomakkeen
- `POST /login` kirjauttaa käyttäjän sisään
- `GET /logout` kirjaa käyttäjän ulos ja poistaa session
- `GET /albums` näyttää albumit JSON-muodossa kaikille
- `GET /albums/add` näyttää albumin lisäyslomakkeen vain kirjautuneille
- `POST /albums` lisää albumin vain kirjautuneille

### Kuvakaappaukset

![Register page](screenshots/register.png)

![Login page](screenshots/login.png)

![Album add form](screenshots/addalbum.png)
  

---

### H07T02 – Käyttäjäroolit

Tässä tehtävässä lisäsin sovellukseen käyttäjäroolit `user` ja `admin`.

Lisäsin rekisteröintilomakkeeseen roolikentän, jolla käyttäjälle voidaan valita rooli rekisteröinnin yhteydessä. Lisäksi loin käyttöoikeuslogiikan, jossa:

- kaikki voivat lukea albumitietoja
- kirjautuneet käyttäjät (`user` ja `admin`) voivat nähdä albumin lisäyslomakkeen
- vain `admin`-roolin käyttäjä voi oikeasti lisätä albumin
- tavallinen `user`-roolin käyttäjä saa Access Denied -virheilmoituksen yrittäessään lisätä albumin

Tämä toteutettiin middleware-logiikalla, jossa tarkistetaan kirjautuminen ja käyttäjän rooli ennen albumin lisäämistä.

### Kuvakaappaukset

![Register with role](screenshots/role.png)

![User access denied](screenshots/3access_denied.png)

![Album Before](screenshots/1album_list_before.png)

![Album after](screenshots/2album_list_after.png)

---

## Yhteenveto

Tässä harjoituksessa toteutin albumisovellukseen istuntopohjaisen autentikoinnin sekä käyttäjäroolit.

Harjoituksessa:
- toteutin kirjautumisen sessioilla ja evästeillä
- käytin Passport.js-kirjastoa paikalliseen autentikointiin
- toteutin uloskirjautumisen
- suojasin albumin lisäyslomakkeen ja albumin luontireitin
- lisäsin käyttäjäroolit `user` ja `admin`
- rajasin albumin lisäysoikeuden vain admin-käyttäjälle

Harjoitus syvensi ymmärrystä sessionhallinnasta, Passport.js:n käytöstä ja käyttöoikeuksien rajaamisesta web-sovelluksessa.