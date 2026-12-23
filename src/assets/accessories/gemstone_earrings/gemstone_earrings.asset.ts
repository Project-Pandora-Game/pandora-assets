import { ItemInteractionType } from 'pandora-common';

DefineAsset({
	name: 'Gemstone Earrings',
	size: 'small',
	graphics: 'graphics.json',
	requireFreeHandsToUseDefault: true,
	colorization: {
		earring: {
			name: 'Earring',
			default: '#49E891',
		},
	},
	// size:150, y:309, centered
	preview: 'preview.png',
	attributes: {
		provides: [
			'Ear_item',
			'Ear_accessory',
			'Accessory',
			'Restraint',

		],
	},
	modules: {
		lock: {
			type: 'lockSlot',
			name: 'Lock',
			lockedProperties: {
				blockAddRemove: true,
				blockModules: ['type'],
			},
		},
		type: {
			type: 'typed',
			name: 'Gemstone Type',
			interactionType: ItemInteractionType.ADD_REMOVE,
			variants: [
				{
					id: 'round',
					name: 'Round',
					default: true,
				},
				{
					id: 'lozenge',
					name: 'Lozenge',
				},
			],
		},
		placement: {
			type: 'typed',
			name: 'Earing Visibility',
			variants: [
				{
					id: 'under',
					name: 'Under front hair',
					default: true,
				},
				{
					id: 'over',
					name: 'Above front hair',
				},
			],
		},
	},
	ownership: {
		responsibleContributor: 'ClaudiaMia <99583892+ClaudiaMia@users.noreply.github.com>',
		credits: ['ClaudiaMia'],
		modificationPolicy: `Fixes and New uses, otherwise ask`,
		reusePolicy: 'Ask first',
		licensing: [
			{
				part: 'used 3D model',
				source: 'https://skfb.ly/oPCBt',
				copyrightHolder: 'Arthur.Zaharchuk',
				editedBy: 'ClaudiaMia',
				license: 'CC BY',
			},
			{
				part: 'images',
				source: 'Self-Made',
				copyrightHolder: 'ClaudiaMia',
				editedBy: 'ClaudiaMia',
				license: 'Pandora-Use-Only-v1-or-later',
			},
		],
	},
});
