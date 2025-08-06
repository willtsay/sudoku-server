
import {getSudoku} from 'sudoku-gen';

export interface Item {
  id: number;
  name: string;
}

export enum Difficulty {
  Easy = "easy",
  Medium = "medium",
  Hard = "hard",
  Expert = "expert"
}


export function isDifficulty(value: string): boolean {
  return Object.values(Difficulty).includes(value as Difficulty);
}


export interface Sudoku {
  puzzle: string;
  solution: string;
  difficulty: string;
}

export let items: Item[] = [];


export let sudokus: Sudoku[] = [];