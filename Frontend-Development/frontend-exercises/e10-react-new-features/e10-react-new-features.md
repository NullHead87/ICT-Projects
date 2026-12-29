## React new features  
  

### 1.How a new concurrency works and what is the main difference to old version of React rendering model?  
- Reactin aikaisemmissa versioissa concurrency oli "opt-in" eli kehittäjä joutui itse erikseen ottamaan sen käyttöön.  
 React 19 concurrent renderöinti on nyt oletus ja toimii automaattisesti taustalla.  
 Tämä tekee sovelluksista sulavampia, koska reacrt voi keskeyttää ja priorisoida renderöintiä ilman että kehittäjän  
 täytyy itse tehdä mitään erityistä.  
  
### 2.What is a <Suspence> component and give one example where it should be used?  
- <Suspense> on reactin komponentti, joka näyttää esimerkiksi lataus tekstin tai spinnerin, kun sovellus odottaa dataa  
tai komponenttia latautumista.  
Käytetään tilanteissa, joissa renderointi ei voi jatkua ennen kuin jokin data on haettu, Esimerkiksi kun haetaan API dataa tai  laiskoja komponentteja.  
Parantaa käyttökokemusta, koska käyttäjä näkee jonkin tilan eikä vain tyhjää ruutua.  
  
### 3.When you should use SSR and when not?  
- Server-Side Rendering(SSR) kannattaa ottaa käyttöön, kun halutaan nopeampi ensimmäinen näyttö käyttäjälle tai kun sivun  
pitää näkyä hakukoneille(SEO).  
SSR auttaa myös silloin, kun sivulla on paljon raskasta dataa tai komponentteja, jotka ovat nopeampi laskea palvelimella.  
SSR:ää ei tarvita, jos sovellus on pääasiassa interaktiivine ja toimii parhaiten selaimessa.  
  
### 4.What is a useTransition() hook and where it should be used?  
- useTransition()-hookia käytetään tilanteissa, joissa käyttöliittymän pitää pysyä nopeana,  
vaikka taustalla tapahtuu iso tai raskas päivitys.  
Periaatteena on, että käyttäjän toiminta (kuten kirjoittaminen tai napin painaminen) on aina etusijalla, ja React tekee  raskaamman työn myöhemmin “transition”-tilassa. 
  
      
### 5.What is a useIdhook and where it should be used?  
- useId()-hookia käytetään, kun React-komponentti tarvitsee uniikin ID:n, joka ei saa muuttua edes sivun päivityksissä tai  SSR-ympäristössä. Yleisin käyttökohde on lomakkeet, joissa label-elementti pitää yhdistää oikeaan input-kenttään.  
  
### 6.What is a useOptimistic() hook and where it should be used?  
- useOptimistic()-hookilla voi tehdä niin sanottuja "optimistisia päivityksiä".  
Se tarkoittaa sitä, että käyttöliittymä reagoi heti käyttäjän toimintaan.  
Esimerkiksi uusi todo lisätään listaan välittömästi, eikä käyttäjän tarvitse odottaa palvelimen vastausta.  

  
### 7.What is a useActionState() hook and where it should be used?  
- useActionState() on React 19:n uusi hook, jonka avulla voidaan hallita helposti jonkin toiminnon (action) tilaa,  
kuten: onko toiminto käytössä, onnistuiko se, tuliko virhe, mikä on lopputuos.  
Se sopii erityisesti lomakkeisiin tai muihin asynkronisiin toimintoihin,  
joissa halutaan esimerkiksi näyttää: "Loading…" kun pyyntö on käynnissä, "Success!" kun pyyntö onnistuu tai  
virheilmoitus, jos jotain meni pieleen.  
  
### 8.What is a use API and where it should be used?  
- Reactin uusi use API tekee datan hakemisesta paljon yksinkertaisempaa.  
Enää ei aina tarvitse tehdä useEffect + useState -rakennetta, vaan komponentti voi “odottaa” dataa suoraan renderöinnin  yhteydessä.  
Tämä sopii tilanteisiin, joissa komponentti ei voi piirtää itseään ennen kuin data on saatavilla.  
Use API on erityisen hyödyllinen React Server Components -ympäristössä,  koska palvelin voi odottaa datan valmistumista ja lähettää valmiin HTML:n selaimelle.  
Käytännössä se helpottaa datan lataamista ja vähentää turhaa koodia.  
  
### 9.What are React Server Components and where it should be used?  
- React Server Components ovat Reactin osia, jotka suoritetaan palvelimella eivätkä koskaan päädy selaimeen.  
Ne voivat hakea dataa suoraan palvelimelta ja lähettää selaimelle valmiin HTML:n, mikä tekee sovelluksesta kevyemmän ja  nopeamman.  
Niitä kannattaa käyttää sivuilla tai komponenteissa, jotka vain näyttävät dataa (esim. listaukset, raportit, tuotteet), eikä  niissä tarvita interaktiivisia toimintoja. Interaktiiviset osat tehdään edelleen tavallisilla client-komponenteilla.  
  
### 10.A few questions was presented. Did you find some other good new feature. Just name it in here and explain why feature is good one.  
- Hyvä uusi React-ominaisuus on startTransition().  
Sitä käytetään silloin, kun sivulla tapahtuu isoja tilapäivityksiä, jotka voivat hidastaa käyttöliittymää.  
Esimerkiksi kun tein weather-sovelluksen ja päivitin ison listan sääennusteita tai niissä movie-listoissa, React voisi tehdä nämä   päivitykset taustalla, jolloin käyttöliittymä ei "jäätäisi".  
Tämä parantaa käyttökokemusta erityisesti silloin, kun dataa on paljon.  
