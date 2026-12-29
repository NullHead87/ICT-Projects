## Tehtävä H02

### Tavoite

Tässä tehtävässä tutustuin Express.js-kehykseen ja sen käyttöön backend-sovelluksen rakentamisessa.

---

### Toteutus

Loin Node.js-projektiin Express-sovelluksen ja määrittelin ensimmäiset HTTP-reitit.  

Sovellukseen toteutin yksinkertaiset endpointit, kuten etusivun (`/`) ja health-check-reitin (`/health`), jotka palauttavat vastauksia selaimelle.  

Harjoittelin myös projektin käynnistämistä npm-skriptien avulla.  

---

### Esimerkki

```javascript
import express from "express";


const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to Express");
});

app.get("/health", (req, res) => {
  res.send("OK");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
```  

### Opitut asiat  

- Express-sovelluksen luonti
- HTTP-reittien määrittely
- GET-pyyntöjen käsittely
- palvelimen käynnistäminen

### Yhteenveto

Tehtävä loi perustan backend-sovellusten rakentamiselle Expressin avulla ja valmisti seuraaviin tehtäviin, joissa API:ta laajennetaan.

### tehtävät 1-2  

![1](h02t01/h02t01.png)  
![2](h02t02/contact.png)
![3](h02t02/error.png)
![4](h02t02/users.png)
![5](h02t02/testi.png)  
  
### Tehtävä 3  
  
![1](h02t03/before.png)  
![2](h02t03/after.png)
  
### Tehtävä 4  
  
![1](h02t04/getall.png)  
![2](h02t04/geterror.png)
![3](h02t04/getid.png)
![4](h02t04/postadd.png)
![5](h02t04/putupdate.png)  
  
### Tehtävä 5 
  
![1](h02t05/allin1.png)  
![2](h02t05/delalbum.png)  
  
### Tehtävä 6  
  
![1](h02t06/delwithdebug.png)  
![2](h02t06/delwithoutdebugger.png)