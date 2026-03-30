import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { Food, FoodValidationSchema } from '@/models/Food';
import { ZodError } from 'zod'; 


export async function GET() {
  try {
    await connectToDatabase();
    const menuItems = await Food.find({}).sort({ createdAt: -1 });
    return NextResponse.json(menuItems);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch menu" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const body = await req.json();
    
    // Validate request body
    const validatedData = FoodValidationSchema.parse(body);
    
    const newFood = await Food.create(validatedData);
    return NextResponse.json(newFood, { status: 201 });

  } catch (error: any) {
    // Check if the error came from Zod validation
    if (error instanceof ZodError) {
      return NextResponse.json({ 
        success: false,
        message: "Validation Failed",
        errors: error.flatten().fieldErrors // This gives a clean { field: ["error message"] } format
      }, { status: 400 });
    }

    // Handle JSON parsing errors or Database errors
    return NextResponse.json({ 
      success: false,
      error: "Invalid request or server error" 
    }, { status: 400 });
  }
}