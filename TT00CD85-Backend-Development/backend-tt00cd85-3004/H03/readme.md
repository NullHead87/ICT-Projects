## Tehtävä H03

### Tavoite

Tässä tehtävässä tutustuin MongoDB-tietokantaan ja Mongoose-kirjaston käyttöön Node.js-sovelluksessa.  

---

### Toteutus  
  
Loin MongoDB Atlas -tietokannan ja yhdistin sen sovellukseen Mongoose-kirjaston avulla.  

Määrittelin tietomallin (schema) ja harjoittelin tietojen tallentamista sekä hakemista tietokannasta.  
Lisäksi toteutin yksinkertaisia API-reittejä tietojen käsittelyä varten.

---

### Esimerkki

```javascript
import mongoose from "mongoose";

await mongoose.connect(process.env.MONGO_URI);

const albumSchema = new mongoose.Schema({
  artist: String,
  title: String,
  year: Number
});

const Album = mongoose.model("Album", albumSchema);
```  

### Opitut asiat
- MongoDB:n perusteet
- Mongoose-skeemojen ja mallien käyttö
- tietokantayhteyden muodostaminen
- datan tallennus ja haku

### Yhteenveto

Tehtävä opetti NoSQL-tietokannan käytön perusteet ja loi pohjan tietokantaa hyödyntäville backend-sovelluksille.  
  
![1](mongocluster.png)  
![2](names.png)
![3](todos.png)
![4](h03t04/mongoconnected.png)
![5](h03t04/mongodel.png)  
![6](h03t04/mongopost.png)  
![7](h03t04/mongoput.png)  
