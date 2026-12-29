## Tehtävä H08 – Backend-testaus ja julkaisu

### H08T01 – GET /api/albums testi

Tässä tehtävässä toteutin integraatiotestin `GET /api/albums` -reitille.

Testissä alustetaan testitietokanta tunnetulla albumijoukolla ja varmistetaan, että API palauttaa oikean määrän albumeita.

Testissä tarkistetaan:

- HTTP-statuskoodi on 200  
- palautettujen albumien määrä vastaa testidataa  
   
![GET api](screenshots/getapi.png)  

---

### H08T02 – POST /api/albums testi

Tässä tehtävässä toteutin testin albumin lisäämiselle.

Testissä:

- lähetetään uusi albumi API:lle  
- tarkistetaan että vastaus on onnistunut (201)  
- varmistetaan että albumien määrä kasvaa yhdellä  
- tarkistetaan että lisätyn albumin tiedot ovat oikein  
  
![Test pass](screenshots/testläpi.png) 
![POST api](screenshots/postapi.png) 

---

### H08T03 – Sovelluksen julkaisu pilvipalveluun

Tässä tehtävässä julkaisin sovelluksen Render-pilvipalveluun GitHub-repositorion kautta.

Julkaisuprosessi:

1. Siirsin projektin GitHub-repositorioon  
2. Loin Renderiin Web Service -palvelun  
3. Määritin käynnistyskomennoksi `npm start`  
4. Lisäsin ympäristömuuttujan `MONGO_URI`  
5. Yhdistin MongoDB Atlas -tietokannan  
6. Deployasin sovelluksen Renderiin  

Julkaisun jälkeen testasin API:n toiminnan selaimessa.

Julkaistu sovellus:

https://backend-h8.onrender.com/api/albums  
  
![Server up](screenshots/serverup.png) 
  
![Albums](screenshots/albums.png)

---

## Yhteenveto

Tässä harjoituksessa:

- kirjoitin integraatiotestejä API:lle  
- testasin GET- ja POST-toiminnallisuudet  
- varmistin virheettömän toiminnan  
- julkaisin backend-sovelluksen pilvipalveluun  