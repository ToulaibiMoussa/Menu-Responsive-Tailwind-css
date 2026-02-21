---
description: comment configurer Tailwind CSS v4 dans un nouveau projet
---

# Guide de Configuration Tailwind CSS v4

Voici les étapes à suivre pour configurer rapidement Tailwind CSS v4 dans votre prochain projet.

## 1. Initialiser le projet

Ouvrez votre terminal dans le dossier de votre projet et exécutez :

```powershell
npm init -y
```

## 2. Installer Tailwind CSS v4

Installez Tailwind et son interface en ligne de commande (CLI) :

```powershell
npm install tailwindcss @tailwindcss/cli
```

## 3. Créer le fichier CSS source

Créez un dossier `src` et un fichier `input.css` à l'intérieur :

```css
/* src/input.css */
@import "tailwindcss";
```

> [!NOTE]
> Avec Tailwind v4, vous n'avez plus besoin des fichiers de configuration complexes (`tailwind.config.js`) par défaut, car elle détecte automatiquement vos fichiers HTML.

## 4. Configurer les scripts de build

Ajoutez ces scripts dans votre fichier `package.json` :

```json
"scripts": {
  "dev": "tailwindcss -i ./src/input.css -o ./public/output.css --watch",
  "build": "tailwindcss -i ./src/input.css -o ./public/output.css"
}
```

## 5. Utiliser Tailwind dans votre HTML

Créez votre fichier `index.html` (par exemple dans le dossier `public`) et liez le fichier `output.css` généré :

```html
<!DOCTYPE html>
<html>
  <head>
    <link href="./output.css" rel="stylesheet" />
  </head>
  <body
    class="bg-blue-500 text-white flex items-center justify-center h-screen"
  >
    <h1 class="text-3xl font-bold">Hello Tailwind v4!</h1>
  </body>
</html>
```

## 6. Lancer le développement

Pour compiler votre CSS automatiquement à chaque modification :

```powershell
npm run dev
```
