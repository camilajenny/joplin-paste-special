import joplin from 'api';
import registerPasteTextEnhancer from './register/registerPasteTextEnhancer'

joplin.plugins.register({
	onStart: async function() {
		// Register the menu items
		await registerPasteTextEnhancer();
	},
});
