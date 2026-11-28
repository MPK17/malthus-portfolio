# Malthus Nana — Portfolio professionnel

Portfolio personnel bilingue FR/EN, réalisé avec Next.js, React, TypeScript et CSS. Le contenu a été aligné sur les CV français et anglais fournis.

## Démarrer en local

Prérequis : Node.js 20.9 ou supérieur.

```bash
npm install
npm run dev
```

Ouvrir http://localhost:3000 (redirection vers `/fr`).

## Éléments à finaliser avant publication

1. Remplacer le portrait illustratif par une photo professionnelle : déposer le fichier dans `public/images/portrait.jpg`, puis remplacer le bloc `.portrait-placeholder` dans `src/components/Portfolio.tsx` par une image pointant vers `/images/portrait.jpg`.
2. Les CV fournis sont déjà intégrés dans `public/documents/cv-fr.pdf` et `public/documents/cv-en.pdf`.
3. L'adresse e-mail publique est `malthusnana30@gmail.com` et le lien LinkedIn est `https://www.linkedin.com/in/malthusnana/`.
4. Ajouter un profil GitHub si tu souhaites l'afficher ; aucun lien GitHub n'a été fourni, donc il n'est pas affiché.
5. Vérifier les intitulés, dates et organismes de certifications avant diffusion. Le contenu actuel reprend les informations des CV transmis.
6. Compléter ou retirer la description du stage Bocom si tu souhaites détailler les missions exactes.
7. Les projets sont explicitement présentés comme des projets à réaliser ou des études de cas à documenter, et non comme des réalisations déjà terminées.

## Structure

- `src/app/[locale]/page.tsx` : pages FR et EN (`/fr`, `/en`)
- `src/content/site.ts` : textes et données bilingues
- `src/components/Portfolio.tsx` : composants et sections
- `src/app/globals.css` : identité visuelle responsive
- `public/images/` : portrait
- `public/documents/` : CV PDF FR et EN

## Déploiement Vercel

1. Créer un dépôt GitHub et y pousser ce projet.
2. Importer le dépôt dans Vercel.
3. Déployer avec les paramètres Next.js par défaut.
4. Ajouter `malthusnana.com` dans les paramètres Domains de Vercel.
5. Configurer les enregistrements DNS indiqués par Vercel chez le registrar.
6. Vérifier HTTPS, les deux langues, les téléchargements de CV et les liens avant diffusion.

## Confidentialité

Ne pas publier d'informations internes Capgemini/Norsys, de noms de serveurs, d'adresses IP, de scripts internes ou de captures d'écran issues d'environnements de production. Les descriptions d'expérience restent générales afin de respecter la confidentialité des clients et employeurs.
