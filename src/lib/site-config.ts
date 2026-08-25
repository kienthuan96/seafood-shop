export const siteConfig = {
  shopName: "Mực Biển Nhà Làm",
  scriptTagline: "Mang cả biển khơi về nơi thành phố.",
  heroEyebrow: "ĐẶC SẢN BIỂN CHUẨN VỊ",
  heroDescription:
    "Mỗi sản phẩm của Mực Biển Nhà Làm là một hành trình từ vùng biển tươi ngon nhất đến tay bạn — mực, tôm, cá sấy khô ăn liền, giữ trọn vị đậm đà của đại dương.",
  tagline: "Mực & hải sản ăn liền - đậm vị biển, giao tận nhà",
  aboutEyebrow: "VỀ CHÚNG TÔI",
  aboutTitle: "MANG CẢ BIỂN KHƠI VỀ NƠI THÀNH PHỐ",
  aboutParagraph:
    "Mực Biển Nhà Làm chuyên sản xuất hải sản khô ăn liền từ nguồn nguyên liệu tươi sống tuyển chọn tại các vùng biển Nha Trang, Phan Thiết, Cà Mau. Mỗi mẻ hàng được sơ chế, tẩm ướp và đóng gói thủ công ngay khi hải sản còn tươi nhất, giữ trọn hương vị đậm đà của biển cả.",
  features: [
    {
      icon: "🦑",
      title: "Nguyên liệu loại 1",
      description:
        "Mực, tôm, cá được tuyển chọn kích thước đều, tươi ngon, thu mua trực tiếp từ ngư dân.",
    },
    {
      icon: "🧂",
      title: "Chế biến sạch",
      description:
        "Tẩm ướp theo công thức gia truyền, không chất bảo quản, đóng gói hút chân không.",
    },
    {
      icon: "📦",
      title: "Đóng gói tiện lợi",
      description:
        "Ăn liền ngay khi mở túi, dễ dàng mang theo hoặc dùng làm quà biếu.",
    },
    {
      icon: "🚚",
      title: "Giao hàng tận nơi",
      description:
        "Đặt hàng nhanh qua Zalo, giao tận nhà trên toàn quốc trong 2-4 ngày.",
    },
  ],
  quote:
    "Mực Biển Nhà Làm mang tinh hoa hải sản biển cả đến từng bữa ăn, với nguyên liệu tuyển chọn và hương vị chuẩn nhà làm.",
  address: "123 Đường Trần Phú, TP. Nha Trang, Khánh Hòa",
  phone: "0909 123 456",
  zaloPhone: "0909123456",
  email: "lienhe@mucbiennhalam.vn",
  workingHours: "8:00 - 21:00, tất cả các ngày trong tuần",
};

export function zaloLink(phone: string = siteConfig.zaloPhone) {
  return `https://zalo.me/${phone.replace(/\s+/g, "")}`;
}

export function telLink(phone: string = siteConfig.phone) {
  return `tel:${phone.replace(/\s+/g, "")}`;
}
