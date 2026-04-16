import type { Block } from 'payload'

/**
 * Registry for inline blocks available in rich text editors.
 *
 * This module breaks the circular dependency between blockLexical.ts and block configs:
 *   - Block configs import `createBlockEditor` from blockLexical.ts
 *   - blockLexical.ts needs block configs for inline blocks
 *
 * Solution: contentBlocks.ts registers all blocks here at module load time,
 * and blockLexical.ts reads them lazily via the features function form.
 */

let _blocks: Block[] = []

export function registerInlineBlocks(blocks: Block[]) {
  _blocks = blocks
}

export function getRegisteredInlineBlocks(): Block[] {
  return _blocks
}
