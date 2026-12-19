const CREATE_FLUID_CONVERSIONS = {
  'fluid:baton': 'fluidlogistics:hand_pointer',
  'fluid:pipette': 'fluidlogistics:mechanical_fluid_gun',
  'fluid:copper_tap': 'fluidlogistics:faucet',
  'fluid:fluid_interface': 'fluidlogistics:fluid_hatch',
  'fluid:smart_fluid_interface': 'fluidlogistics:fluid_hatch',
  'fluid:centrifugal_pump': 'fluidlogistics:fluid_pump',
  'fluid:gutter_outlet': 'fluidlogistics:smart_hopper',
  'fluid:smart_gutter_outlet': 'fluidlogistics:smart_hopper',
  'fluid:copper_sink': 'fluidlogistics:water_containing_copper_casing',
  'fluid:redstone_valve': 'fluidlogistics:redstone_fluid_valve',
  'fluid:redstone_triple_valve': 'fluidlogistics:redstone_fluid_valve',
  'fluid:can_filler': 'fluidlogistics:fluid_packager',
  'fluid:communicating_vessel': 'fluidlogistics:fluid_transporter'
}

const CREATE_FLUID_WORLD_FLAG = 'forge_frontier_create_fluid_items_converted'
const CREATE_FLUID_PLAYER_FLAG = 'forge_frontier_create_fluid_items_notified'

// ---------- Notices ----------

function createFluidNotice() {
  return Text.of([
    Text.gold('[Forge Frontier] '),
    Text.yellow('Create Fluid is being replaced by Create Fluid Logistics. '),
    Text.white('Create Fluid items in inventories and containers are converted to their Create Fluid Logistics equivalents. '),
    Text.white('Placed Create Fluid blocks in your factory setups have not been changed and will keep working for now, but they will be removed in a future update - please replace them with Create Fluid Logistics blocks before then.')
  ])
}

function notifyCreateFluidPlayer(player) {
  if (player.persistentData.getBoolean(CREATE_FLUID_PLAYER_FLAG)) return
  player.tell(createFluidNotice())
  player.persistentData.putBoolean(CREATE_FLUID_PLAYER_FLAG, true)
}

// Records that this world has had Create Fluid items converted, logs it once, and tells online players
function markCreateFluidConverted(server, count, where) {
  console.info(`[Forge Frontier] Converted ${count} Create Fluid item stack(s) to Create Fluid Logistics ${where}`)

  if (!server.persistentData.getBoolean(CREATE_FLUID_WORLD_FLAG)) {
    server.persistentData.putBoolean(CREATE_FLUID_WORLD_FLAG, true)
    console.warn('[Forge Frontier] Create Fluid is being replaced by Create Fluid Logistics. Create Fluid items are being converted; placed Create Fluid blocks are left unchanged and should be replaced by players before Create Fluid is removed in a future update.')
  }

  server.players.forEach(player => notifyCreateFluidPlayer(player))
}

// ---------- Item conversion ----------

function convertCreateFluidItems(inventory) {
  if (inventory == null) return 0

  let converted = 0
  for (let i = 0; i < inventory.getSlots(); i++) {
    let stack = inventory.getStackInSlot(i)
    if (stack.isEmpty()) continue

    let newId = CREATE_FLUID_CONVERSIONS[String(stack.id)]
    if (newId != null) {
      inventory.setStackInSlot(i, Item.of(newId, stack.count))
      converted++
    }
  }
  return converted
}

PlayerEvents.loggedIn(event => {
  let converted = convertCreateFluidItems(event.player.inventory)
  if (converted > 0) markCreateFluidConverted(event.server, converted, `in ${event.player.username}'s inventory`)

  // Players who join after items were converted in this world still get the notice once
  if (event.server.persistentData.getBoolean(CREATE_FLUID_WORLD_FLAG)) notifyCreateFluidPlayer(event.player)
})

PlayerEvents.inventoryChanged(event => {
  if (CREATE_FLUID_CONVERSIONS[String(event.item.id)] == null) return

  let converted = convertCreateFluidItems(event.player.inventory)
  if (converted > 0) markCreateFluidConverted(event.server, converted, `in ${event.player.username}'s inventory`)
})

PlayerEvents.chestOpened(event => {
  let converted = convertCreateFluidItems(event.inventory)
  if (converted > 0) markCreateFluidConverted(event.server, converted, `in a container opened by ${event.player.username}`)
})

// ---------- Recipes ----------

// Stop Create Fluid items from being crafted while the mod is still installed for the transition
ServerEvents.recipes(event => {
  Object.keys(CREATE_FLUID_CONVERSIONS).forEach(id => event.remove({ output: id }))
})