## Tehtävä H09 – GraphQL ja Apollo Server

### H09T01 – GraphQL-palvelin Apollo Serverillä  

Tässä tehtävässä toteutin GraphQL-palvelimen Apollo Serverillä albumitiedoille.
Palvelimelle määriteltiin staattinen albumitaulukko mallidataksi.  
Lisäksi loin GraphQL-skeeman, jossa määritellään `Album`-tyyppi ja `Query`-tyyppi.  
Albumi sisältää seuraavat kentät:
- id
- artist
- title
- year
Palvelimelle toteutin kaksi kyselyä:
- `albums`, joka palauttaa kaikki albumit
- `album(id: ID!)`, joka palauttaa yhden albumin id:n perusteella  
  
![Resolve_Defs](screenshots/resolverstypedefs.png)

### H09T02 – GraphQL-kyselyt Apollo Sandboxissa  

Tässä tehtävässä testasin GraphQL-kyselyitä Apollo Sandboxissa.  
Testasin seuraavat kyselyt:
Kaikki albumit:

```graphql
query {
  albums {
    id
    artist
    title
    year
  }
}
```

Yksittäinen albumi id:n perusteella:

```graphql
query {
  album(id: "1") {
    artist
    title
    year
  }
}
```

Kyselyiden avulla varmistin, että palvelin palauttaa oikeat tiedot.  
  
![All albums](screenshots/allalbums.png)  
![Album by id](screenshots/album.png)


### H09T03 – Albumin poistaminen mutaatiolla

Tässä tehtävässä lisäsin GraphQL-skeemaan mutaation albumin poistamiseksi.  
Skeemaan lisättiin `Mutation`-tyyppi ja siihen kenttä:  

```graphql
type Mutation {
  deleteAlbum(id: ID!): Album
}
```
  
Resolverissa etsitään poistettava albumi sen id:n perusteella. Jos albumi löytyy, se poistetaan taulukosta ja palautetaan vastauksessa. Jos albumia ei löydy, resolver palauttaa `null`.
Mutaatiota testattiin Apollo Sandboxissa.
Esimerkki mutaatiosta:

```graphql
mutation {
  deleteAlbum(id: "2") {
    id
    artist
    title
    year
  }
}
```
Poiston jälkeen varmistin, että albumi ei enää näy `albums`-kyselyn tuloksissa.  
  
![Mutation defs](screenshots/mutationdef.png)  
![Mutation resolvers](screenshots/mutatuionresolver.png)
![Album deletion](screenshots/delete.png)  
![Album deleted](screenshots/afterdel.png)
  
### H09T04 – MongoDB:n käyttö datalähteenä

Tässä tehtävässä refaktoroin GraphQL-palvelimen käyttämään MongoDB-tietokantaa staattisen taulukon sijaan.  
  
Loin Mongoose-mallin albumille ja siirsin resolverit käyttämään tietokantakyselyitä.  
Tämän jälkeen GraphQL-palvelimen queryt ja mutaatiot toimivat suoraan MongoDB:n kanssa.

Resolvereissa käytin seuraavia Mongoose-metodeja:
- `Album.find({})` kaikkien albumien hakemiseen
- `Album.findById(id)` yksittäisen albumin hakemiseen
- `Album.findByIdAndDelete(id)` albumin poistamiseen

Lisäksi palvelimelle muodostettiin MongoDB-yhteys `mongoose.connect()`-metodilla ennen Apollo Serverin käynnistämistä.

Apollo Sandboxissa varmistin, että:
- kaikki albumit saadaan tietokannasta
- yksittäinen albumi voidaan hakea id:n perusteella
- albumi voidaan poistaa mutaatiolla
- poistettu albumi ei enää näy uuden kyselyn tuloksissa  
  
![Album.js](screenshots/albumjs.png)  
![Resolvers.js](screenshots/resolversjs.png)
![Connected to mongodb](screenshots/mongodb.png)  
![Apollo albums](screenshots/t4albums.png)
![Apollo album delete](screenshots/t4delete.png)
![Apollo albums after delete](screenshots/t4after.png)

## Yhteenveto

Tässä harjoituksessa:

- toteutin GraphQL-palvelimen Apollo Serverillä
- määrittelin skeeman ja resolverit
- testasin GraphQL-kyselyitä Apollo Sandboxissa
- toteutin mutaation albumin poistamiseksi
- yhdistin GraphQL-palvelimen MongoDB-tietokantaan
