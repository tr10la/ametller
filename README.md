# Web multilingüe estàtica amb una URL per idioma

Web d'una casa de lloguer a Ordis (Alt Empordà). El codi és aquí perquè
resol un problema que té gairebé tot web petit multilingüe fet sense
framework, i la solució no és òbvia.

## El problema

La manera habitual de fer multilingüe un web estàtic és tenir una sola
pàgina i un diccionari en JavaScript que substitueix els textos quan el
visitant clica CA / ES / EN / FR.

Per a una persona funciona. Per a un rastrejador, no.

Google, Bing i els rastrejadors dels assistents d'IA llegeixen l'HTML que
arriba del servidor. Si la traducció la fa el navegador després de carregar,
el que indexen és **l'idioma per defecte, sempre**. Les altres versions no
existeixen per a ells. I si a sobre els `hreflang` apunten tots a la mateixa
adreça, com passava aquí, el senyal encara és pitjor: li estàs dient a Google
que quatre idiomes viuen a la mateixa URL, cosa que no vol dir res.

El símptoma és fàcil de veure i fàcil de passar per alt: el web es veu
perfectament en anglès al navegador, i en canvi a Search Console no hi ha
ni una sola pàgina en anglès indexada.

## Com comprovar-ho

En qualsevol web amb aquest problema, el títol torna en l'idioma per defecte
encara que demanis la versió traduïda. Aquí ja no:

```bash
for L in "" es/ en/ fr/; do
  printf "%-4s " "${L:-ca/}"
  curl -s "https://ametlleremporda.com/${L}" | grep -o '<title>[^<]*' | cut -c8-
done
```

Surten quatre títols diferents. Això és el que llegeix un rastrejador,
sense executar gens de JavaScript.

Per veure el contrari, prova-ho amb un web que tradueixi només per JS: els
quatre títols seran idèntics.

## Com està fet

L'arrel del repositori és el **codi font**, en català:

```
index.html  la-casa.html  lentorn.html
ubicacio.html  contacte.html  reservar.html
translations.js   ← diccionari dels 4 idiomes
styles.css  lightbox.js  uploads/
```

Els directoris `es/`, `en/` i `fr/` són **el resultat**: els mateixos sis
fitxers amb el text ja escrit a dins, no substituït en temps d'execució.

Cada pàgina generada porta:

- `<html lang="xx">` correcte
- `<title>` i `<meta description>` traduïts
- cinc `hreflang` que apunten a quatre adreces **diferents**
- `canonical` propi
- el JSON-LD de `FAQPage` en el seu idioma
- el selector d'idioma com a enllaços reals (`<a href="/en/">`), no botons de JavaScript

El `sitemap.xml` llista les 24 adreces (6 pàgines × 4 idiomes) amb les
anotacions `hreflang` creuades.

## El generador

**Encara no és al repositori.** Les versions traduïdes es van construir amb
un script que renderitzava cada pàgina amb el JavaScript del propi web i en
desava l'HTML resultant, en comptes de reimplementar la lògica de traducció
en un altre llenguatge i arriscar-se a diferències subtils entre el que veu
una persona i el que veu un rastrejador.

Aquell script es va perdre. Mentrestant, `es/`, `en/` i `fr/` es mantenen
a mà, cosa que vol dir que **un canvi al text català no es propaga sol**.
Tornar a tenir el generador al repositori és la feina pendent més important.

Si toques un text en català, recorda tocar-lo també als tres directoris.

## Publicació

Hostatjat a Netlify com a fitxers estàtics, sense passos de compilació.
`_redirects` s'encarrega de dues coses: enviar `www` cap al domini sense
`www`, i `/index.html` cap a `/`, perquè la portada no existeixi en dues
adreces alhora.

## Llicència

El **codi** (HTML, CSS, JavaScript, configuració) és MIT. Vegeu
[LICENSE](LICENSE).

Les **fotografies i els textos de la casa** no entren a la llicència MIT:
són propietat d'Isaac Triola i no es poden reutilitzar. Si vols aprofitar
l'estructura, canvia el contingut de `uploads/` i els textos de
`translations.js`.

## Avís

Els identificadors dels calendaris iCal de Booking i Airbnb són dins de
`reservar.html`, perquè és el navegador del visitant qui els consulta. En un
web estàtic, qualsevol clau que faci servir el navegador és pública per
definició; no és una filtració del repositori. La solució és moure aquestes
crides a una funció de servidor, i està pendent.
