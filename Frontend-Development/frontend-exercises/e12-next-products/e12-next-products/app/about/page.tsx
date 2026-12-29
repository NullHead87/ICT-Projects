export default function AboutPage() {
  return (
    <section className="page-section">
      <h2 className="page-title">About this demo</h2>
      <p className="page-text">
        This project is a simple Next.js 13+ demo using the App Router and
        TypeScript. Data comes from a public REST API, so there is no separate
        backend in this exercise.
      </p>
      <p className="page-text">
        The goal is to practice server-side data fetching, routing, dynamic
        routes and basic layout styling in a real React/Next application.
      </p>
      <p className="page-text">
        Feel free to extend this project with your own styles, filters or even
        a shopping cart.
      </p>
      <p>Mitä opin tästä?

Tässä tehtävässä opin, että Next.js:n uusimmissa versioissa sivujen parametrit eivät aina ole suoraan käytettävissä, vaan osa niistä tulee Promise-objekteina.  
Tämä tarkoittaa, että ennen kuin parametreja voi käyttää, ne täytyy odottaa auki (await).  
Opin myös virheilmoituksista, että Next.js on nykyään tarkempi renderöinnin synkronisuudesta ja käyttää paljon  
asynkronisia rajapintoja taustalla, vaikka itse ei sitä ensin huomaisi.</p>

<p>Lisäksi opin, että dynaamiset reitit (/products/[id]) pitää rakentaa oikein ja että Nextin App Router toimii hieman eri tavalla kuin vanhat React-sovellukset. Lopputuloksena ymmärrän paremmin, miten Next.js hakee dataa palvelinpuolella ja miksi jotkut virheet tulevat esiin, kuten “params is a Promise”.</p>

<p>Yhteenvetona tämä opetti minulle:

Next.js:n dynaamiset sivut toimivat palvelinpuolella.

params voi olla Promise, ja se pitää purkaa await:illa.

Virheilmoitukset näyttävät suoraan mistä ongelma johtuu.

Moderni Next.js käyttää asynkronisuutta taustalla, joten renderöinti ei ole täysin synkronista kuten perus Reacissa.</p>
    </section>
  );
}
