export type CreateOrderInput = {
  customerName: string;
  phone: string;
  address: string;
  items: Array<{
    productId: number;
    quantity: number;
  }>;
};

export type OrderReceipt = {
  id: number;
  total: number;
  status: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isOrderReceipt(value: unknown): value is OrderReceipt {
  return (
    isRecord(value) &&
    typeof value.id === "number" &&
    typeof value.total === "number" &&
    typeof value.status === "string"
  );
}

export async function createOrder(order: CreateOrderInput): Promise<OrderReceipt> {
  const response = await fetch("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order),
  });

  const payload: unknown = await response.json().catch(() => undefined);
  if (!response.ok) {
    const message =
      isRecord(payload) && typeof payload.message === "string"
        ? payload.message
        : `Không đặt được hàng (mã lỗi ${response.status})`;
    throw new Error(message);
  }

  if (!isOrderReceipt(payload)) {
    throw new Error("Máy chủ trả về thông tin đơn hàng không hợp lệ.");
  }

  return payload;
}
