DefineAsset({
	name: 'Pirate Tricorne',
	size: 'medium',
	graphics: 'graphics.json',
	colorization: {
		base: {
			name: 'Base',
			default: '#2E2E2EFF',
			minAlpha: 0,
		},
		pins: {
			name: 'Pins',
			default: '#C7C7C7FF',
			minAlpha: 0,
		},
		skull: {
			name: 'Skull',
			default: '#FFFFFFFF',
			minAlpha: 0,
		},
		bones: {
			name: 'Bones',
			default: '#FFFFFFFF',
			minAlpha: 0,
		},
	},
	roomDeployment: {
		autoDeployRelativePosition: [-200, -1, 0],
	},
	// size:286, y:109, centered
	preview: 'preview.png',
	attributes: {
		provides: [
			'Clothing',
			'Headgear',
		],
	},
	modules: {
		wearingStyle: {
			type: 'typed',
			name: 'Wearing Style',
			variants: [
				{
					id: 'lower',
					name: 'Lower',
					default: true,
				},
				{
					id: 'higher',
					name: 'Higher',
				},
			],
		},
		material: {
			type: 'typed',
			name: 'Base Material',
			variants: [
				{
					id: 'textured',
					name: 'Textured',
					default: true,
				},
				{
					id: 'smooth',
					name: 'Smooth',
				},
			],
		},
		skullMaterial: {
			type: 'typed',
			name: 'Skull Material',
			variants: [
				{
					id: 'matte',
					name: 'Matte',
					default: true,
				},
				{
					id: 'gleaming',
					name: 'Gleaming',
				},
			],
		},
		hair: {
			type: 'typed',
			name: 'Hide Hair',
			variants: [
				{
					id: 'no',
					name: 'No',
					default: true,
				},
				{
					id: 'yes',
					name: 'Hide extra/side hair extensions',
					properties: {
						attributes: {
							hides: [
								'Hair_extension',
							],
						},
					},
				},
			],
		},
	},
	ownership: {
		responsibleContributor: 'Nikky90506 <122885812+Nikky90506@users.noreply.github.com>',
		credits: ['Nikky'],
		modificationPolicy: 'Fixes and New uses, otherwise ask',
		reusePolicy: 'Ask first',
		licensing: [
			{
				part: 'images',
				source: 'Self-Made',
				copyrightHolder: 'Nikky',
				editedBy: 'Nikky',
				license: 'Pandora-Use-Only-v1-or-later',
			},
			{
				part: 'Base priate hat model',
				source: 'https://skfb.ly/oMLUv',
				copyrightHolder: 'watermelonjustice',
				editedBy: 'Nikky',
				license: 'CC BY',
			},
		],
	},
});
