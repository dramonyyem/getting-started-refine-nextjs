import Product from "@models/Product";
import type { NextRequest } from "next/server";

export async function GET(req: Request, { params }) {
  const { id } = params;
  const product = await Product.findById(id);
  return Response.json(product);
}

export async function PATCH(req: Request, { params }) {
  try {
    const { id } = params;
    const { title, price, category } = await req.json();

    const product = await Product.findOneAndUpdate(
      { _id: id }, // filter
      { title: title, price: price, category: category }, // update fields
      { new: true } // return updated document
    );
    return Response.json(product);
  } catch (error) {
    console.error("Update error:", error);
    return Response.json(
      { message: "Failed to update product", error },
      { status: 500 }
    );
  }
}
