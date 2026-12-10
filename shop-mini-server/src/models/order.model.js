import { supabase } from "../config/supabase.js";
import { HttpError } from "../utils/HttpError.js";

function throwOrderError(error) {
  const [code, ...details] = (error.message || "").split("|");
  if (code === "PRODUCT_NOT_FOUND") {
    throw new HttpError(400, `Sản phẩm #${details[0]} không tồn tại`);
  }
  if (code === "OUT_OF_STOCK") {
    const [productId, stock, ...name] = details;
    throw new HttpError(409, `"${name.join("|")}" chỉ còn ${stock} sản phẩm`);
  }
  if (code === "ORDER_NOT_FOUND") {
    throw new HttpError(404, "Không tìm thấy đơn hàng");
  }
  if (code === "ORDER_CANCELLED") {
    throw new HttpError(409, "Không thể đổi trạng thái đơn đã hủy");
  }
  throw error;
}

function formatOrder(order) {
  return {
    id: order.id,
    userId: order.user_id,
    customerName: order.customer_name,
    phone: order.phone,
    address: order.address,
    total: order.total,
    status: order.status,
    createdAt: order.created_at,
    items: (order.order_items || []).map((item) => ({
      productId: item.product_id,
      name: item.product?.name,
      quantity: item.quantity,
      unitPrice: item.unit_price,
    })),
  };
}

const ORDER_SELECT =
  "id, user_id, customer_name, phone, address, total, status, created_at, order_items(product_id, quantity, unit_price, product:products(name))";

export async function create({
  customerName,
  phone,
  address,
  items,
  userId = null,
}) {
  const { data: orderId, error } = await supabase.rpc(
    "create_order_transaction",
    {
      p_customer_name: customerName,
      p_phone: phone,
      p_address: address,
      p_items: items.map(({ productId, quantity }) => ({ productId, quantity })),
      p_user_id: userId,
    },
  );

  if (error) throwOrderError(error);
  return findById(orderId);
}

export async function findById(id) {
  const { data, error } = await supabase
    .from("orders")
    .select(ORDER_SELECT)
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  return data ? formatOrder(data) : undefined;
}

export async function findAll(status) {
  let query = supabase
    .from("orders")
    .select(ORDER_SELECT)
    .order("id", { ascending: false });

  if (status) query = query.eq("status", status);
  const { data, error } = await query;

  if (error) throw error;
  return data.map(formatOrder);
}

export async function updateStatus(id, status) {
  const { error } = await supabase.rpc("update_order_status_transaction", {
    p_order_id: id,
    p_status: status,
  });

  if (error) throwOrderError(error);
  const order = await findById(id);
  if (!order) throw new HttpError(404, "Không tìm thấy đơn hàng");
  return order;
}
