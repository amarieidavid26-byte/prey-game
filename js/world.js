export const COLS = 120;
export const ROWS = 80;
const CELL_COUNT = COLS * ROWS;

export const grassEnergy = new Uint8Array(CELL_COUNT);
export const berryEnergy = new Uint8Array(CELL_COUNT);
export const infected = new Uint8Array(CELL_COUNT);
export const bushCells = new Set();
export const activePlagues = [];

export const params = {
    simSpeed: 1,
    rabbitReproThreshold: 120,
    foxReproThreshold: 150,
    hawkHuntRadius: 8,
    diseaseDuration: 60,
};

export let grassRegrowRate = 3;

export function cellIndex(x,y) {
    return y * COLS + x;
}

export function clearWorld() {
    grassEnergy.fill(0);
    berryEnergy.fill(0);
    infected.fill(0);
    bushCells.fill(0);
    activePlagues.length(0);
}