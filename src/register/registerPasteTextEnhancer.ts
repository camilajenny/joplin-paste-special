import joplin from 'api';
import { MenuItemLocation } from 'api/types';
import enhancePastedText from '../paste/pasteTextEnhancer';
import pasteTextEnhancer from "../paste/pasteTextEnhancer";

export default async function registerPasteTextEnhancer() : Promise<void> {
	// Respective command for main button
	await joplin.commands.register({
		name: 'pasteURLSpecial',
		label: 'Paste URL special',
		execute: async () => {
			let url: string = await (joplin as any).clipboard.readText();

			// if clipboard data, not found
			if(!url?.length)
				return;

			const pasteCsvAsTable = await pasteTextEnhancer(url, true);
			await joplin.commands.execute("insertText", pasteCsvAsTable);
			await joplin.commands.execute('editor.focus');
		}
	});

	// For creating menu items under Edit Menubar item and Folder Context menu.
	await joplin.views.menus.create('pasteSpecial', 'Paste Special', [
		{
			label: "Paste URL special",
			commandName: "pasteURLSpecial",
			accelerator: 'Ctrl+Alt+V'
		}
	], MenuItemLocation.Edit);
}
