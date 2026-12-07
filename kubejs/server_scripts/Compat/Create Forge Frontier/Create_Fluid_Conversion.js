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

const CREATE_FLUID_CHUNKS_PER_TICK = 16
const CREATE_FLUID_WORLD_FLAG = 'forge_frontier_create_fluid_converted'
const CREATE_FLUID_PLAYER_FLAG = 'forge_frontier_create_fluid_notified'

// ---------- Notices ----------

function createFluidNotice() {
  return Text.of([
    Text.gold('[Forge Frontier] '),
    Text.yellow('Create Fluid has been replaced by Create Fluid Logistics. '),
    Text.white('Any Create Fluid blocks and items in this world have been converted to their Create Fluid Logistics equivalents. '),
    Text.white('If you were using Create Fluid in your factory setups, please check them - converted blocks may need to be reconfigured.')
  ])
}

function notifyCreateFluidPlayer(player) {
  if (player.persistentData.getBoolean(CREATE_FLUID_PLAYER_FLAG)) return
  player.tell(createFluidNotice())
  player.persistentData.putBoolean(CREATE_FLUID_PLAYER_FLAG, true)
}

// Records that this world has had Create Fluid content converted, logs it once, and tells online players
function markCreateFluidConverted(server, count, where) {
  console.info(`[Forge Frontier] Converted ${count} Create Fluid block(s)/item stack(s) to Create Fluid Logistics ${where}`)

  if (!server.persistentData.getBoolean(CREATE_FLUID_WORLD_FLAG)) {
    server.persistentData.putBoolean(CREATE_FLUID_WORLD_FLAG, true)
    console.warn('[Forge Frontier] Create Fluid has been replaced by Create Fluid Logistics. Create Fluid blocks and items in this world are being converted. Players using Create Fluid in their factory setups may need to reconfigure the converted blocks.')
  }

  server.players.forEach(player => notifyCreateFluidPlayer(player))
}

// ---------- Block conversion ----------

let createFluidBlockSet = null

// Java set of the Create Fluid blocks on the conversion list (item-only entries are skipped)
function getCreateFluidBlockSet() {
  if (createFluidBlockSet != null) return createFluidBlockSet

  let HashSet = Java.loadClass('java.util.HashSet')
  createFluidBlockSet = new HashSet()
  Object.keys(CREATE_FLUID_CONVERSIONS).forEach(id => {
    let block = Block.getBlock(id)
    if (block != null && String(Block.getId(block)) != 'minecraft:air') createFluidBlockSet.add(block)
  })
  return createFluidBlockSet
}

// Copies block state properties (facing, waterlogged, etc.) that exist on both blocks
function buildCreateFluidProperties(oldProps, newId) {
  let newProps = {}
  Block.getBlock(newId).defaultBlockState().getProperties().forEach(prop => {
    let value = oldProps.get(prop.getName())
    if (value != null && prop.getValue(String(value)).isPresent()) {
      newProps[prop.getName()] = String(value)
    }
  })
  return newProps
}

function convertCreateFluidBlock(block) {
  if (block == null) return false
  let newId = CREATE_FLUID_CONVERSIONS[String(block.id)]
  if (newId == null) return false

  // Save and clear any stored items so they are not lost or duplicated when the block is replaced
  let savedItems = []
  let oldInventory = block.inventory
  if (oldInventory != null) {
    for (let i = 0; i < oldInventory.getSlots(); i++) {
      let stack = oldInventory.getStackInSlot(i)
      if (!stack.isEmpty()) {
        savedItems.push(stack.copy())
        oldInventory.setStackInSlot(i, Item.empty)
      }
    }
  }

  block.set(newId, buildCreateFluidProperties(block.properties, newId))

  // Return stored items to the world next to the new block
  savedItems.forEach(stack => block.popItem(stack))
  return true
}

function convertCreateFluidChunk(level, chunkX, chunkZ) {
  if (!level.hasChunk(chunkX, chunkZ)) return 0

  let blockSet = getCreateFluidBlockSet()
  if (blockSet.isEmpty()) return 0

  let chunk = level.getChunk(chunkX, chunkZ)
  let sections = chunk.getSections()
  let minSection = chunk.getMinSection()
  let baseX = chunkX * 16
  let baseZ = chunkZ * 16

  // Collect positions first, then convert
  let positions = []
  for (let s = 0; s < sections.length; s++) {
    let section = sections[s]
    if (section == null || section.hasOnlyAir()) continue

    // Fast palette check - skips any section that holds no Create Fluid blocks
    if (!section.getStates().maybeHas(state => blockSet.contains(state.getBlock()))) continue

    let baseY = (minSection + s) * 16
    for (let y = 0; y < 16; y++) {
      for (let z = 0; z < 16; z++) {
        for (let x = 0; x < 16; x++) {
          if (blockSet.contains(section.getBlockState(x, y, z).getBlock())) {
            positions.push([baseX + x, baseY + y, baseZ + z])
          }
        }
      }
    }
  }

  let converted = 0
  positions.forEach(pos => {
    if (convertCreateFluidBlock(level.getBlock(pos[0], pos[1], pos[2]))) converted++
  })
  return converted
}

ServerEvents.tick(event => {
  let queue = global.createFluidChunkQueue
  if (queue == null || queue.length == 0) return

  let batch = queue.splice(0, CREATE_FLUID_CHUNKS_PER_TICK)
  batch.forEach(entry => {
    try {
      let converted = convertCreateFluidChunk(entry.level, entry.x, entry.z)
      if (converted > 0) markCreateFluidConverted(event.server, converted, `in chunk ${entry.x}, ${entry.z}`)
    } catch (err) {
      console.error(`[Forge Frontier] Create Fluid conversion failed in chunk ${entry.x}, ${entry.z}: ${err}`)
    }
  })
})

// Fallback for any block missed by the chunk scan
Object.keys(CREATE_FLUID_CONVERSIONS).forEach(id => {
  BlockEvents.rightClicked(id, event => {
    if (convertCreateFluidBlock(event.block)) {
      markCreateFluidConverted(event.server, 1, `at ${event.block.x}, ${event.block.y}, ${event.block.z}`)
      event.cancel()
    }
  })
})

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

  // Players who join after the world was converted still get the notice once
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
