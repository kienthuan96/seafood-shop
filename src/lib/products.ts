export type Product = {
  id: string;
  slug: string;
  name: string;
  emoji: string;
  images: string[];
  price: number;
  unit: string;
  shortDescription: string;
  description: string;
  ingredients: string[];
  weight: string;
  shelfLife: string;
  origin: string;
};

export const products: Product[] = [
  {
    id: "1",
    slug: "muc-rim-me",
    name: "Mực Rim Me",
    emoji: "🦑",
    images: ["🦑", "🌶️", "🍽️"],
    price: 145000,
    unit: "gói 200g",
    shortDescription: "Mực khô rim sốt me chua ngọt, ăn liền không cần chế biến.",
    description:
      "Mực rim me được làm từ mực một nắng tuyển chọn, tẩm ướp sốt me chua ngọt đậm đà theo công thức gia truyền. Sản phẩm đóng gói hút chân không, ăn liền ngay khi mở túi, thích hợp làm món nhậu hoặc ăn vặt.",
    ingredients: ["Mực một nắng", "Me chua", "Đường", "Ớt", "Tỏi phi"],
    weight: "200g / gói",
    shelfLife: "6 tháng kể từ ngày sản xuất",
    origin: "Nha Trang, Khánh Hòa",
  },
  {
    id: "2",
    slug: "muc-mot-nang",
    name: "Mực Một Nắng",
    emoji: "🦑",
    images: ["🦑", "☀️", "🍽️"],
    price: 320000,
    unit: "gói 500g",
    shortDescription: "Mực một nắng nướng sẵn, thịt dai ngọt tự nhiên vị biển.",
    description:
      "Mực một nắng được phơi đúng một nắng để giữ trọn vị ngọt tự nhiên của mực tươi, sau đó nướng chín sẵn tiện lợi. Chỉ cần bóc túi và thưởng thức cùng tương ớt hoặc muối tiêu chanh.",
    ingredients: ["Mực tươi", "Muối biển"],
    weight: "500g / gói",
    shelfLife: "3 tháng, bảo quản ngăn đông",
    origin: "Phan Thiết, Bình Thuận",
  },
  {
    id: "3",
    slug: "tom-kho-chay-toi",
    name: "Tôm Khô Cháy Tỏi",
    emoji: "🦐",
    images: ["🦐", "🧄", "🍽️"],
    price: 185000,
    unit: "hũ 150g",
    shortDescription: "Tôm khô chiên giòn cháy tỏi, thơm lừng ăn liền.",
    description:
      "Tôm khô loại nhỏ được chiên giòn cùng tỏi phi vàng ươm, thơm nức mũi, có thể ăn liền hoặc dùng ăn cùng cơm, cháo, xôi. Đóng hũ tiện bảo quản và mang theo.",
    ingredients: ["Tôm khô", "Tỏi", "Dầu ăn", "Muối", "Đường"],
    weight: "150g / hũ",
    shelfLife: "4 tháng kể từ ngày sản xuất",
    origin: "Cà Mau",
  },
  {
    id: "4",
    slug: "hai-san-say-thap-cam",
    name: "Hải Sản Sấy Thập Cẩm",
    emoji: "🐟",
    images: ["🐟", "🦑", "🦐"],
    price: 210000,
    unit: "gói 250g",
    shortDescription: "Mực, cá cơm, tôm sấy giòn thập cẩm, ăn vặt đưa tay.",
    description:
      "Sự kết hợp của mực sấy, cá cơm sấy và tôm sấy giòn tan, tẩm gia vị vừa ăn. Món ăn vặt lý tưởng cho dân văn phòng, đi làm, đi học hoặc lai rai cùng bạn bè.",
    ingredients: ["Mực sấy", "Cá cơm sấy", "Tôm sấy", "Gia vị đặc chế"],
    weight: "250g / gói",
    shelfLife: "5 tháng kể từ ngày sản xuất",
    origin: "Vũng Tàu",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(price: number): string {
  return price.toLocaleString("vi-VN") + "đ";
}
