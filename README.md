# Portfolio – Lucas Requena

Mon portfolio d'étudiant en 3e année de BUT Informatique : présentation, tour d'expérience, projets, compétences, CV et contact.

**En ligne : [luluddof.github.io/lucas-requena](https://luluddof.github.io/lucas-requena/)**

## Choix techniques

- **Codé à la main** en HTML, CSS et JavaScript, sans framework ni dépendance : la page entière pèse moins de 300 Ko, images comprises.
- **Responsive** et **accessible** : navigation au clavier, lien d'évitement, contrastes vérifiés dans les deux thèmes, cibles tactiles de 44 px.
- **Thème clair / sombre**, selon la préférence du système ou au choix du visiteur.
- **Fonctionne sans JavaScript** : la tour d'expérience utilise des éléments `<details>` natifs, le script ne fait qu'ajouter l'animation.
- **Mêmes couleurs que mon CV** (prune `#542344`), pour que le site et le CV se ressemblent.
- Hébergé sur **GitHub Pages**.

## Structure

```
index.html      La page : accueil, à propos, tour d'expérience, projets, compétences, contact
css/style.css   Les styles (couleurs en variables sur :root)
js/main.js      Menu mobile, lien actif, thème, animation de la tour, formulaire
assets/img/     Photo et captures d'écran (WebP)
assets/cv/      Le CV en PDF
cv/cv.html      La source du CV, imprimée en PDF avec Chrome
```

## Lancer en local

```
python -m http.server 8000
```

puis ouvrir http://localhost:8000.

## Régénérer le CV

```
"C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --no-pdf-header-footer --print-to-pdf="assets\cv\CV-Lucas-Requena.pdf" cv\cv.html
```
