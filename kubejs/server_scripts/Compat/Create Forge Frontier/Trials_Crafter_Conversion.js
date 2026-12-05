// Trials Crafter -> Quark Crafter (server half)
// Converts trials:crafter into quark:crafter:
// - Placed blocks: in every chunk as it loads (queued by startup_scripts/Trials_Crafter_Conversion.js),
//   and instantly when a player right-clicks one
// - Items: in player inventories (on login and whenever the inventory changes) and in any container a player opens
// Items inside a converted crafter are moved into the new crafter; anything that does not fit is dropped.

const TRIALS_CRAFTER_ID = 'trials:crafter'
const QUARK_CRAFTER_ID = 'quark:crafter'
const CRAFTER_CHUNKS_PER_TICK = 16

// ---------- Block conversion ----------

// Copies block state properties that exist on both crafters.
// The vanilla-style "orientation" property (e.g. north_up) is mapped to "facing" if Quark's crafter uses that instead.
function buildCrafterProperties(oldProps) {
  let newProps = {}
  let targetState = Block.getBlock(QUARK_CRAFTER_ID).defaultBlockState()

  targetState.getProperties().forEach(prop => {
    let name = prop.getName()
    let value = oldProps.get(name)

    if (value == null && name == 'facing' && oldProps.get('orientation') != null) {
      value = String(oldProps.get('orientation')).split('_')[0]
    }

    if (value != null && prop.getValue(String(value)).isPresent()) {
      newProps[name] = String(value)
    }
  })

  return newProps
}

function convertCrafterBlock(block) {
  if (block == null || block.id != TRIALS_CRAFTER_ID) return false

  // Save and clear the old crafter's contents so nothing drops when the block is replaced
  let savedItems = []
  let oldInventory = block.inventory
  if (oldInventory != null) {
    for (let i = 0; i < oldInventory.getSlots(); i++) {
      let stack = oldInventory.getStackInSlot(i)
      if (!stack.isEmpty()) {
        savedItems.push({ slot: i, stack: stack.copy() })
        oldInventory.setStackInSlot(i, Item.empty)
      }
    }
  }

  block.set(QUARK_CRAFTER_ID, buildCrafterProperties(block.properties))

  // Restore the contents into the same slots, dropping anything that cannot be placed
  let newInventory = block.inventory
  savedItems.forEach(entry => {
    if (newInventory != null && entry.slot < newInventory.getSlots() && newInventory.getStackInSlot(entry.slot).isEmpty()) {
      newInventory.setStackInSlot(entry.slot, entry.stack)
    } else {
      block.popItem(entry.stack)
    }
  })

  return true
}

function convertCrafterChunk(level, chunkX, chunkZ) {
  if (!level.hasChunk(chunkX, chunkZ)) return

  // Collect positions first, since replacing blocks changes the block entity map
  let positions = []
  level.getChunk(chunkX, chunkZ).getBlockEntities().keySet().forEach(pos => positions.push(pos))

  let converted = 0
  positions.forEach(pos => {
    if (convertCrafterBlock(level.getBlock(pos))) converted++
  })

  if (converted > 0) {
    console.info(`[Forge Frontier] Converted ${converted} Trials Crafter(s) to Quark Crafters in chunk ${chunkX}, ${chunkZ}`)
  }
}

ServerEvents.tick(event => {
  let queue = global.trialsCrafterChunkQueue
  if (queue == null || queue.length == 0) return

  let batch = queue.splice(0, CRAFTER_CHUNKS_PER_TICK)
  batch.forEach(entry => {
    try {
      convertCrafterChunk(entry.level, entry.x, entry.z)
    } catch (err) {
      console.error(`[Forge Frontier] Trials Crafter conversion failed in chunk ${entry.x}, ${entry.z}: ${err}`)
    }
  })
})

// Fallback for any crafter missed by the chunk scan
BlockEvents.rightClicked(TRIALS_CRAFTER_ID, event => {
  if (convertCrafterBlock(event.block)) event.cancel()
})

// ---------- Item conversion ----------

function convertCrafterItems(inventory) {
  if (inventory == null) return

  for (let i = 0; i < inventory.getSlots(); i++) {
    let stack = inventory.getStackInSlot(i)
    if (!stack.isEmpty() && stack.id == TRIALS_CRAFTER_ID) {
      inventory.setStackInSlot(i, Item.of(QUARK_CRAFTER_ID, stack.count))
    }
  }
}

PlayerEvents.loggedIn(event => {
  convertCrafterItems(event.player.inventory)
})

PlayerEvents.inventoryChanged(event => {
  if (event.item.id == TRIALS_CRAFTER_ID) convertCrafterItems(event.player.inventory)
})

PlayerEvents.chestOpened(event => {
  convertCrafterItems(event.inventory)
})

// ---------- Recipes ----------

// Stop new Trials Crafters from being crafted
ServerEvents.recipes(event => {
  event.remove({ output: TRIALS_CRAFTER_ID })
})
