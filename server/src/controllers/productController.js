import Product from "../models/Product.js";

// Same default page size DummyJSON used, so the frontend behaves the same
const DEFAULT_LIMIT = 30;
const SORTABLE = new Set(["id", "title", "price", "stock", "rating"]);

// Query values arrive as strings (or arrays if a key is repeated). Anything
// that isn't a whole number >= 0 falls back instead of failing the request.
function toCount(value, fallback) {
  if (typeof value !== "string" || value.trim() === "") return fallback;
  const n = Number(value);
  return Number.isInteger(n) && n >= 0 ? n : fallback;
}

// ?sortBy=price&order=desc. Unknown fields are ignored. Ties break on id so
// paging through equal values (e.g. same price) is stable.
function buildSort({ sortBy, order }) {
  const direction = order === "desc" ? -1 : 1;
  if (!SORTABLE.has(sortBy) || sortBy === "id") return { id: direction };
  return { [sortBy]: direction, id: 1 };
}

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// One page of products plus the total number that matched. limit=0 means "all".
async function findPage(filter, query) {
  const limit = toCount(query.limit, DEFAULT_LIMIT);
  const skip = toCount(query.skip, 0);

  const [products, total] = await Promise.all([
    Product.find(filter)
      .select("-_id")
      .sort(buildSort(query))
      // Case-insensitive, and numbers inside text sort as numbers, so
      // "iPhone 5s" comes before "iPhone 12" and "Galaxy S7" before "Galaxy S10"
      .collation({ locale: "en", strength: 2, numericOrdering: true })
      .skip(skip)
      .limit(limit)
      .lean(),
    Product.countDocuments(filter),
  ]);

  return { products, total, skip, limit };
}

export async function listProducts(req, res) {
  res.json(await findPage({}, req.query));
}

export async function searchProducts(req, res) {
  const q = typeof req.query.q === "string" ? req.query.q.trim().slice(0, 100) : "";
  if (!q) return res.json(await findPage({}, req.query));

  // Escaped so a search for "c++" or "(" is plain text, never a pattern.
  // Matches title or description, exactly what the DummyJSON search matched,
  // so results stay the same. Add brand/tags here to search those too.
  const pattern = new RegExp(escapeRegExp(q), "i");
  const filter = { $or: [{ title: pattern }, { description: pattern }] };
  res.json(await findPage(filter, req.query));
}

export async function listCategories(req, res) {
  const categories = await Product.distinct("category");
  res.json(categories.sort());
}

export async function listByCategory(req, res) {
  res.json(await findPage({ category: req.params.category }, req.query));
}

export async function getProduct(req, res) {
  const { id } = req.params;
  const product = /^\d+$/.test(id)
    ? await Product.findOne({ id: Number(id) }).select("-_id").lean()
    : null;

  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
}
