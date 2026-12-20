ServerEvents.recipes(event => 
	{
		// Coal Pieces to Coal recipe
            event.remove({ id: 'create_dd:compacting/coal'})
			event.custom({
				type: 'create:compacting',
				ingredients: [
					{
						item: "create_dd:coal_piece",
					},
					{
						item: "create_dd:coal_piece",
					},
					{
						item: "create_dd:coal_piece",
					},
					{
						item: "create_dd:coal_piece",
					},
					{
						item: "create_dd:coal_piece",
					},
					{
						item: "create_dd:coal_piece",
					},
					{
						item: "create_dd:coal_piece",
					},
					{
						item: "create_dd:coal_piece",
					},
					{
						item: "create_dd:coal_piece",
					}
				],
				results: [
					{
						item: "minecraft:coal",
					},
				],
			}).id('create_dd:compacting/coal')
    }
)