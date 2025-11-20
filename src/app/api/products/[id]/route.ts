import type { NextRequest } from 'next/server'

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

export async function GET(_req: NextRequest, ctx: RouteContext<'/products/[id]'>) {
  const { id } = await ctx.params
  const found = data.find((item) => item.id === Number(id));
  return Response.json(found);
}