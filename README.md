# 🦆 Kummiankka

Suomenkielinen "kummi"-palvelu, jossa voit **adoptoida ankan Thaimaasta** ja
hemmotella sitä paremmalla ruoalla, kuplavedellä, lampiviihteellä ja
räpylähieronnalla.

Sivusto on staattinen (HTML + CSS + vanilla JS) eikä vaadi mitään
buildausta tai palvelinta – kaikki kuvat ovat paikallisia SVG-kuvituksia,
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

Kuvat ovat käsintehtyjä SVG-kuvituksia kansiossa `assets/`. Ne luodaan
skriptillä:

```bash
python3 assets/gen_ducks.py
```

## Käyttö

Avaa `index.html` selaimessa, tai aja kevyt paikallinen palvelin:

```bash
python3 -m http.server 8000
# avaa http://localhost:8000
```

> Demo-sivusto: maksuja ei veloiteta oikeasti. 💛
