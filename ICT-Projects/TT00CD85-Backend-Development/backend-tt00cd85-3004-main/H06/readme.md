## Tehtävä H06 
  
### H06T01 – Käyttäjämalli ja rekisteröinti

Tässä tehtävässä lisäsin sovellukseen käyttäjähallinnan.

Loin `User`-mallin, joka sisältää:
- name
- email (uniikki)
- password (hashattuna)

Salasanan turvallinen tallennus toteutettiin `pre("save")` hookilla käyttäen `bcryptjs`-kirjastoa.

Lisäksi toteutin reitin:

POST /register

Reitti tarkistaa:
- kaikki kentät annettu
- salasanat täsmäävät

Jos kaikki on oikein, käyttäjä tallennetaan tietokantaan.

![Register](screenshots/registerok1.png)  
  
  
### H06T02 – Duplikaattikäyttäjien estäminen

Paransin rekisteröintiä tarkistamalla, onko sähköpostiosoite jo käytössä.

Toteutus:

```javascript
const existingUser = await User.findOne({ email: email.toLowerCase() });
```  
  
Jos käyttäjä löytyy, palautetaan virhe.
  
![dublicate](screenshots/duplicate_usr4.png)    
  

### H06T03 – JWT-autentikointi ja suojatut reitit

Tässä tehtävässä toteutin kirjautumisen ja käyttöoikeuksien hallinnan.

`Login`

`POST /login`

Käyttäjä kirjautuu sähköpostilla ja salasanalla.
Onnistuneen kirjautumisen jälkeen palautetaan JWT-token.
  
Lisäksi toteutin `authenticateToken`-middleware-funktion, joka tarkistaa
Authorization-headerista Bearer-tokenin ja sallii pääsyn vain
validoiduille käyttäjille.
  
Julkinen reitti

- `GET /albums` toimii ilman autentikointia.  
  
Suojatut reitit

Seuraavat reitit vaativat tokenin:

`POST /albums`
`PUT /albums/:id`
`DELETE /albums/:id`
  
![login](screenshots/login5.png)  
  
![without token](screenshots/without_token6.png)  
  
![with token](screenshots/with_token7.png)  
  
![updated](screenshots/updated8.png)  
  
![deleted](screenshots/deleted9.png)

### H06T04 – Yhtenäinen virheenkäsittely

Tässä tehtävässä toteutin keskitetyn virheenkäsittelyn, jossa kaikki virheet
käsitellään yhden middleware-funktion kautta ja palautetaan yhtenäisessä JSON-muodossa.

`AppError`-luokka

Loin mukautetun virheluokan, jolla voidaan määrittää virheen statuskoodi ja viesti.

Error handler middleware

Kaikki virheet käsitellään yhdestä paikasta ja palautetaan yhtenäisessä muodossa.  
Virheisiin voidaan liittää HTTP-statuskoodi ja viesti, jolloin API palauttaa
yhtenäisen ja helposti käsiteltävän vastauksen frontendille.  

![Error 1](screenshots/erro_album10.png)  
![error 2](screenshots/error_user11.png)  
![error 3](screenshots/error_login12.png)  
![error 4](screenshots/error_token13.png)  


## Yhteenveto

Tässä harjoituksessa:

- toteutin käyttäjien rekisteröinnin ja salasanahajautuksen
- lisäsin duplikaattien tarkistuksen
- toteutin JWT-pohjaisen autentikoinnin
- suojasin API-reittejä middlewarella
- rakensin keskitetyn virheenkäsittelyjärjestelmän

Harjoitus syvensi ymmärrystä backend-sovellusten tietoturvasta ja käyttöoikeuksien hallinnasta.