import { Request, Response } from 'express';

interface Item {
  id: number;
  name: string;
  description: string;
}

let items: Item[] = [
  { id: 1, name: 'Item 1', description: 'This is item 1' },
  { id: 2, name: 'Item 2', description: 'This is item 2' },
];

// Get all items
export const getItems = (req: Request, res: Response): void => {
  res.status(200).json(items);
};

// Get a single item
export const getItem = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  const item = items.find((item) => item.id === id);
  item ? res.status(200).json(item) : res.status(404).json({ message: 'Item not found' });
};

// Create a new item
export const createItem = (req: Request, res: Response): void => {
  const newItem: Item = { id: Date.now(), ...req.body };
  items.push(newItem);
  res.status(201).json(newItem);
};

// Update an item
export const updateItem = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  const index = items.findIndex((item) => item.id === id);
  if (index !== -1) {
    items[index] = { ...items[index], ...req.body };
    res.status(200).json(items[index]);
  } else {
    res.status(404).json({ message: 'Item not found' });
  }
};

// Delete an item
export const deleteItem = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  const index = items.findIndex((item) => item.id === id);
  if (index !== -1) {
    items.splice(index, 1);
    res.status(200).json({ message: 'Item deleted' });
  } else {
    res.status(404).json({ message: 'Item not found' });
  }
};
