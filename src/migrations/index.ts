import * as migration_20260309_065544 from './20260309_065544';
import * as migration_20260318_124619 from './20260318_124619';

export const migrations = [
  {
    up: migration_20260309_065544.up,
    down: migration_20260309_065544.down,
    name: '20260309_065544',
  },
  {
    up: migration_20260318_124619.up,
    down: migration_20260318_124619.down,
    name: '20260318_124619'
  },
];
