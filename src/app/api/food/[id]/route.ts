import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { Food, FoodValidationSchema } from '@/models/Food';
import { ZodError } from 'zod'; 

// 1. Update Context to use Promise for Next.js 15 compatibility
type Context = { 
  params: Promise<{ id: string }> 
};

// GET single item by UUIDv7
export async function GET(req: Request, { params }: Context) {
  try {
    await connectToDatabase();
    
    // 2. Await the params object
    const { id } = await params;
    
    const item = await Food.findOne({ id: id });
    if (!item) return NextResponse.json({ error: "Item not found" }, { status: 404 });
    
    return NextResponse.json(item);
  } catch (error) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

// UPDATE item by UUIDv7
export async function PUT(req: Request, { params }: Context) {
  try {
    await connectToDatabase();
    
    const { id } = await params;
    const body = await req.json();
    
    // Validate data using Zod
    const validatedData = FoodValidationSchema.parse(body);

    const updatedItem = await Food.findOneAndUpdate(
      { id: id }, 
      validatedData, 
      { new: true }
    );
    
    if (!updatedItem) return NextResponse.json({ error: "Item not found" }, { status: 404 });
    return NextResponse.json(updatedItem);
  } catch (error: any) {
    if (error instanceof ZodError) {
      return NextResponse.json({ 
        success: false,
        // 3. Fix deprecated flatten() by adding a mapper function
        errors: error.flatten((issue) => issue.message).fieldErrors 
      }, { status: 400 });
    }

    return NextResponse.json({ error: "Update failed" }, { status: 400 });
  }
}

// DELETE item by UUIDv7
export async function DELETE(req: Request, { params }: Context) {
  try {
    await connectToDatabase();
    
    // 4. Must await params here as well
    const { id } = await params;
    
    const deletedItem = await Food.findOneAndDelete({ id: id });
    if (!deletedItem) return NextResponse.json({ error: "Item not found" }, { status: 404 });
    
    return NextResponse.json({ message: "Item deleted successfully" });
  } catch (error) {
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}