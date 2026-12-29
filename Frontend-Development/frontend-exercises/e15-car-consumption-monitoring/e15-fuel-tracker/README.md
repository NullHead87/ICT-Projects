E15-harjoituksessa opin ennen kaikkea sen, miten aiempien React-tehtävien yksittäiset osa-alueet (lomakkeet, Redux, reititys, tallennus, UI-suunnittelu) yhdistetään yhdeksi toimivaksi kokonaisuudeksi. Opin rakentamaan sovelluksen, jossa käyttäjä voi lisätä tankkauksia, laskea niistä automaattisesti hinnan ja kulutuksen sekä näyttää yhteenvedot. Ymmärsin myös, miten Redux Toolkitilla järjestetään suurempi tietorakenne, miten tiedot saadaan pysymään sivun päivitysten yli localStoragen avulla ja miten React Routerilla erotellaan eri näkymät. Lisäksi opin lisäämään kirjautumisen ja rakensin pohjan laajennettavalle sovellukselle (esim. useampi auto ja kulutuskäyrät). Harjoitus opetti käytännössä, miltä oikea pieni “oikean maailman” React-projekti tuntuu, kun kaikki logiikka, laskenta ja tallennus toimivat yhdessä. Tämä vahvisti kokonaiskuvaa ja antoi varmuutta tehdä jatkossa vastaavia sovelluksia itsenäisesti.



# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
