import React from 'react';
import { createRoot } from 'react-dom/client';
import { ChakraProvider, extendTheme } from '@chakra-ui/react';
import WidgetComponent from './WidgetComponent';
import './styles.css';

// Thème personnalisé avec les couleurs et polices spécifiées
const theme = extendTheme({
	fonts: {
		heading: "'Allura', cursive",
		body: "'Inter', sans-serif",
	},
	colors: {
		brand: {
			primary: '#1c4b42',
			secondary: '#353535',
			light: '#edf4f3',
			white: '#FFFFFF',
		},
	},
	styles: {
		global: {
			body: {
				fontFamily: "'Inter', sans-serif",
				margin: 0,
				padding: 0,
			},
		},
	},
});

// Fonction d'initialisation du widget
export const init = (config = {}) => {
	const { containerId = 'chakra-widget-container', ...otherConfig } = config;
  
	// Chercher le conteneur
	const container = document.getElementById(containerId);
	if (!container) {
		console.error(`Container with id "${containerId}" not found`);
		return;
	}

	// Créer le root React
	const root = createRoot(container);
  
	// Render le widget avec Chakra UI Provider
	root.render(
		React.createElement(ChakraProvider, { theme }, 
			React.createElement(WidgetComponent, otherConfig)
		)
	);
  
	return {
		destroy: () => root.unmount(),
		update: (newConfig) => {
			root.render(
				React.createElement(ChakraProvider, { theme }, 
					React.createElement(WidgetComponent, { ...otherConfig, ...newConfig })
				)
			);
		}
	};
};

// Export par défaut pour compatibilité
export default { init };
