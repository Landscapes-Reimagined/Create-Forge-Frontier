ServerEvents.tags('item', event => 
    {
        event.remove('create_enchantment_industry:ink_ingredient',
            "minecraft:black_dye"
        )
        // Create Resource Stone
            event.add('create:resource_stones',[
                "create:asurine",
                "create:veridium",
                "create:crimsite",
                "create:ochrum",
                "create:scorchia",
                "create:scoria",
                "create_dd:potassic",
                "forge_frontier:verdantine",
                "forge_frontier:glacium",
                "minecraft:ancient_debris",
                "forge_frontier:resonite",
                "forge_frontier:aubrum",
                "forge_frontier:stellaris",
                "forge_frontier:pyroclast",
                "forge_frontier:frostite",
                "endelurgy:noxrock",
                "unusualend:gneiss",
                "endelurgy:endritus",
                "forge_frontier:pearlyte",
                "forge_frontier:amberlite",
                "forge_frontier:guanite",
                "forge_frontier:neodymrium",
                "forge_frontier:azurnium",
                "forge_frontier:uraniumnite",
                "forge_frontier:sulphite",
                "create_ethium:lost_debris"
            ])
        // Rare Package Tag
            event.add('create:packages/rare',
                ['create:rare_creeper_package', 'create:rare_darcy_package', 'create:rare_evan_package', 'create:rare_jinx_package', 'create:rare_kryppers_package', 'create:rare_simi_package', 'create:rare_starlotte_package', 'create:rare_thunder_package', 'create:rare_vector_package', 'createmetallurgy:restingphantom_transfer_ladle', 'createmetallurgy:the_cooler_transfer_ladle', 'createqol:rare_iglee_package', 'createqol:rare_furti_package', 'createqol:rare_delta_package', "create_dragons_plus:rare_blaze_pacakge", "create_dragons_plus:rare_marble_gate_pacakge", 'fluidlogistics:rare_pig_package', 'fluidlogistics:rare_fox_package', 'deployer:rare_liukrast_package', 'deployer:rare_swzo_package']
            )
        // Removes Infinity Ham for Relic Tags
            event.remove( 'rarcompat:mimic_loot', 'relics:infinity_ham' )
            event.remove( 'rarcompat:mimificable', 'relics:infinity_ham' )
            
        // Remove Excess Curios Tag
            event.remove('curios:curio', [
                    "universalgrid:wireless_universal_grid",
                    "universalgrid:creative_wireless_universal_grid",
                    "refinedstorage:wireless_grid",
                    "refinedstorage:creative_wireless_grid",
                    "refinedstorage:wireless_fluid_grid",
                    "refinedstorage:creative_wireless_fluid_grid",
                    "refinedstorage:wireless_crafting_monitor",
                    "refinedstorage:creative_wireless_crafting_monitor",
                    "refinedstorageaddons:wireless_crafting_grid",
                    "refinedstorageaddons:creative_wireless_crafting_grid"
                 ])

        // Remove Excess Curios Belt Tag
            event.remove('curios:belt', "toms_storage:ts.adv_wireless_terminal")

        // Black Steel Sword tag
            event.add('forge:tools/swords/black_steel', 'cataclysm:black_steel_sword')

        // Black Steel Block tag
            event.add('forge:storage_blocks/black_steel', 'cataclysm:black_steel_block')
            
        // Chipped Tables
            event.add('forge_frontier:chipped_tables',[
                "chipped:botanist_workbench",
                "chipped:glassblower",
                "chipped:carpenters_table",
                "chipped:loom_table",
                "chipped:mason_table",
                "chipped:alchemy_bench",
                "chipped:tinkering_table"
            ])
        // Construction Wands
            event.add('forge_frontier:construction_wands', [
                "constructionwand:stone_wand",
                "constructionwand:iron_wand",
                "constructionwand:diamond_wand",
                "constructionwand:infinity_wand"
            ])

        // Building Gadgets
            event.add('forge_frontier:building_gadgets',[
                "buildinggadgets2:gadget_building",
                "buildinggadgets2:gadget_exchanging",
                "buildinggadgets2:gadget_copy_paste",
                "buildinggadgets2:gadget_cut_paste",
                "buildinggadgets2:gadget_destruction"
            ])
           
        // Brass Chunk Loader Tag
            event.add('forge_frontier:chunk_loader/brass', [
                'create_power_loader:brass_chunk_loader',
                'create_power_loader:empty_brass_chunk_loader'
            ])
        // Mini Dimension Tag
            event.add('forge_frontier:mini_dimension',[
                'hyperbox:hyperbox',
                'compactmachines:machine_maximum'
            ])

        // Steel Block
            event.add('forge:storage_blocks/steel', [
                'ad_astra:steel_block',
                'create_dd:steel_block'
            ])

        // Pipe Connector Placeable Tag
            event.add('pipe_connector:placeable_items', [
                'create_new_age:heat_pipe',
                'ad_astra:desh_fluid_pipe',
                'ad_astra:ostrum_fluid_pipe',
                'ad_astra:fluid_pipe_duct',
                'copycats:copycat_fluid_pipe'
            ])

        // Forge Wrench Tags
            event.add('forge:wrenches', [
                'prettypipes:wrench',
                "refinedstorage:wrench"

            ])
            event.add('forge:tools/wrench', [
                'prettypipes:wrench',
                "refinedstorage:wrench"
            ])

        // Ender Chest Tag
            event.add('forge_frontier:chests/ender', [
                'minecraft:ender_chest',
                'enderchests:ender_pouch'
            ])
            
        // Apotheosis Gem Tag
            event.add('forge_frontier:apotheosis/gem', 'apotheosis:gem')
        // Powah Battery Tag
            event.add('curios:batterys',[
                'powah:battery_starter',
                'powah:battery_basic',
                'powah:battery_hardened',
                'powah:battery_blazing',
                'powah:battery_niotic',
                'powah:battery_spirited',
                'powah:battery_nitro'
            ])

        // Removes Curios Tag
            event.remove('curios:curio',[
                'powah:battery_starter',
                'powah:battery_basic',
                'powah:battery_hardened',
                'powah:battery_blazing',
                'powah:battery_niotic',
                'powah:battery_spirited',
                'powah:battery_nitro'
            ])

        // Adds Missing Tag for Trim Recipes
            event.add("forge:polished_diamond", "minecraft:diamond")

        // Neodymium Ingot Tag
            event.add("forge_frontier:ingot/neodymium", [
                'alexscaves:azure_neodymium_ingot',
                'alexscaves:scarlet_neodymium_ingot'
            ])

        // Sophisticated Storage Tier Tags
            // Chests
                // Basic
                    event.add("forge_frontier:sophisticated_chest_tier_0", 'sophisticatedstorage:chest')
                // Copper
                    event.add("forge_frontier:sophisticated_chest_tier_1", 'sophisticatedstorage:copper_chest')
                // Iron
                    event.add("forge_frontier:sophisticated_chest_tier_2", 'sophisticatedstorage:iron_chest')
                // Gold
                    event.add("forge_frontier:sophisticated_chest_tier_3", 'sophisticatedstorage:gold_chest')
                // Diamond
                    event.add("forge_frontier:sophisticated_chest_tier_4", 'sophisticatedstorage:diamond_chest')
                // Netherite
                    event.add("forge_frontier:sophisticated_chest_tier_5", 'sophisticatedstorage:netherite_chest')

            // Barrels
                // Basic
                    event.add("forge_frontier:sophisticated_barrels_tier_0", 'sophisticatedstorage:barrel')
                // Copper
                    event.add("forge_frontier:sophisticated_barrels_tier_1", 'sophisticatedstorage:copper_barrel')
                // Iron
                    event.add("forge_frontier:sophisticated_barrels_tier_2", 'sophisticatedstorage:iron_barrel')
                // Gold
                    event.add("forge_frontier:sophisticated_barrels_tier_3", 'sophisticatedstorage:gold_barrel')
                // Diamond
                    event.add("forge_frontier:sophisticated_barrels_tier_4", 'sophisticatedstorage:diamond_barrel')
                // Netherite
                    event.add("forge_frontier:sophisticated_barrels_tier_5", 'sophisticatedstorage:netherite_barrel')

            // Barrels: Limited 1
                // Basic
                    event.add("forge_frontier:sophisticated_limited_barrels_1_tier_0", 'sophisticatedstorage:limited_barrel_1')
                // Copper
                    event.add("forge_frontier:sophisticated_limited_barrels_1_tier_1", 'sophisticatedstorage:limited_copper_barrel_1')
                // Iron
                    event.add("forge_frontier:sophisticated_limited_barrels_1_tier_2", 'sophisticatedstorage:limited_iron_barrel_1')
                // Gold
                    event.add("forge_frontier:sophisticated_limited_barrels_1_tier_3", 'sophisticatedstorage:limited_gold_barrel_1')
                // Diamond
                    event.add("forge_frontier:sophisticated_limited_barrels_1_tier_4", 'sophisticatedstorage:limited_diamond_barrel_1')
                // Netherite
                    event.add("forge_frontier:sophisticated_limited_barrels_1_tier_5", 'sophisticatedstorage:limited_netherite_barrel_1')

            // Barrels: Limited 2
                // Basic
                    event.add("forge_frontier:sophisticated_limited_barrels_2_tier_0", 'sophisticatedstorage:limited_barrel_2')
                // Copper
                    event.add("forge_frontier:sophisticated_limited_barrels_2_tier_1", 'sophisticatedstorage:limited_copper_barrel_2')
                // Iron
                    event.add("forge_frontier:sophisticated_limited_barrels_2_tier_2", 'sophisticatedstorage:limited_iron_barrel_2')
                    // Gold
                    event.add("forge_frontier:sophisticated_limited_barrels_2_tier_3", 'sophisticatedstorage:limited_gold_barrel_2')
                // Diamond
                    event.add("forge_frontier:sophisticated_limited_barrels_2_tier_4", 'sophisticatedstorage:limited_diamond_barrel_2')
                // Netherite
                    event.add("forge_frontier:sophisticated_limited_barrels_2_tier_5", 'sophisticatedstorage:limited_netherite_barrel_2')

            // Barrels: Limited 3
                // Basic
                    event.add("forge_frontier:sophisticated_limited_barrels_3_tier_0", 'sophisticatedstorage:limited_barrel_3')
                // Copper
                    event.add("forge_frontier:sophisticated_limited_barrels_3_tier_1", 'sophisticatedstorage:limited_copper_barrel_3')
                // Iron
                    event.add("forge_frontier:sophisticated_limited_barrels_3_tier_2", 'sophisticatedstorage:limited_iron_barrel_3')
                // Gold
                    event.add("forge_frontier:sophisticated_limited_barrels_3_tier_3", 'sophisticatedstorage:limited_gold_barrel_3')
                // Diamond
                    event.add("forge_frontier:sophisticated_limited_barrels_3_tier_4", 'sophisticatedstorage:limited_diamond_barrel_3')
                // Netherite
                    event.add("forge_frontier:sophisticated_limited_barrels_3_tier_5", 'sophisticatedstorage:limited_netherite_barrel_3')

            // Barrels: Limited 4
                // Basic
                    event.add("forge_frontier:sophisticated_limited_barrels_4_tier_0", 'sophisticatedstorage:limited_barrel_4')
                // Copper
                    event.add("forge_frontier:sophisticated_limited_barrels_4_tier_1", 'sophisticatedstorage:limited_copper_barrel_4')
                // Iron
                    event.add("forge_frontier:sophisticated_limited_barrels_4_tier_2", 'sophisticatedstorage:limited_iron_barrel_4')
                // Gold
                    event.add("forge_frontier:sophisticated_limited_barrels_4_tier_3", 'sophisticatedstorage:limited_gold_barrel_4')
                // Diamond
                    event.add("forge_frontier:sophisticated_limited_barrels_4_tier_4", 'sophisticatedstorage:limited_diamond_barrel_4')
                // Netherite
                    event.add("forge_frontier:sophisticated_limited_barrels_4_tier_5", 'sophisticatedstorage:limited_netherite_barrel_4')        

            // Shulker Boxes
                // Basic
                    event.add("forge_frontier:sophisticated_shulker_box_tier_0", 'sophisticatedstorage:shulker_box')
                // Copper
                    event.add("forge_frontier:sophisticated_shulker_box_tier_1", 'sophisticatedstorage:copper_shulker_box')
                // Iron
                    event.add("forge_frontier:sophisticated_shulker_box_tier_2", 'sophisticatedstorage:iron_shulker_box')
                // Gold
                    event.add("forge_frontier:sophisticated_shulker_box_tier_3", 'sophisticatedstorage:gold_shulker_box')
                // Diamond
                    event.add("forge_frontier:sophisticated_shulker_box_tier_4", 'sophisticatedstorage:diamond_shulker_box')
                // Netherite
                    event.add("forge_frontier:sophisticated_shulker_box_tier_5", 'sophisticatedstorage:netherite_shulker_box')

            // Backpacks
                // Basic
                    event.add("forge_frontier:sophisticated_backpacks_tier_0", 'sophisticatedbackpacks:backpack')
                // Copper
                    event.add("forge_frontier:sophisticated_backpacks_tier_1", 'sophisticatedstorage:copper_backpack')
                // Iron
                    event.add("forge_frontier:sophisticated_backpacks_tier_2", 'sophisticatedstorage:iron_backpack')
                // Gold
                    event.add("forge_frontier:sophisticated_backpacks_tier_3", 'sophisticatedstorage:gold_backpack')
                // Diamond
                    event.add("forge_frontier:sophisticated_backpacks_tier_4", 'sophisticatedstorage:diamond_backpack')
                // Netherite
                    event.add("forge_frontier:sophisticated_backpacks_tier_5", 'sophisticatedstorage:netherite_backpack')

        // Adds Missing Tags to Tinker's Stone Armor
            event.add("forge:armor/helmet_plating", "tconstruct:helmet_plating_dummy")
            event.add("forge:armor/chestplate_plating","tconstruct:chestplate_plating_dummy")
            event.add("forge:armor/leggings_plating", "tconstruct:leggings_plating_dummy")
            event.add("forge:armor/boots_plating", "tconstruct:boots_plating_dummy")
        
        // Removes All Tag from Woopie Cushion
            event.remove("artifacts:slot/all", "artifacts:whoopee_cushion")

        // Adds Charm Tag to Woopie Cushion
            event.add("curios:charm", "artifacts:whoopee_cushion")

        // Radioactive Tag
            event.add("tact:radioactive_and_acid_resistant_armor", "#create_new_age:hazmat_suit")

        // Hazmat Protection Tag
            event.add("create_new_age:hazmat_suit",
                [
                    "#ad_astra:freeze_resistant_armor",
                    "alexscaves:hazmat_mask",
                    "alexscaves:hazmat_chestplate",
                    "alexscaves:hazmat_leggings",
                    "alexscaves:hazmat_boots"
                ])

        // Freeze Immune Equipment
            event.add("minecraft:freeze_immune_wearables", 
                [
                    "#ad_astra:freeze_resistant_armor",
                    '#tact:radioactive_and_acid_resistant_armor'
                ])

        // Netherite Casing Tag
            event.add("forge_frontier:netherite_casing_application",[
                "regions_unexplored:stripped_brimwood_log",
                "regions_unexplored:stripped_brimwood_wood",
                "regions_unexplored:stripped_cobalt_log",
                "regions_unexplored:stripped_cobalt_wood"
            ])


        // MCTB Revertable Workbench
            event.add("mctb:revertable_workbench","minecraft:crafting_table")

        // Create Additions Plant Tag
            event.add("createaddition:plants",[
                "quark:chorus_weeds",
                "quark:chorus_twist",
                "quark:glow_lichen_growth"
            ])

        // Held Over Head Tags
            event.add("ad_astra:held_over_head",[
                "ad_astra_rocketed:tier_5_rocket",
                "ad_astra_rocketed:tier_6_rocket",
                "ad_astra_rocketed:tier_7_rocket",
                "ad_astra_giselle_addon:lander_icon"
            ])

        // Filling Tank Tags
            event.add("create_sa:filling_tanks",[
                "create_sa:small_filling_tank",
                "create_sa:medium_filling_tank",
                "create_sa:large_filling_tank"
            ])

        // Fueling Tank Tags
            event.add("create_sa:fueling_tanks",[
                "create_sa:small_fueling_tank",
                "create_sa:medium_fueling_tank",
                "create_sa:large_fueling_tank"
            ])

        // Oxygen Cans
            event.add("ad_astra_gisselle_addon:oxygen_cans",[
                "ad_astra_giselle_addon:oxygen_can",
                "ad_astra_giselle_addon:netherite_oxygen_can"
            ])

        // Remove Flamingo Belt from Curios Slot
            event.remove("curios:belt", [
                "artifacts:helium_flamingo",
                "artifacts:obsidian_skull",
                "artifacts:antidote_vessel",
                "artifacts:crystal_heart",
            ])
        
        // Remove Flamingo Belt from Artifact Belt Slot
            event.remove("artifacts:slot/belt", [
                "artifacts:helium_flamingo",
                "artifacts:obsidian_skull",
                "artifacts:antidote_vessel",
                "artifacts:crystal_heart"
            ])

        // Adds New Charm Tag
            event.add("curios:charm",[
                "artifacts:obsidian_skull",
                "artifacts:antidote_vessel",
                "artifacts:crystal_heart"
            ])

        // Removed Goggle Head Tag
            event.remove("curios:head", "create:goggles")

        // Create Goggles Curios Tag
            event.add("curios:goggles", "create:goggles")

        // New Elytra Curios Tag
            event.add("curios:elytras", "#elytraslot:elytra")

        // New Curious Back Slot tag
            event.add("curios:back", [
                "create:copper_backtank",
                "create:nether_backtank",
                "createqol:shadow_radiance_chestplate",
                "creategoggles:chainmail_backtank",
                "creategoggles:diamond_backtank",
                "creategoggles:golden_backtank",
                "creategoggles:iron_backtank",
                "creategoggles:leather_backtank"
            ])

        // New Curious Terminals Tags
            event.add("curios:terminals",
                 [
                    "universalgrid:wireless_universal_grid",
                    "universalgrid:creative_wireless_universal_grid",
                    "refinedstorage:wireless_grid",
                    "refinedstorage:creative_wireless_grid",
                    "refinedstorage:wireless_fluid_grid",
                    "refinedstorage:creative_wireless_fluid_grid",
                    "refinedstorage:wireless_crafting_monitor",
                    "refinedstorage:creative_wireless_crafting_monitor",
                    "refinedstorageaddons:wireless_crafting_grid",
                    "refinedstorageaddons:creative_wireless_crafting_grid",
                    "toms_storage:ts.adv_wireless_terminal"
                 ])

        // AE Terminal Tags
            event.add("ae2:terminals", [
                "ae2:wireless_crafting_terminal",
                "ae2wtlib:wireless_pattern_encoding_terminal",
                "ae2wtlib:wireless_pattern_access_terminal",
                "ae2wtlib:wireless_universal_terminal",
                "expatternprovider:wireless_ex_pat"
            ])

        // Added Curios Rings Tag to Ring item tag items
            event.add("curios:rings", "#curios:ring")

        // New Curious Terminals Tags
            event.add("curios:terminals","#ae2:terminals")

        // New Curios Oxgyen Cans Tags
            event.add("curios:oxygen_cans", "#ad_astra_gisselle_addon:oxygen_cans")

        // New Curios Tank Tags
            event.add("curios:tanks",[
                "#create_sa:filling_tanks",
                "#create_sa:fueling_tanks",
                "create_sa:creative_filling_tank"
            ])
        
        // New Ring Tag
            event.add("curios:flight_ring", "balancedflight:ascended_flight_ring")

        // Remove Flight Ring from Charm Slot
            event.remove("curios:charm", "balancedflight:ascended_flight_ring")

        // Remove Old Curios Curio Tags
            event.remove("curios:curio", [
                "ae2:wireless_crafting_terminal",
                "ae2wtlib:wireless_pattern_encoding_terminal",
                "ae2wtlib:wireless_pattern_access_terminal",
                "ae2wtlib:wireless_universal_terminal",
                "expatternprovider:wireless_ex_pat",
                "ad_astra_giselle_addon:oxygen_can",
                "ad_astra_giselle_addon:netherite_oxygen_can",
            ])

        // Remove Old Curios Back Tags
            event.remove("curios:back", [
                "minecraft:elytra",
                "alexsmobs:tarantula_hawk_elytra",
                "deeperdarker:soul_elytra"
            ])

        // Removes Netherite Jetpack from Back and Head Curios
            event.remove("curios:back", "create_sa:netherite_jetpack_chestplate")
            event.remove("curios:head", "create_sa:netherite_jetpack_chestplate")
        
        // Adds Jetpacks to custom jetpack slot
            event.add("curios:jetpacks", "#create_sa:jetpack")

        // Create Stone Types
            const createStones = [
                "forge_frontier:amberlite",
                "forge_frontier:aubrum", 
                "forge_frontier:azurnium", 
                "forge_frontier:frostite",
                "forge_frontier:glacium", 
                "forge_frontier:guanite", 
                "forge_frontier:neodymrium", 
                "forge_frontier:pearlyte",
                "forge_frontier:pyroclast", 
                "forge_frontier:radiantite", 
                "forge_frontier:stellaris",
                "forge_frontier:sulphite", 
                "forge_frontier:verdantine", 
                "forge_frontier:uraniumnite",
                "create_dd:potassic", 
                "deeperdarker:sculk_grime",
                "minecraft:ancient_debris", 
                "forge_frontier:resonite",
                "endelurgy:noxrock",
                "endelurgy:endritus",
                "unusualend:gneiss",
            ];

            createStones.forEach(stone => {
                const stoneName = stone.split(":")[1]; // Extract the name part after the colon
                event.add(`create:stone_types/${stoneName}`, stone);
            });

        // Crafting Tables
            const craftingTables = [
                "alpha_crafting_table", 
                "baobab_crafting_table", 
                "blackwood_crafting_table", 
                "blue_bioshroom_crafting_table",
                "brimwood_crafting_table", 
                "cobalt_crafting_table", 
                "cypress_crafting_table", 
                "ru_dead_crafting_table",
                "eucalyptus_crafting_table", 
                "green_bioshroom_crafting_table", 
                "joshua_crafting_table", 
                "kapok_crafting_table",
                "larch_crafting_table", 
                "magnolia_crafting_table", 
                "maple_crafting_table", 
                "mauve_crafting_table",
                "ru_palm_crafting_table", 
                "pine_crafting_table", 
                "pink_bioshroom_crafting_table", 
                "ru_redwood_crafting_table",
                "ru_willow_crafting_table", 
                "yellow_bioshroom_crafting_table", 
                "socotra_crafting_table"
            ];

            craftingTables.forEach(table => event.add("mctb:revertable_workbench", `mctb:${table}`));

        // Small Cactus
            event.add("forge:small_cacti",[
                "creeperoverhaul:tiny_cactus",
                "regions_unexplored:barrel_cactus"
            ]);

        // Magnolia Logs
            event.add("regions_unexplored:magnolia_logs",[
                "regions_unexplored:magnolia_log",
                "regions_unexplored:stripped_magnolia_log",
                "regions_unexplored:magnolia_wood",
                "regions_unexplored:stripped_magnolia_wood"
            ]);

        // Lead Ore
            event.add("forge:ores/lead", "createnuclear:lead_ore")

        // Ad Astra Ores
            // Ice Shard Ore
                event.add("forge:ores/ice_shard", [
                    "ad_astra:moon_ice_shard_ore", 
                    "ad_astra:deepslate_ice_shard_ore",
                    "ad_astra:mars_ice_shard_ore",
                    "ad_astra:glacio_ice_shard_ore"
                ]);

            // Cheese Ore
                event.add("forge:ores/cheese", "ad_astra:moon_cheese_ore");
            
            // Desh Ore
                event.add("forge:ores/desh", [
                    "ad_astra:moon_desh_ore",
                    "ad_astra:deepslate_desh_ore"
                ]);

            // Ostrum Ore
                event.add("forge:ores/ostrum", [
                    "ad_astra:mars_ostrum_ore", 
                    "ad_astra:deepslate_ostrum_ore"
                ]);

            // Calorite Ore 
                event.add("forge:ores/calorite", [
                    "ad_astra:venus_calorite_ore", 
                    "ad_astra:deepslate_calorite_ore"
                ]);

        // Alex Caves Ores
            event.add("forge:ores/redstone", "alexscaves:guanostone_redstone_ore");
            event.add("forge:ores/coal", "alexscaves:coprolith_coal_ore");
            event.add("forge:ores/uranium", "alexscaves:radrock_uranium_ore");

        // Forge Templates/Smithing
            event.add("forge:templates/smithing", [
                "minecraft:netherite_upgrade_smithing_template", 
                "forge_frontier:netherite_iron_upgrade",
                "forge_frontier:netherite_gold_upgrade", 
                "forge_frontier:netherite_emerald_upgrade",
                "forge_frontier:netherite_diamond_upgrade", 
                "cataclysm:ignitium_upgrade_smithing_template", 
                "endreborn:mysterious_upgrade_template", 
                "endreborn:curious_upgrade_template", 
                "deeperdarker:warden_upgrade_smithing_template", 
                "create_additions_synthetics:gilded_upgrade", 
                "create_ethium:ethium_smithing_template", 
                "ae2:fluix_upgrade_smithing_template", 
                "cataclysm:cursium_upgrade_smithing_template",
                "unusualend:pearlescent_upgrade_smithing_template"
            ]);

        // Forge Energized Items
            event.add("forge:energized/items", [
                "create_new_age:overcharged_iron",
                "create_new_age:overcharged_golden_sheet",
                "create_new_age:overcharged_diamond",
                "create_new_age:overcharged_gold", 
                "create_new_age:overcharged_iron_sheet", 
                "forge_frontier:overcharged_netherite_ingot"
            ]);

        // Create Crushed Raw Materials
            const crushedMaterials = [
                "crushed_desh", 
                "crushed_ostrum", 
                "crushed_calorite", 
                "crushed_redstone", 
                "crushed_verdantine", 
                "crushed_glacium", 
                "crushed_debris", 
                "crushed_grime", 
                "crushed_aubrum",
                "crushed_pyroclast", 
                "crushed_frostite", 
                "crushed_stellaris", 
                "crushed_guanite", 
                "crushed_pearlyte", 
                "crushed_amberlite", 
                "crushed_azurnium", 
                "crushed_neodymrium",
                "crushed_uraniumnite", 
                "crushed_sulphite",
                "crushed_noxrock",
                "crushed_endritus",
                "crushed_gneiss",
                "crushed_resonite"
            ];

            crushedMaterials.forEach(material => event.add("create:crushed_raw_materials", `forge_frontier:${material}`));

        // Forge Frontier End Remastered Eye Pieces
            const eyePieces = [
                "pirate_arrow", 
                "pirate_crossbow", 
                "cannon_ball", 
                "soul_flame_staff", 
                "infernal_ingot", 
                "ras_solar_sword",
                "sun_disc", 
                "piglin_kings_crown", 
                "piglin_war_axe", 
                "piglin_totem", 
                "infernal_chisel", 
                "hellhounds_fang"
            ];

            eyePieces.forEach(piece => event.add("forge_frontier:end_remastered_eye_pieces", `forge_frontier:${piece}`));

        // Forge Frontier Molds
            const molds = [
                "upgrade_mold", 
                "axe_mold", 
                "boots_mold", 
                "block_mold", 
                "chestplate_mold", 
                "coal_mold", 
                "gem_mold",
                "head_mold", 
                "helmet_mold", 
                "hoe_mold", 
                "ingot_mold", 
                "leggings_mold", 
                "pickaxe_mold", 
                "shovel_mold",
                "skull_mold", 
                "sword_mold", 
                "mold_template"
            ];

            molds.forEach(mold => event.add("forge_frontier:mold_templates", `forge_frontier:${mold}`));

        // Connector Tag
            event.add("forge_frontier:connector", [
                "create_new_age:electrical_connector", 
                "createaddition:connector", 
                "createaddition:large_connector", 
                "tfgm:cable_connector"
            ]);

        // Create Casing
            event.add("create:casing", [
                "forge_frontier:forge_rocket_casing",
                "forge_frontier:steel_rocket_casing",
                "forge_frontier:desh_rocket_casing",
                "forge_frontier:ostrum_rocket_casing",
                "forge_frontier:calorite_rocket_casing",
                "forge_frontier:primal_magma_rocket_casing",
                "forge_frontier:enderite_rocket_casing",
            ]);

        // Knife Tags
            const knifeItems = event.get("forge:tools/knives").getObjectIds();

            const additionalKnifeTags = [
            "farmersdelight:tools/knives",
            "farmersdelight:straw_harvesters",
            "nethersdelight:tools/hunting_tools",
            "sliceanddice:allowed_tools",
            "ends_delight:dragon_loot_tools"
            ];
        
            additionalKnifeTags.forEach(tag => {
            event.add(tag, knifeItems);
            });
            
        // Ingot Tags
            event.add("forge:ingots",[
                "create_ethium:ethium_ingot",
                "createcasing:chorium_ingot",
                "forge_frontier:overcharged_netherite_ingot",
                "alexscaves:scarlet_neodymium_ingot",
                "alexscaves:azure_neodymium_ingot",
                "endreborn:tungsten_ingot",
                "endreborn:endorium_ingot",
                "createutilities:void_steel_ingot",
                "cataclysm:cursium_ingot",
                "cataclysm:ignitium_ingot",
                "cataclysm:black_steel_ingot",
                "cataclysm:ancient_metal_ingot",
                "cataclysm:witherite_ingot",
                "ad_astra:etrium_ingot",
                "advancednetherite:netherite_diamond_ingot",
                "advancednetherite:netherite_emerald_ingot",
                "advancednetherite:netherite_gold_ingot",
                "advancednetherite:netherite_iron_ingot",
                "create_new_age:overcharged_gold",
                "create_new_age:overcharged_iron"
            ]);
        
        // Gem Tag
            event.add("forge:gems", "create_new_age:overcharged_diamond");
        
        // Storage Block Tag
            event.add("forge:storage_blocks", "#advancednetherite:netherite_blocks")
    }
)