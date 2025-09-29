# blog-widget

Un widget de blog réutilisable construit avec React et Webpack.

## Installation

```bash
npm install
```

## Construction

```bash
npm run build
```

## Utilisation

Incluez `dist/widget.js` dans votre page HTML et initialisez le widget :

```html
<div id="mon-widget"></div>
<script src="./dist/widget.js"></script>
<script>
	const widget = ChakraWidget.init({
		containerId: 'mon-widget',
		title: 'Widget Avancé',
		showAnimation: true,
		// Toute autre propriété personnalisée
	});

	// Mise à jour dynamique
	widget.update({ title: 'Nouveau Titre' });

	// Destruction
	widget.destroy();
</script>
```

## Développement

- Le code source se trouve dans le dossier `src/`.
- Le fichier d'entrée principal est `src/index.js`.
- Le composant principal est `src/WidgetComponent.jsx`.

## Exemple

Voir `example.html` pour un exemple d'intégration.