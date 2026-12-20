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
