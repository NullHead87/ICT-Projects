## Tehtävät 1-6
  
### H05T01 – Lajittelu

Tässä tehtävässä toteutin lajittelutoiminnon albumi-API:in.  
Lajittelu tehdään query-parametrilla `sort`, jonka arvo välitetään Mongoose-kyselyn `sort()`-metodille.

Esimerkkejä:

```http
GET /albums?sort=artist
GET /albums?sort=year
GET /albums?sort=-year
```

![sort_artist](screenshots/sort_artist.png)  
  
![sort year](screenshots/sort_year.png)
  
### H05T02 – Numeerinen suodatin

Tässä tehtävässä lisäsin mahdollisuuden suodattaa albumeita julkaisuvuoden perusteella.

Suodatus tehdään query-parametrilla 'year', joka muunnetaan numeroksi ennen käyttöä:

```http
GET /albums?year=2000
```

Tämä palauttaa kaikki albumit, joiden julkaisuvuosi on 2000. 
  
![sort year](screenshots/year_range.png)    

### H05T03 – Kenttävalinta (fields)

Tässä tehtävässä toteutin mahdollisuuden valita, mitkä kentät palautetaan vastauksessa.  

Query-parametri 'fields' pilkotaan ja muunnetaan Mongoose '.select()'-metodille sopivaan muotoon.  

Esimerkki:


```http
GET /albums?fields=artist,title
```

Vastaus sisältää vain pyydetyt kentät:

```json
[
  {
    "artist": "Toto",
    "title": "Toto IV"
  }
]
```
  
![GET atist](screenshots/get_artist_title.png)  

### H05T04 – Regex-haku

Tässä tehtävässä lisäsin hakutoiminnon, joka käyttää säännöllisiä lausekkeita (regex).

Haku tehdään query-parametrilla 'search', ja se kohdistuu sekä 'artist'- että 'title-kenttiin.

```http
GET /albums?search=link
GET /albums?search=met
GET /albums?search=tot
```

Haku toimii osamerkkijonolla ja ei ole kirjainkokoriippuvainen. 

![Album by id](screenshots/getalbumid.png)  
![Album by genre](screenshots/getgenre.png)  
  
### H05T05 – Vuosiväli

Tässä tehtävässä toteutin lisäsuodatuksen, jolla voidaan hakea albumeita julkaisuvuosien väliltä.

Suodatus tehdään query-parametreilla:

- 'startYear'
- 'endYear'

Esimerkki:

```http
GET /albums?startYear=1980&endYear=2000
```

Toteutus käyttää MongoDB:n '$gte' ja '$lte' -operaattoreita.
  
![Välivuosi](screenshots/range_search.png)

### H05T05 – Sivutus (Pagination)

Tässä tehtävässä toteutin sivutuksen albumi-API:lle.

Sivutus mahdollistaa datan jakamisen pienempiin osiin sen sijaan, että kaikki palautettaisiin kerralla.

Käytettävät parametrit:

- 'page' = sivunumero
- 'limit' = montako tulosta per sivu

Esimerkki:

```http
GET /albums?page=1&limit=2
```

Vastaus sisältää sekä datan että sivutuksen metatiedot:

```json
{
  "pagination": {
    "totalItems": 6,
    "totalPages": 3,
    "currentPage": 1,
    "limit": 2,
    "hasNextPage": true,
    "hasPrevPage": false
  },
  "data": [ ... ]
}
```

Sivutus toteutettiin Mongoose-metodeilla:

- 'skip()'
- 'limit()'


## Yhteenveto

Tässä harjoituksessa laajensin albumi-API:a monipuolisemmaksi lisäämällä:

- lajittelun ('sort')
- yksittäisen vuoden suodatuksen ('year')
- kenttävalinnan ('fields')
- hakutoiminnon regexillä ('search')
- vuosivälisuodatuksen ('startYear', 'endYear')
- sivutuksen ('page', 'limit')

Kaikki ominaisuudet toimivat yhdessä ja voidaan yhdistää samaan kyselyyn.