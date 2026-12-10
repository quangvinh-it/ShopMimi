import { supabase } from "../config/supabase.js";

const PRODUCT_SELECT =
  "id, name, price, image:image_url, description, stock, categoryId:category_id, category:categories(name)";

const SORT_OPTIONS = {
  newest: { column: "id", ascending: false },
  price_asc: { column: "price", ascending: true },
  price_desc: { column: "price", ascending: false },
};
let warnedMissingSearchColumn = false;

function normalizeSearch(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/đ/g, "d");
}

function formatProduct(product) {
  return {
    ...product,
    category: product.category?.name,
  };
}

async function findAllWithoutSearchColumn({
  keyword,
  categoryId,
  sort,
  page,
  limit,
}) {
  if (!warnedMissingSearchColumn) {
    console.warn(
      "Supabase thiếu cột products.name_search; chạy database/schema.sql để bật tìm kiếm tối ưu.",
    );
    warnedMissingSearchColumn = true;
  }

  const allProducts = [];
  for (let offset = 0; ; offset += 1000) {
    let query = supabase
      .from("products")
      .select(PRODUCT_SELECT, { count: "exact" })
      .order(SORT_OPTIONS[sort].column, {
        ascending: SORT_OPTIONS[sort].ascending,
      })
      .range(offset, offset + 999);

    if (categoryId !== undefined) query = query.eq("category_id", categoryId);

    const { data, error } = await query;
    if (error) throw error;
    allProducts.push(...data);
    if (data.length < 1000) break;
  }

  const normalizedKeyword = normalizeSearch(keyword);
  const matchingProducts = allProducts.filter((product) =>
    normalizeSearch(product.name).includes(normalizedKeyword),
  );
  const offset = (page - 1) * limit;
  const total = matchingProducts.length;

  return {
    items: matchingProducts.slice(offset, offset + limit).map(formatProduct),
    total,
    page,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
}

export async function findAll({
  keyword,
  categoryId,
  sort = "newest",
  page = 1,
  limit = 12,
}) {
  const offset = (page - 1) * limit;
  let query = supabase
    .from("products")
    .select(PRODUCT_SELECT, { count: "exact" })
    .order(SORT_OPTIONS[sort].column, {
      ascending: SORT_OPTIONS[sort].ascending,
    })
    .range(offset, offset + limit - 1);

  if (keyword) {
    query = query.ilike("name_search", `%${normalizeSearch(keyword)}%`);
  }
  if (categoryId !== undefined) query = query.eq("category_id", categoryId);

  const { data, error, count } = await query;
  if (
    error?.code === "42703" &&
    error.message.includes("name_search") &&
    keyword
  ) {
    return findAllWithoutSearchColumn({
      keyword,
      categoryId,
      sort,
      page,
      limit,
    });
  }
  if (error) throw error;

  return {
    items: data.map(formatProduct),
    total: count,
    page,
    totalPages: Math.max(1, Math.ceil(count / limit)),
  };
}

export async function findById(id) {
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  return data ? formatProduct(data) : undefined;
}

export async function create(data) {
  const { data: product, error } = await supabase
    .from("products")
    .insert({
      name: data.name,
      price: data.price,
      image_url: data.image,
      description: data.description,
      stock: data.stock,
      category_id: data.categoryId,
    })
    .select(PRODUCT_SELECT)
    .single();

  if (error) throw error;
  return formatProduct(product);
}

export async function update(id, data) {
  const { data: product, error } = await supabase
    .from("products")
    .update({
      name: data.name,
      price: data.price,
      image_url: data.image,
      description: data.description,
      stock: data.stock,
      category_id: data.categoryId,
    })
    .eq("id", id)
    .select(PRODUCT_SELECT)
    .maybeSingle();

  if (error) throw error;
  return product ? formatProduct(product) : undefined;
}

export async function updateStock(id, stock) {
  const { data: product, error } = await supabase
    .from("products")
    .update({ stock })
    .eq("id", id)
    .select(PRODUCT_SELECT)
    .maybeSingle();

  if (error) throw error;
  return product ? formatProduct(product) : undefined;
}

export async function remove(id) {
  const { data, error } = await supabase
    .from("products")
    .delete()
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error) throw error;
  return Boolean(data);
}
