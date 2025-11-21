import { NextResponse } from "next/server";
import connection from "@utils/connectDB";
import Product from "@models/Product";

export async function GET(req: Request) {
  await connection();
  const products = await Product.find({});
  return NextResponse.json(products);
}

export async function POST(req: Request) {
  const { title, price, category } = await req.json();
  const priceNumber = Number(price);

  const product = new Product({
    title,
    price: priceNumber,
    category,
  });

  await product.save();
  return Response.json(product);
}
