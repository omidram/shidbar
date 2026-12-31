export const STORE_NAMES = [
  "ادکا",
  "افق کوروش",
  "جانبو",
  "فامیلی مدرن",
  "فستیوال",
  "شهروند",
  "اسنپ",
  "امیران",
  "بهشتی",
  "خلیج فارس",
  "تارا",
  "دیلی مارکت",
  "والمارکت",
  "رفاه",
  "سرنا",
  "شیرین اصل",
  "هایپر سی هفت (عوشانک)",
  "هایپرسان (نجم خاورمیانه)",
  "هایپرفامیلی",
  "هایپرمی",
  "هایپر استار",
  "نمایندگان",
  "مینومارت",
  "میتاکیش",
  "مادر",
  "دزفول",
  "گندم",
  "شخص حقیقی",
  "متفرقه",
] as const;

export const WAREHOUSE_NAMES = [
  "انبار شورآباد",
  "انبار افسریه",
  "انبار فدایان",
  "انبار شهرک استقلال",
  "انبار شهریار",
] as const;

export const COST_TITLES = ["هزینه جانبی", "تخلیه", "مسیر", "معطلی"] as const;

export function isStoreName(value: string) {
  return (STORE_NAMES as readonly string[]).includes(value);
}

export function isWarehouseName(value: string) {
  return (WAREHOUSE_NAMES as readonly string[]).includes(value);
}
