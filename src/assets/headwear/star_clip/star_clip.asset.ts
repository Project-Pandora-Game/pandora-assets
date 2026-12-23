DefineAsset({
	name: 'Star Clip',
	size: 'small',
	graphics: 'graphics.json',
	colorization: {
		star: {
			name: 'Star',
			default: '#f7e649',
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
				part: 'used 3D model',
				source: 'https://skfb.ly/oqBBw',
				copyrightHolder: 'AnshiNoWara',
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
