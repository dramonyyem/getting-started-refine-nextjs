import { NextResponse } from "next/server";

let data = [
  { id: 1, name: "MacBook Pro 14", price: 1999, category: "Electronics" },
  { id: 2, name: "iPhone 15", price: 1299, category: "Electronics" },
  { id: 3, name: 'Samsung Monitor 27"', price: 350, category: "Electronics" },
  { id: 4, name: "Mechanical Keyboard", price: 120, category: "Accessories" },
  { id: 5, name: "Logitech MX Master 3S", price: 99, category: "Accessories" },
  { id: 6, name: "Office Chair", price: 180, category: "Furniture" },
  { id: 7, name: "Standing Desk", price: 450, category: "Furniture" },
  { id: 8, name: "Nike Air Max", price: 150, category: "Fashion" },
  { id: 9, name: "Hoodie Oversize", price: 65, category: "Fashion" },
  { id: 10, name: "Backpack Waterproof", price: 40, category: "Accessories" },
];

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  // id is null, empty, undefined → return all
  if (!id || id.trim() === "") {
    return NextResponse.json(data);
  }

  const numId = Number(id);

  // If id is not a valid number → return all
  if (isNaN(numId)) {
    return NextResponse.json(data);
  }

  const found = data.find((item) => item.id === numId);

  if (!found) {
    return NextResponse.json({ message: "Product not found" }, { status: 404 });
  }

  return NextResponse.json(found);
}
