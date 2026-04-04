import { grassEnergy, berryEnergy, bushCells } from "./world";
import { rabbits, foxes, hawks, tick } from "./agents";

const MAX_SAMPLES = 500;
const SAMPLE_INTERVAL = 5;

const d = {
    grass: [],
    berries: [],
    rabbits: [],
    foxes: [], 
    hawks: [],
};

let grassColor = '#4da642';
let berryColor = '#8a1f6b';
let rabbitColor = '#c49a5a';
let foxColor = '#c4561a';
let hawkColor = '#3e607e';
let graphBg = '#090f0a';

export function parseGraphColors() {
    const s = getComputedStyle(document.documentElement);
    const g = v => s.getPropertyValue(v).trim();
    grassColor = g('--grass');
    berryColor = g('--berry');
    rabbitColor = g('--rabbit');
    foxColor = g('--fox');
    hawkColor = g('--hawk');
    graphBg = g('--graph-bg');
}

export function clearGraph() { 
    for (const k of Object.keys(d)) d[k].length = 0;
}

export function sampleGraph() {
    if (tick % SAMPLE_INTERVAL !== 0) return false;

    let totalGrass = 0;
    for (let i = 0; i < grassEnergy.length; i++) totalGrass += grassEnergy[i];

    let totalBerry = 0;
    for (const ci of bushCells) totalBerry += berryEnergy[ci];

    d.grass.push(totalGrass / 1000);
    d.berries.push(totalBerry / 100);
    d.rabbits.push(rabbits.length);
    d.foxes.push(foxes.length);
    d.hawks.push(hawks.length);

    if (d.grass.length > MAX_SAMPLES) {
        for (const k of Object.keys(d)) d[k].shift();
    }

    return true;
}
