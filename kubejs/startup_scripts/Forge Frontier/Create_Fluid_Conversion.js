global.createFluidChunkQueue = global.createFluidChunkQueue || []

ForgeEvents.onEvent('net.minecraftforge.event.level.ChunkEvent$Load', event => {
  let level = event.getLevel()
  if (level == null || level.isClientSide()) return

  let chunkPos = event.getChunk().getPos()
  global.createFluidChunkQueue.push({
    level: level,
    x: chunkPos.x,
    z: chunkPos.z
  })
})
