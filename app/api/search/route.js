import products from "../../data/products.json";

export async function GET(req) {
  const { searchParams } = new URL(req.url);

  const query =
    searchParams.get("q")?.toLowerCase() || "";

  const filtered = products.filter((product) => {
    const text =
      `${product.name} ${product.brand} ${product.category}`
        .toLowerCase();

    return text.includes(query);
  });

  return Response.json(
    filtered.slice(0, 50)
  );
}
