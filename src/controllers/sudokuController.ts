import { Request, Response, NextFunction } from 'express';
import { items, Item, Difficulty, isDifficulty, sudokus} from '../models/sudoku';
import { getSudoku } from 'sudoku-gen';
import * as fs from 'fs';

// Create an item
export const createSudokus = (req: Request, res: Response, next: NextFunction) => {
  try {
    const { difficulty, count } = req.body;
    if (!isDifficulty(difficulty)){
      console.log("??");
    }

    for (let i = 0; i < parseInt(count); i++){
      var puzzle = getSudoku(difficulty)
      sudokus.push(puzzle)
    }
    const sudoku_puzzles = JSON.stringify(sudokus)
    fs.writeFileSync('puzzles.txt', sudoku_puzzles, 'utf8')
    res.status(201).json(sudoku_puzzles)
  } catch (error) {
    next(error);
  }
};

// Read all items
export const getItems = (req: Request, res: Response, next: NextFunction) => {
  try {
    res.json(sudokus);
    const test_content = "babababababa";
    fs.writeFileSync('output.txt', test_content, 'utf8')
  } catch (error) {
    next(error);
  }
};

// Read single item
export const getItemById = (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id, 10);
    const item = items.find((i) => i.id === id);
    if (!item) {
      res.status(404).json({ message: 'Item not found' });
      return;
    }
    res.json(item);
  } catch (error) {
    next(error);
  }
};

// Update an item
export const updateItem = (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { name } = req.body;
    const itemIndex = items.findIndex((i) => i.id === id);
    if (itemIndex === -1) {
      res.status(404).json({ message: 'Item not found' });
      return;
    }
    items[itemIndex].name = name;
    res.json(items[itemIndex]);
  } catch (error) {
    next(error);
  }
};
// Delete an item
export const deleteItem = (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id, 10);
    const itemIndex = items.findIndex((i) => i.id === id);
    if (itemIndex === -1) {
      res.status(404).json({ message: 'Item not found' });
      return;
    }
    const deletedItem = items.splice(itemIndex, 1)[0];
    res.json(deletedItem);
  } catch (error) {
    next(error);
  }
};