import * as migration_20251210_160244 from './20251210_160244';
import * as migration_20251210_171323 from './20251210_171323';
import * as migration_20251210_173057 from './20251210_173057';

export const migrations = [
  {
    up: migration_20251210_160244.up,
    down: migration_20251210_160244.down,
    name: '20251210_160244',
  },
  {
    up: migration_20251210_171323.up,
    down: migration_20251210_171323.down,
    name: '20251210_171323',
  },
  {
    up: migration_20251210_173057.up,
    down: migration_20251210_173057.down,
    name: '20251210_173057'
  },
];
