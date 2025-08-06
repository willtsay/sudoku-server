import { Router } from 'express';
import {
  createSudokus,
  getItems,
  getItemById,
  updateItem,
  deleteItem,
} from '../controllers/sudokuController';

const router = Router();

router.get('/', getItems);
router.get('/:id', getItemById);
router.post('/', createSudokus);
router.put('/:id', updateItem);
router.delete('/:id', deleteItem);

export default router;