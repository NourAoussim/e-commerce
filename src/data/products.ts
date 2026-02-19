import { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "1",
    name: "Minimalist Ceramic Vase",
    slug: "minimalist-ceramic-vase",
    description:
      "Handcrafted ceramic vase with a matte finish. Perfect for a single stem or dried arrangements. 22cm height.",
    price: 48,
    image: `https://picsum.photos/seed/${"1"}/400/400`,
    category: "Home",
    inStock: true,
    rating: 4.8,
  },
  {
    id: "2",
    name: "Wool Blend Throw Blanket",
    slug: "wool-blend-throw-blanket",
    description:
      "Soft wool and cotton blend throw in a neutral oatmeal shade. 140×180cm. Machine washable.",
    price: 89,
    image: `https://picsum.photos/seed/${"2"}/400/400`,
    category: "Home",
    inStock: true,
    rating: 4.9,
  },
  {
    id: "3",
    name: "Leather Crossbody Bag",
    slug: "leather-crossbody-bag",
    description:
      "Full-grain leather crossbody with adjustable strap. Interior zip pocket. Tan or black.",
    price: 165,
    image: `https://picsum.photos/seed/${"3"}/400/400`,
    category: "Accessories",
    inStock: true,
    rating: 4.7,
  },
  {
    id: "4",
    name: "Wireless Over-Ear Headphones",
    slug: "wireless-over-ear-headphones",
    description:
      "Noise-cancelling over-ear headphones. 30hr battery, foldable design. Includes carry case.",
    price: 199,
    image: `https://picsum.photos/seed/${"4"}/400/400`,
    category: "Electronics",
    inStock: true,
    rating: 4.6,
  },
  {
    id: "5",
    name: "Organic Cotton Tee",
    slug: "organic-cotton-tee",
    description:
      "Unisex organic cotton t-shirt. Relaxed fit. Available in six colors. GOTS certified.",
    price: 32,
    image: `https://picsum.photos/seed/${"5"}/400/400`,
    category: "Apparel",
    inStock: true,
    rating: 4.5,
  },
  {
    id: "6",
    name: "Stoneware Coffee Set",
    slug: "stoneware-coffee-set",
    description:
      "Set of 4 stoneware mugs with 2 coasters. Dishwasher and microwave safe. Earth tones.",
    price: 56,
    image: `https://picsum.photos/seed/${"6"}/400/400`,
    category: "Home",
    inStock: true,
    rating: 4.8,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}
