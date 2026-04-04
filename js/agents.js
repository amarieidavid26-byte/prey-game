import { COLS, ROWS, cellIndex } from './world.js';

export let rabbits = [];
export let foxes = [];
export let hawks = [];
export let tick = 0;
export const recentDeaths = [];

export function resetAgents() {
    rabbits = []; foxes = []; hawks = []; tick = 0;
}

export function stepAgents() { tick++; }
export function spawnRabbits(count, cx, cy) {}
export function spawnFoxes(count, cx, cy) {}
export function spawnHawks(count, cx, cy) {}
