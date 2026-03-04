type Category = "electronics" | "clothing" | "food";

interface Product {
  id: number;
  name: string;
  price: number;
  category: Category;
  description?: string;
  imageURL?: string;
}

type CartItem = {
  product: Product;
  quantity: number;
};

type OrderStatus = "pending" | "paid" | "shipped" | "delivered";

interface Order extends Product {
  orderId: string;
  items: CartItem[];
  totalPrice: number;
  status: OrderStatus;
}

interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  error: string | null;
}
