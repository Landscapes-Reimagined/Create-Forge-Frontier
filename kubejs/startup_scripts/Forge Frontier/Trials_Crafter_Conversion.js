// Trials Crafter -> Quark Crafter (startup half)
// Queues every chunk that loads on the server so server_scripts/Trials_Crafter_Conversion.js
// can swap any trials:crafter blocks inside it on the next server tick.
// Blocks are never changed during the chunk load event itself, which avoids load-time issues.

global.trialsCrafterChunkQueue = global.trialsCrafterChunkQueue || []

ForgeEvents.onEvent('net.minecraftforge.event.level.ChunkEvent$Load', event => {
  let level = event.getLevel()
  if (level == null || level.isClientSide()) return

  let chunkPos = event.getChunk().getPos()
  global.trialsCrafterChunkQueue.push({
    level: level,
    x: chunkPos.x,
    z: chunkPos.z
  })
})
