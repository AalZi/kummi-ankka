# 🦆 Kummiankka

Suomenkielinen "kummi"-palvelu, jossa voit **adoptoida ankan Thaimaasta** ja
hemmotella sitä paremmalla ruoalla, kuplavedellä, lampiviihteellä ja
räpylähieronnalla.

Sivusto on staattinen (HTML + CSS + vanilla JS) eikä vaadi mitään
buildausta tai palvelinta – kaikki kuvat ovat paikallisia tiedostoja,
joten sivu toimii myös ilman verkkoyhteyttä.

## Sivut

| Sivu | Sisältö |
|------|---------|
| `index.html` | Etusivu: hero, miten kummius toimii, esitellyt ankat, palvelut, kummien kuulumiset, UKK |
| `ankat.html` | Kaikki adoptoitavat kummiankat |
| `palvelut.html` | Hemmottelupalvelut ankalle |
| `kummiksi.html` | Kummisopimuksen yhteenveto ja vahvistus |

## Ominaisuudet

- **Adoptoi ankka** → sinusta tulee kummi (tallennetaan `localStorage`-koriin).
- **Hemmottelut** (premium-ruoka, kuplavesi, lampiviila, räpylähieronta,
  sulkaspa, aurinkolasit, uintivalmennus, synttärit, videopuhelu).
- Palveluita voi ostaa **vain, jos olet jo jonkin ankan kummi**.
- Kummikori-vetolaatikko, määrien muokkaus ja kummisopimuksen vahvistus.

## Ankkojen kuvat

Ankkojen valokuvamaiset kuvat (`assets/photos/*.webp`) on generoitu
paikallisella tekoälyllä (ComfyUI + Z-Image Turbo) ja pakattu WebP-muotoon:
ankkakortit 640×640, etusivun hero 1200×686 ja palvelusivun banneri 1440×600.

Logo (`assets/logo.svg`) ja vanhat SVG-kuvitukset (`assets/duck-*.svg`,
`assets/hero.svg`, generoitu skriptillä `assets/gen_ducks.py`) ovat yhä
kansiossa `assets/`, mutta sivut käyttävät nyt valokuvia.

## Käyttö

Avaa `index.html` selaimessa, tai aja kevyt paikallinen palvelin:

```bash
python3 -m http.server 8000
# avaa http://localhost:8000
```

> Demo-sivusto: maksuja ei veloiteta oikeasti. 💛
