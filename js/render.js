import { COLS, ROWS, grassEnergy, berryEnergy, bushCells, infected, params } from './world.js';
import { rabbits, foxes, hawks, recentDeaths } from './agents';
import { Sprites } from './sprites.js';

let BG_R = 13, BG_G = 26, BG_B = 14;
let GRASS_R = 77, GRASS_G = 166, GRASS_B = 66;
let BERRY_R = 138, BERRY_G = 31, BERRY_B = 107;
let RABBIT_R = 196, RABBIT_G = 154, RABBIT_B = 90;
let FOX_R = 196, FOX_G = 86, FOX_B = 26;
let HAWK_R = 62, HAWK_G = 96, HAWK_B = 126;
let DISEASE_R = 141, DISEASE_G = 181, DISEASE_B = 42;