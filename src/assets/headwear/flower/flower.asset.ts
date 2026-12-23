DefineAsset({
	name: 'Flower',
	size: 'small',
	graphics: 'graphics.json',
	colorization: {
		flower: {
			name: 'Flower',
			default: '#FFD1D6',
		},
	},
	roomDeployment: {
		autoDeployRelativePosition: [-100, -1, 0],
	},
	// size:190, y:192, centered
	preview: 'preview.png',
	attributes: {
		provides: [
			'Clothing',
			'Accessory',
			'Headgear',
		],
	},
	modules: {
		position: {
			type: 'typed',
			name: 'Position',
			variants: [
				{
					id: 'Right',
					name: 'Right',
					default: true,
				},
				{
					id: 'left',
					name: 'Left',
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
				source: 'https://www.flickr.com/photos/bellafaye8/8540085243/',
				copyrightHolder: 'Faylyne',
				editedBy: 'ClaudiaMia',
				license: 'CC BY',
			},
		],
	},
});
