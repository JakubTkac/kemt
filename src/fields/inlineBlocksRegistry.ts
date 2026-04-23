import type { Block } from 'payload'

let _blocks: Block[] = []

export function registerInlineBlocks(blocks: Block[]) {
  _blocks = blocks
}

export function getRegisteredInlineBlocks(): Block[] {
  return _blocks
}
