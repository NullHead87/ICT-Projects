// Leave user-defined names and storage identifiers unchanged.
const english = {
  "Takaisin portfolioon": "Back to portfolio",
  "Seuraa autojesi kulutusta ja kustannuksia": "Track fuel consumption and costs for your vehicles",
  Yhteenveto: "Summary",
  "Lisää tankkaus": "Add a fill-up",
  Aloitus: "Home",
  "Lopeta demo": "Exit demo",
  Tankkauspäiväkirja: "Fuel log",
  "Lisää tankkauksia, niin näet auton kulutuksen, kustannukset ja kulutuskuvaajan.":
    "Add fill-ups to see your vehicle’s fuel consumption, costs and consumption chart.",
  "Kokeile demoa": "Try the demo",
  "Tunnuksia ei tarvita. Tiedot tallentuvat vain omaan selaimeesi.":
    "No account required. Data is saved only in your browser.",
  "Uusi tankkaus": "New fill-up",
  "Valitse auto": "Select a vehicle",
  "Lisää uusi auto": "Add a vehicle",
  "Esim. BMW X3": "e.g. BMW X3",
  Lisää: "Add",
  Päivämäärä: "Date",
  "Mittarilukema (km)": "Odometer (km)",
  "Litrat (L)": "Volume (L)",
  "Hinta per litra (€)": "Price per litre (€)",
  "Tallenna tankkaus": "Save fill-up",
  Tankkaukset: "Fill-ups",
  "Ei tankkauksia valitulle autolle.": "No fill-ups for the selected vehicle.",
  "Tankkaukset – ": "Fill-ups – ",
  Pvm: "Date",
  "Mittari (km)": "Odometer (km)",
  "Ajo (km)": "Distance (km)",
  Litrat: "Litres",
  "Kustannus €": "Cost (€)",
  Poista: "Delete",
  "Yhteenveto – ": "Summary – ",
  "Ei vielä dataa. Lisää ensin tankkauksia.": "No data yet. Add a fill-up to get started.",
  "Ajetut kilometrit": "Distance travelled",
  "Tankattu yhteensä": "Total fuel",
  "Kulutettu rahaa": "Total cost",
  Keskikulutus: "Average consumption",
  "Ei vielä riittävästi dataa käyrää varten.": "Add more fill-ups to see the chart.",
  "Kulutus L/100km ajan suhteen": "Fuel consumption over time (L/100 km)",
  Tankkaustapahtumat: "Fill-up history",
  Kulutus: "Consumption",
  Esimerkkiauto: "Example vehicle",
  "Täytä tankki joka kerta, jotta kulutus lasketaan oikein.": "Fill the tank completely each time for accurate consumption figures.",
  "Tarkista päivämäärä. Se ei voi olla tulevaisuudessa.": "Enter a valid date no later than today.",
  "Tarkista mittarilukema, litrat ja hinta.": "Check the odometer, volume and price.",
  "Tällä autolla on jo sama mittarilukema.": "This vehicle already has a fill-up at this reading.",
  "Mittarilukema ei sovi valittuun päivämäärään.": "The reading is inconsistent with the dates of other fill-ups.",
};

function readLanguage() {
  const query = new URLSearchParams(location.search).get('lang')
  if (query === 'en' || query === 'fi') return query
  try {
    return localStorage.getItem('lang') === 'en' ? 'en' : 'fi'
  } catch {
    return 'fi'
  }
}

export const lang = readLanguage()
export const t = text => lang === 'en' ? english[text] ?? text : text
export const fuelCar = name => name === 'Esimerkkiauto' ? t(name) : name

document.documentElement.lang = lang
const button = document.querySelector('#lang')
const next = lang === 'fi' ? 'en' : 'fi'
button.textContent = next.toUpperCase()
button.lang = next
button.setAttribute('aria-label', next === 'en' ? 'Switch to English' : 'Vaihda suomeksi')
button.onclick = () => {
  const url = new URL(location.href)
  url.searchParams.set('lang', next)
  try {
    localStorage.setItem('lang', next)
  } catch {
    // The URL still carries the selected language.
  }
  location.replace(url.href)
}
