import app from "./app.js";
import { supabase } from "./config/supabase.js";

const PORT = process.env.PORT || 4000;

try {
  const { error } = await supabase.from("products").select("id").limit(1);
  if (error) throw error;
  console.log("Đã kết nối Supabase");
} catch (error) {
  console.error("Không kết nối được Supabase:", error.message);
  process.exit(1);
}

app.listen(PORT, () => {
  console.log(`ShopMini API đang chạy tại http://localhost:${PORT}`);
});
