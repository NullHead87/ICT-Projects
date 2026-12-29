## Tehtävä H10 – Relaatiotietokannat ja käyttöliittymä  

### H10T01 – Vehicle app ja PostgreSQL

Tässä tehtävässä toteutin ajoneuvosovelluksen PostgreSQL-tietokantaa käyttäen Sequelize-kirjastolla.

Tietokantana käytin Renderin PostgreSQL-palvelua. Loin tietokannan Renderiin ja yhdistin sovelluksen siihen `DATABASE_URL`-ympäristömuuttujan avulla.

Sovellukseen määriteltiin `Vehicle`-malli, joka sisältää ajoneuvon perustiedot:

- id
- make
- model
- type
- license_plate
- commissioned

Tietokantayhteys toteutettiin `Sequelize`-instanssilla ja sovellus käynnistettiin vasta `sequelize.sync()`-synkronoinnin jälkeen.

Ajoneuvoille toteutin seuraavat API-reitit:

```http
GET /api/vehicles
POST /api/vehicles
GET /api/vehicles/:id
PUT /api/vehicles/:id
DELETE /api/vehicles/:id
```

Tämän jälkeen testasin sovellusta lisäämällä ajoneuvoja ja hakemalla niitä API kautta.  
  
![GET Vehicles](screenshots/all_vehicles.png)
![POST Vehicles](screenshots/post_vehicle.png)
![DELETE Vehicle](screenshots/deleted.png)
![POST Vehicles](screenshots/post_vehicle.png)

### H10T02 – Käyttäjämalli ja käyttäjäreitit

Tässä tehtävässä lisäsin sovellukseen User-mallin Sequelize-kirjastolla.

Käyttäjämalli sisältää seuraavat kentät:

- id
- name
- username

Lisäksi toteutin käyttäjille omat API-reitit:

```http
GET /api/users
POST /api/users
```

Näiden avulla käyttäjiä voidaan luoda tietokantaan ja hakea listana. Testasin toiminnallisuudet REST Clientillä.  
  
![POST user](screenshots/post_user.png)
![GET users](screenshots/get_users.png)

### H10T03 – Yksi-moneen-suhde käyttäjien ja ajoneuvojen välille

Tässä tehtävässä toteutin yksi-moneen-suhteen käyttäjien ja ajoneuvojen välille Sequelize-assosiaatioilla.

Suhde määriteltiin seuraavasti:

```javascript
User.hasMany(Vehicle)
Vehicle.belongsTo(User)
```

Ajoneuvon luontiin lisättiin `userId`, joka kertoo ajoneuvon omistajan.  
Ennen ajoneuvon tallentamista tarkistin, että annettu käyttäjä löytyy tietokannasta.

Ajoneuvojen haussa käytin include-määritystä, jolloin ajoneuvon mukana palautetaan myös omistajan tiedot.  
Käyttäjien haussa taas käyttäjän mukana palautetaan hänen omistamansa ajoneuvot.

Toiminnallisuus testattiin reiteillä:

```http
GET http://localhost:5001/api/vehicles
GET http://localhost:5001/api/users
```  

Näin varmistin, että relaatiot toimivat oikein tietokannassa ja API-vastauksissa.  
  
![GET Vehicles and user](screenshots/get_car_user.png)
![GET Vehicles and users](screenshots/get_users_car.png)
![POST user to vehicle](screenshots/vehicle_to_user.png)


### H10T04 – Web-käyttöliittymä ajoneuvoille ja käyttäjille

Tässä tehtävässä käytin ChatGPTä koodin suunnittelun, virheiden selvittämisen sekä käyttöliittymän toteutuksen tukena.  
Annoin gpt:lle tiedostot ja tehtävänannon, gpt generoi yllätävän nopeasti isohkon kokonaisuudeen eli kaikki `.pug`tiedostot ja `pages` tiedostot.  
Muutamien pienten korjausten jälkeen pääsimme yhteisymmärykseen ja sivusto oli valmis.  
Tehtävän toteuttamiseen kului noin 2 tuntia.  
  
```http
http://localhost:5001
```  

![Frontpage](screenshots/frontpage.png)
![Cars and users](screenshots/autot.png)

### Yhteenveto

Tässä harjoituksessa:

- toteutin PostgreSQL-tietokannan Sequelize-kirjastolla
- rakensin ajoneuvojen CRUD-toiminnot
- lisäsin käyttäjämallin ja käyttäjäreitit
- toteutin yksi-moneen-suhteen käyttäjien ja ajoneuvojen välille
- rakensin(gpt:n kanssa) käyttöliittymän Pug-templaatteja käyttäen
