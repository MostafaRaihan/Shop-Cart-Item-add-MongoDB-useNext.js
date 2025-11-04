import connectDB from "@/app/utils/db";
import Product from "@/app/models/product";

export async function GET() {
    await connectDB();
    const products = await Product.find();
    return Response.json({ data: products });
}

export async function POST(request) {
    await connectDB();
    const body = await request.json();
    try {
        const newProduct = await Product.create(body);
        return Response.json({ data: newProduct }, { status: 201 });
    } catch (error) {
        return Response.json({ error: "Failed to create product" }, { status: 500 });
    }
}
