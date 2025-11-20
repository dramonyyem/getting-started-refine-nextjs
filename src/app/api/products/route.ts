import { NextResponse } from "next/server";
import connection from "@utils/connectDB";
import User from "@models/User";


let data = [
  { id: 1, title: "MacBook Pro 14", price: 1999, category: "Electronics" },
  { id: 2, title: "iPhone 15", price: 1299, category: "Electronics" },
  { id: 3, title: 'Samsung Monitor 27"', price: 350, category: "Electronics" },
  { id: 4, title: "Mechanical Keyboard", price: 120, category: "Accessories" },
  { id: 5, title: "Logitech MX Master 3S", price: 99, category: "Accessories" },
  { id: 6, title: "Office Chair", price: 180, category: "Furniture" },
  { id: 7, title: "Standing Desk", price: 450, category: "Furniture" },
  { id: 8, title: "Nike Air Max", price: 150, category: "Fashion" },
  { id: 9, title: "Hoodie Oversize", price: 65, category: "Fashion" },
  { id: 10, title: "Backpack Waterproof", price: 40, category: "Accessories" },
];
export async function GET(req: Request) {
  await connection();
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

export async function POST(req: Request) {
  const { title, price, category } = await req.json();
  console.log(title);
  const priceNumber = Number(price);

  const user = new User({
    title,
    price: priceNumber,
    category,
  });

  await user.save();
  console.log("request data", user);
}
