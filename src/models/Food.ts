import mongoose, { Schema, model, models } from 'mongoose';
import { z } from 'zod';
import { v7 as uuidv7 } from 'uuid';

export const FoodValidationSchema = z.object({
  id: z.string().optional(), 
  name: z.string().min(1, "Name is required"),
  description: z.string().min(1, "Description is required"),
  price: z.number().nonnegative("Price must be a non-negative number").multipleOf(0.01, "Price must have at most 2 decimal places"),
  quantity: z.number().int("Quantity must be an integer").nonnegative("Quantity must be a non-negative integer"),
  ingredients: z.array(z.string()).optional().default([]),
});

const FoodSchema = new Schema({
  // New primary key field
  id: { 
    type: String, 
    default: () => uuidv7(), 
    unique: true,
    index: true 
  },
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  quantity: { type: Number, required: true, min: 0 },
  ingredients: { type: [String], default: [] },
});

export const Food = models.Food || model('Food', FoodSchema);