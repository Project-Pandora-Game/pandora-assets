DefineRoomDeviceAsset({
	name: 'Chain-link Fence',
	size: 'huge',
	colorization: {
		fence: {
			name: 'Fence',
			default: '#ccccccff',
		},
	},
	staticAttributes: ['Floor'],
	preview: 'fence_preview.png',
	slots: {},
	modules: {
		bars: {
			type: 'typed',
			name: 'Bars',
			staticConfig: { slotName: null },
			variants: [
				{
					id: 'both',
					name: 'Both',
					default: true,
				},
				{
					id: 'top',
					name: 'Top',
				},
				{
					id: 'bottom',
					name: 'Bottom',
				},
				{
					id: 'none',
					name: 'None',
				},
			],
		},
	},
	pivot: {
		x: 801,
		y: 800,
	},
	graphics: 'roomDeviceGraphics.json',
	ownership: {
		responsibleContributor: 'DoppelChest1 <doppelchest@op.pl>',
		credits: ['DoppelChest'],
		modificationPolicy: `Fixes and New uses, otherwise ask`,
		reusePolicy: 'Ask first',
		licensing: [
			{
				part: 'images',
				source: 'Self-Made',
				copyrightHolder: 'DoppelChest',
				editedBy: 'DoppelChest',
				license: 'Pandora-Use-Only-v1-or-later',
			},
		],
	},
});
