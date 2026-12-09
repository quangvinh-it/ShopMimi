import { generateId, products } from "../data/products.js";

function isValidPrice(price) {
  return typeof price === "number" && Number.isFinite(price) && price >= 0;
}

function isValidStock(stock) {
  return typeof stock === "number" && Number.isInteger(stock) && stock >= 0;
}

function getBody(req) {
  return req.body && typeof req.body === "object" && !Array.isArray(req.body)
    ? req.body
    : {};
}

// GET /api/products?keyword=thun&category=Thời trang
export function getAll(req, res) {
  const keyword =
    typeof req.query.keyword === "string" ? req.query.keyword.toLowerCase() : "";
  const category =
    typeof req.query.category === "string" ? req.query.category : undefined;

  const result = products.filter(
    (product) =>
      product.name.toLowerCase().includes(keyword) &&
      (!category || product.category === category),
  );

  res.json(result);
}

// GET /api/products/:id
export function getById(req, res) {
  const product = products.find((item) => item.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }

  res.json(product);
}

// POST /api/products
export function create(req, res) {
  const { name, price, category, stock = 0, image_url = null, description = "" } =
    getBody(req);

  if (
    typeof name !== "string" ||
    !name.trim() ||
    !isValidPrice(price) ||
    typeof category !== "string" ||
    !category.trim()
  ) {
    return res
      .status(400)
      .json({ message: "Thiếu name, category hoặc price không hợp lệ" });
  }
  if (!isValidStock(stock)) {
    return res
      .status(400)
      .json({ message: "stock phải là số nguyên không âm" });
  }

  const product = {
    id: generateId(),
    name: name.trim(),
    price,
    category: category.trim(),
    stock,
    image_url,
    description,
  };
  products.push(product);
  res.status(201).json(product);
}

// PUT /api/products/:id
export function update(req, res) {
  const index = products.findIndex(
    (item) => item.id === Number(req.params.id),
  );
  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }

  const body = getBody(req);
  if (
    body.name !== undefined &&
    (typeof body.name !== "string" || !body.name.trim())
  ) {
    return res.status(400).json({ message: "name không hợp lệ" });
  }
  if (body.price !== undefined && !isValidPrice(body.price)) {
    return res
      .status(400)
      .json({ message: "Thiếu name, category hoặc price không hợp lệ" });
  }
  if (body.category !== undefined && (
    typeof body.category !== "string" || !body.category.trim()
  )) {
    return res.status(400).json({ message: "category không hợp lệ" });
  }
  if (body.stock !== undefined && !isValidStock(body.stock)) {
    return res
      .status(400)
      .json({ message: "stock phải là số nguyên không âm" });
  }

  const updates = {};
  for (const field of ["name", "price", "category", "stock", "image_url", "description"]) {
    if (body[field] !== undefined) {
      updates[field] =
        field === "name" || field === "category" ? body[field].trim() : body[field];
    }
  }

  products[index] = { ...products[index], ...updates };
  res.json(products[index]);
}

// PATCH /api/products/:id/stock
export function updateStock(req, res) {
  const product = products.find((item) => item.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }

  const body = getBody(req);
  if (
    Object.keys(body).length !== 1 ||
    !Object.hasOwn(body, "stock") ||
    !isValidStock(body.stock)
  ) {
    return res
      .status(400)
      .json({ message: "stock phải là số nguyên không âm" });
  }

  product.stock = body.stock;
  res.json(product);
}

// DELETE /api/products/:id
export function remove(req, res) {
  const index = products.findIndex(
    (item) => item.id === Number(req.params.id),
  );
  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }

  products.splice(index, 1);
  res.status(204).end();
}

// GET /api/categories
export function getCategories(req, res) {
  res.json([...new Set(products.map((product) => product.category))]);
}
