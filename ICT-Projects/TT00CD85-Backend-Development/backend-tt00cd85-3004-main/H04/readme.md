## Tehtävät 1-5  
  
### H04T01 – ESLintin asennus ja konfigurointi  

Tässä tehtävässä otin ESLintin käyttöön Node.js-projektissa koodin laadun parantamiseksi.  
Asensin ESLintin ja loin eslint.config.js -konfiguraation, jossa käytetään suositeltuja sääntöjä.  
  
Lisäsin package.json-tiedostoon lint-skriptin:

"lint": "eslint ."

Tämän jälkeen ajoin linttauksen komennolla:

npm run lint

ja korjasin pari virhettä ja lopputuloksena projekti läpäisee linttauksen ilman virheitä.  
  
![Linttaus](screenshots/lint.png)
  
### H04T02 – Mongoose-skeeman validointi

Tässä tehtävässä lisäsin validointisäännöt albumi-skeemaan Mongoosea käyttäen.  
  
Lisätyt validoinnit:  
  
- Artist
    - pakollinen (required)
    - pituus 3–50 merkkiä
- Title
    -pakollinen
    - pituus 3–50 merkkiä
- TrackCount
    - pakollinen
    - arvo välillä 1–100
- Year
    - pakollinen
    - arvo välillä 1900–nykyinen vuosi
- Genre
    - pakollinen
    - sallittu vain ennalta määritellystä listasta (enum)

Validoinnit testattiin REST Clientilla tekemällä sekä onnistuneita että virheellisiä POST-pyyntöjä.  
Virheellisissä tapauksissa API palauttaa 400 Bad Request ja validointivirheen.  
  
![Albumin lisäys](screenshots/post_ok.png)  
![validointi virhe](screenshots/post_artist_short.png)  

### H04T03 – Mukautettu validaattori

Tässä tehtävässä toteutin mukautetun validaattorin year-kentälle.

Validatori varmistaa, että albumin julkaisuvuosi ei voi olla tulevaisuudessa.  
Toteutus tehtiin Mongoose-skeemassa validate-ominaisuudella:

```javascript
validate: {
  validator: function(value) {
    const currentYear = new Date().getFullYear();
    return value <= currentYear;
  }
} 
```

Jos syötetty vuosi on suurempi kuin kuluvan vuoden arvo, tallennus estetään ja palautetaan virhe.  
  
![Future album error](screenshots/post_invalid_yearfuture.png)  

### H04T04 – Skeeman metodit ja virtual-kentät

Tässä tehtävässä laajensin skeemaa lisäämällä:

Virtual property: 'ageInYears'

Laskee kuinka monta vuotta albumi on ollut olemassa:

```javascript
currentYear - this.year
```

Tämä ei tallennu tietokantaan, vaan lasketaan dynaamisesti.

Instanssimetodi: 'isClassic()'

Palauttaa 'true', jos albumi on yli 25 vuotta vanha:

```javascript 
return this.ageInYears > 25;
```

Staattinen metodi: 'findByGenre(genre)'

Mahdollistaa albumien haun genren perusteella:

```javascript 
Album.find({ genre })
```

Tätä käytettiin erillisessä API-reitissä '/albums/genre/:genre.'  

![Album by id](screenshots/getalbumid.png)  
![Album by genre](screenshots/getgenre.png)  
  
### H04T05 – Async-validointi (duplikaattien estäminen)

Tässä tehtävässä toteutin asynkronisen validaattorin, joka estää duplikaattialbumit.  
  
Validatori tarkistaa, onko tietokannassa jo albumi samalla:  

- artistilla ja nimellä

Toteutus käyttää Mongoosea:

```javascript
const existingAlbum = await Album.findOne({
  artist: this.artist,
  title: this.title,
  _id: { $ne: this._id }
});
```

Jos vastaava albumi löytyy, validointi epäonnistuu.

Lisäksi käytin 'pre("validate")' hookia yhdistämään artistin ja nimen tarkistusta varten.

Päivityksessä ('PUT') käytin 'document.save()'-metodia, jotta validaattori toimii myös päivityksissä oikein.  
  
![Async validator](screenshots/dublicateerror.png)


## Yhteenveto

Tässä harjoituksessa:

- otettiin käyttöön ESLint koodin laadun varmistamiseksi
- lisättiin kattava validointi Mongoose-skeemaan
- toteutettiin mukautettuja validaattoreita
- laajennettiin skeemaa metodeilla ja virtual-kentillä
- toteutettiin asynkroninen validointi duplikaattien estämiseksi

Harjoitus syvensi ymmärrystä siitä, miten backendissa varmistetaan datan oikeellisuus ennen tallennusta tietokantaan.