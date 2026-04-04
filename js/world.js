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

export function seedGrass() {
    for (let i = 0; i < CELL_COUNT; i++) {
        if (Math.random() < 0.60) {
            grassEnergy[i] = 40 + Math.floor(Math.random() * 200);
        }
    }
}

export function plantBushes(count = 10) {
    let placed = 0, attempts = 0;
    while (placed < count && attempts < count * 20) {
        attempts++;
        const x = 2 + Math.floor(Math.random() * (COLS - 4));
        const y = 2 + Math.floor(Math.random() * (ROWS - 4));
        const i = cellIndex(x, y);
        if(!bushCells.has(i)) {
            bushCells.add(i);
            berryEnergy[i] = 20 + Math.floor(Math.random() * 80);
            placed++;
        }
    }
}

export function initWorld() {
    clearWorld();
    for (let i = 0; i < CELL_COUNT; i++) {
        if (Math.random() < 0.65) {
            grassEnergy[i] = 10 + Math.floor(Math.random() * 245);
        }
    }
    plantBushes(20);
}

export function releasePlague() { 
    const oi = cellIndex(ox, oy);
    if (!grassEnergy[oi] > 0 || bushCells.has(oi)) {
        infected[oi] = params.diseaseDuration;
    }
    activePlagues.push({ originX: ox, originY: oy, radius: 0 });
}

export function stepWorld() {
    for (let i = 0; i < CELL_COUNT; i++) {
        if (bushCells.has(i)) continue;
        if(grassEnergy[i] === 0) {
            if (Math.random() < 0.02) grassEnergy[i] = 1;
        } else {
            const next = grassEnergy[i] + grassRegrowRate;
            grassEnergy[i] = next > 255 ? 255 : next;
        }
    }
}