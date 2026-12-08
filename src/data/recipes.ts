export type Credit = {
  author: string;
  license: string;
  /** Pexels 照片頁 */
  source: string;
};

export type Recipe = {
  slug: string;
  name: string;
  /** 大分類：主食、小菜、湯品、甜點、其他 */
  category: string;
  time: string;
  note: string;
  /** public/ 底下的照片路徑 */
  photo: string;
  /** 照片載入前與卡片的底色（暖色系） */
  tone: string;
  /** 標籤，例如「吐司」「雞蛋」 */
  tags: string[];
  /** 份量 */
  serves: string;
  ingredients: string[];
  steps: string[];
  credit: Credit;
};

export const getRecipe = (slug: string) => recipes.find((r) => r.slug === slug);

/** 顯示用的時間：「50 分」補成「50 分鐘」；「4 小時」維持原樣 */
export const formatTime = (time: string) => (time.endsWith("分") ? `${time}鐘` : time);

export const recipeNo = (recipe: Recipe) =>
  String(recipes.indexOf(recipe) + 1).padStart(2, "0");

/** 所有標籤（依出現次數排序） */
export const allTags = () => {
  const count = new Map<string, number>();
  for (const r of recipes) for (const t of r.tags) count.set(t, (count.get(t) ?? 0) + 1);
  return [...count.entries()].sort((a, b) => b[1] - a[1]).map(([tag, n]) => ({ tag, count: n }));
};

export const recipesByTag = (tag: string) => recipes.filter((r) => r.tags.includes(tag));

export const categories = ["全部", "主食", "小菜", "湯品", "甜點", "其他"];

const pexels = (author: string, id: string): Credit => ({
  author,
  license: "Pexels License",
  source: `https://www.pexels.com/photo/${id}/`,
});

// 照片皆來自 Pexels（public/images 原圖縮小後放在 public/recipes）
export const recipes: Recipe[] = [
  {
    slug: "japanese-curry-rice",
    name: "日式咖哩飯",
    category: "主食",
    tags: ["雞肉", "燉煮", "便當菜", "日式"],
    time: "50 分",
    note: "咖哩塊關火後再放，才不會結塊。",
    photo: "/recipes/japanese-curry-rice.jpg",
    serves: "3–4 人份",
    ingredients: ["雞腿肉 2 片", "馬鈴薯 2 顆", "紅蘿蔔 1 條", "洋蔥 1 顆", "咖哩塊 半盒", "蘋果泥 2 大匙", "白飯 適量"],
    steps: [
      "雞腿肉、馬鈴薯、紅蘿蔔切成一口大小，洋蔥切絲。",
      "洋蔥炒到金黃軟化，加入雞肉煎到表面變色，再放入根莖類拌炒。",
      "加水淹過食材，煮滾後撈去浮沫，小火燉 20 分鐘到馬鈴薯變軟。",
      "關火放入咖哩塊與蘋果泥攪到融化，再開小火煮 5 分鐘到濃稠，盛在白飯旁。",
    ],
    tone: "#efebe5",
    credit: pexels("Cats Coming", "4611424"),
  },
  {
    slug: "tonkatsu-don",
    name: "炸豬排丼",
    category: "主食",
    tags: ["豬肉", "炸物", "日式", "一人份"],
    time: "30 分",
    note: "豬排邊緣的筋要切斷，炸的時候才不會捲起來。",
    photo: "/recipes/tonkatsu-don.jpg",
    serves: "1 人份",
    ingredients: ["豬里肌排 1 片（約 1.5 公分厚）", "麵粉、蛋液、麵包粉 適量", "白飯 1 碗", "醬油 1 大匙", "味醂 1 大匙", "海苔絲、蔥花 少許"],
    steps: [
      "豬排切斷邊緣的筋，用肉槌兩面輕拍，撒鹽與胡椒醃 10 分鐘。",
      "依序沾上麵粉、蛋液、麵包粉，170°C 炸 4 分鐘，撈起靜置 2 分鐘，再以 180°C 回炸 1 分鐘逼油。",
      "醬油、味醂加 2 大匙水煮滾，做成丼飯醬汁。",
      "豬排切條鋪在白飯上，淋上醬汁，撒海苔絲與蔥花。",
    ],
    tone: "#eceae6",
    credit: pexels("Cohesion Singapore", "15985538"),
  },
  {
    slug: "sesame-chicken-noodles",
    name: "雞絲涼麵",
    category: "主食",
    tags: ["雞肉", "麵食", "夏天", "快速"],
    time: "25 分",
    note: "醬汁加一點烏醋，清爽不膩。",
    photo: "/recipes/sesame-chicken-noodles.jpg",
    serves: "2 人份",
    ingredients: ["涼麵 2 份", "雞胸肉 1 片", "小黃瓜 1 條", "紅蘿蔔 半條", "芝麻醬 3 大匙", "醬油 1 大匙", "烏醋 1 小匙", "蒜泥 少許"],
    steps: [
      "雞胸肉水滾後放入，關火燜 15 分鐘，放涼後剝成絲。",
      "小黃瓜、紅蘿蔔切絲；麵條煮熟後過冰水，瀝乾拌一點香油防黏。",
      "芝麻醬加溫水調開，拌入醬油、烏醋與蒜泥。",
      "麵上鋪雞絲與蔬菜絲，淋上醬汁拌勻。",
    ],
    tone: "#efece7",
    credit: pexels("Polina Tankilevitch", "5848505"),
  },
  {
    slug: "honey-glazed-wings",
    name: "蜂蜜醬烤雞翅",
    category: "小菜",
    tags: ["雞肉", "烤箱", "下酒菜"],
    time: "40 分",
    note: "最後五分鐘再刷蜂蜜，表面才不會烤焦。",
    photo: "/recipes/honey-glazed-wings.jpg",
    serves: "2–3 人份",
    ingredients: ["二節翅 10 支", "醬油 2 大匙", "米酒 1 大匙", "蒜泥 1 小匙", "蜂蜜 2 大匙", "白芝麻 少許"],
    steps: [
      "雞翅兩面各劃兩刀，用醬油、米酒、蒜泥醃 2 小時以上。",
      "烤盤鋪烘焙紙，雞翅皮面朝上，200°C 烤 20 分鐘。",
      "翻面再烤 10 分鐘，取出刷上蜂蜜。",
      "再烤 5 分鐘到表面油亮，出爐撒白芝麻。",
    ],
    tone: "#efe9e1",
    credit: pexels("Cats Coming", "2928386"),
  },
  {
    slug: "smashed-cucumber",
    name: "涼拌小黃瓜",
    category: "小菜",
    tags: ["蔬菜", "夏天", "快速", "冷藏"],
    time: "10 分",
    note: "用刀背拍裂，比切的更容易入味。",
    photo: "/recipes/smashed-cucumber.jpg",
    serves: "2 人份",
    ingredients: ["小黃瓜 3 條", "鹽 1 小匙", "蒜末 2 瓣", "辣椒 1 根", "醬油 1 大匙", "烏醋 1 大匙", "香油 1 小匙"],
    steps: [
      "小黃瓜用刀背拍裂，切成段，撒鹽抓勻靜置 10 分鐘。",
      "倒掉釋出的水分，稍微擠乾。",
      "加入蒜末、辣椒、醬油、烏醋與香油拌勻。",
      "冷藏 30 分鐘後更入味。",
    ],
    tone: "#eceeea",
    credit: pexels("Polina Tankilevitch", "5848502"),
  },
  {
    slug: "spicy-clam-soup",
    name: "辣味蛤蜊湯",
    category: "湯品",
    tags: ["海鮮", "韓式", "冬天", "快速"],
    time: "25 分",
    note: "蛤蜊一開口就關火，肉才不會縮。",
    photo: "/recipes/spicy-clam-soup.jpg",
    serves: "2–3 人份",
    ingredients: ["蛤蜊 400g", "鮮蝦 6 隻", "韓式辣椒醬 1 大匙", "辣椒粉 1 小匙", "洋蔥 半顆", "蒜末 1 大匙", "韭菜 1 小把"],
    steps: [
      "蛤蜊泡鹽水吐沙 1 小時；鮮蝦剪鬚去腸泥。",
      "熱油炒香蒜末與洋蔥，加入辣椒醬與辣椒粉炒出紅油。",
      "倒入 800ml 水煮滾，先放鮮蝦煮 2 分鐘。",
      "放入蛤蜊，開口後立刻關火，鋪上韭菜段上桌。",
    ],
    tone: "#f0e9e4",
    credit: pexels("King David", "4629324"),
  },
  {
    slug: "tomato-broccoli-egg-soup",
    name: "蔬菜蛋花湯",
    category: "湯品",
    tags: ["雞蛋", "番茄", "蔬菜", "快速"],
    time: "15 分",
    note: "蛋液繞圈倒入，等十秒再攪，蛋花才會漂亮。",
    photo: "/recipes/tomato-broccoli-egg-soup.jpg",
    serves: "2 人份",
    ingredients: ["牛番茄 1 顆", "綠花椰菜 半顆", "大白菜 3 片", "雞蛋 2 顆", "雞高湯 600ml", "鹽、白胡椒 適量"],
    steps: [
      "番茄切塊，花椰菜切小朵，大白菜切段。",
      "高湯煮滾，先放番茄與白菜煮 5 分鐘。",
      "加入花椰菜煮 2 分鐘，以鹽調味。",
      "蛋液繞圈倒入，靜置 10 秒後輕輕推開，撒白胡椒。",
    ],
    tone: "#edeee9",
    credit: pexels("RDNE Stock project", "6646159"),
  },
  {
    slug: "minestrone",
    name: "義式番茄湯",
    category: "湯品",
    tags: ["番茄", "蔬菜", "燉煮", "冬天"],
    time: "45 分",
    note: "豆子壓碎幾顆一起煮，湯會自然變濃。",
    photo: "/recipes/minestrone.jpg",
    serves: "4 人份",
    ingredients: ["番茄罐頭 1 罐", "白腰豆 1 罐", "洋蔥 1 顆", "紅蘿蔔 1 條", "西洋芹 2 根", "蒜 2 瓣", "巴西里 少許"],
    steps: [
      "洋蔥、紅蘿蔔、西洋芹切丁，用橄欖油炒軟，加入蒜末。",
      "倒入番茄罐頭與 800ml 水，煮滾後轉小火 20 分鐘。",
      "加入瀝乾的白腰豆，壓碎其中幾顆，再煮 10 分鐘。",
      "以鹽與黑胡椒調味，盛碗後撒上巴西里，配烤麵包吃。",
    ],
    tone: "#efebe6",
    credit: pexels("Polina Tankilevitch", "8599863"),
  },
  {
    slug: "herbal-chicken-soup",
    name: "香菇蟲草花雞湯",
    category: "湯品",
    tags: ["雞肉", "養生", "燉煮", "冬天"],
    time: "60 分",
    note: "乾香菇的泡發水別倒掉，加進湯裡最香。",
    photo: "/recipes/herbal-chicken-soup.jpg",
    serves: "3–4 人份",
    ingredients: ["雞腿 2 隻（或雞胸肉片）", "乾香菇 6 朵", "蟲草花 15g", "鴻喜菇 1 包", "老薑 5 片", "紅棗 6 顆", "米酒 1 大匙", "鹽 適量"],
    steps: [
      "乾香菇泡溫水 30 分鐘，泡發水留著；蟲草花稍微沖洗。",
      "雞肉冷水下鍋汆燙，撈起洗淨。",
      "所有材料（鴻喜菇除外）與香菇水放進鍋中，加水淹過，小火燉 40 分鐘。",
      "加入鴻喜菇再煮 5 分鐘，淋米酒，以鹽調味。",
    ],
    tone: "#efe9e1",
    credit: pexels("ivi nnnnnn", "35634366"),
  },
  {
    slug: "berry-cheesecake",
    name: "莓果起司蛋糕",
    category: "甜點",
    tags: ["烘焙", "莓果", "冷藏", "烤箱"],
    time: "90 分",
    note: "烤完留在烤箱裡慢慢降溫，表面比較不會裂。",
    photo: "/recipes/berry-cheesecake.jpg",
    serves: "6 吋 1 個",
    ingredients: ["奶油乳酪 250g", "細砂糖 60g", "雞蛋 2 顆", "鮮奶油 100ml", "消化餅 100g", "融化奶油 40g", "綜合莓果 200g"],
    steps: [
      "消化餅壓碎拌入融化奶油，壓實在模具底部，冷藏定型。",
      "奶油乳酪退冰打軟，依序加入糖、蛋、鮮奶油拌勻，拌入一半莓果。",
      "倒入模具，160°C 水浴烤 50 分鐘，關火後留在烤箱 30 分鐘。",
      "剩下的莓果加一匙糖煮成果醬，冷藏一晚後鋪在蛋糕上。",
    ],
    tone: "#efeaea",
    credit: pexels("Karola G", "4040691"),
  },
  {
    slug: "caramel-pudding",
    name: "焦糖布丁",
    category: "甜點",
    tags: ["雞蛋", "烘焙", "冷藏"],
    time: "60 分",
    note: "水浴烘烤，口感才會滑順。",
    photo: "/recipes/caramel-pudding-latte.jpg",
    serves: "4 杯",
    ingredients: ["雞蛋 3 顆", "牛奶 300ml", "細砂糖 40g（布丁液）", "細砂糖 60g（焦糖）", "香草精 少許"],
    steps: [
      "砂糖加一點水煮成琥珀色焦糖，倒入杯底。",
      "牛奶加糖溫熱到糖融化，慢慢倒入打散的蛋液中拌勻。",
      "布丁液過篩兩次，倒入杯中，表面泡泡用火槍或湯匙去除。",
      "烤盤注入熱水，150°C 水浴烘烤 40 分鐘，冷藏一晚後倒扣。",
    ],
    tone: "#e9e5df",
    credit: pexels("spotwizardlee", "9060062"),
  },
  {
    slug: "tiramisu",
    name: "提拉米蘇",
    category: "甜點",
    tags: ["免烤", "咖啡", "冷藏"],
    time: "30 分",
    note: "手指餅乾快速沾一下咖啡就好，泡太久會糊。",
    photo: "/recipes/tiramisu.jpg",
    serves: "4 人份",
    ingredients: ["馬斯卡彭 250g", "蛋黃 3 顆", "細砂糖 50g", "鮮奶油 150ml", "手指餅乾 1 包", "濃縮咖啡 150ml", "可可粉 適量"],
    steps: [
      "蛋黃加糖隔水打發到顏色變淺、濃稠。",
      "拌入馬斯卡彭，再拌入打到六分發的鮮奶油。",
      "手指餅乾快速沾咖啡，鋪一層在容器底，抹上一層乳酪糊，重複兩次。",
      "冷藏 6 小時以上，食用前篩上可可粉。",
    ],
    tone: "#eeebe6",
    credit: pexels("Cats Coming", "10170054"),
  },
  {
    slug: "berry-panna-cotta",
    name: "莓果義式奶酪",
    category: "甜點",
    tags: ["免烤", "莓果", "冷藏"],
    time: "20 分",
    note: "吉利丁泡軟再放，奶酪才會滑嫩不結塊。",
    photo: "/recipes/berry-panna-cotta.jpg",
    serves: "4 杯",
    ingredients: ["鮮奶油 200ml", "牛奶 200ml", "細砂糖 40g", "吉利丁片 2 片", "香草精 少許", "綜合莓果 150g", "砂糖 20g（莓果醬）"],
    steps: [
      "吉利丁片泡冰水 5 分鐘到軟。",
      "鮮奶油、牛奶、糖小火加熱到糖融化，關火放入擰乾的吉利丁與香草精拌勻。",
      "過篩後倒入杯中，冷藏 4 小時到凝固。",
      "莓果加糖煮到微稠放涼，鋪在奶酪上，點綴一小枝迷迭香。",
    ],
    tone: "#f0eaea",
    credit: pexels("Cats Coming", "4428355"),
  },
  {
    slug: "green-apple-mousse",
    name: "青蘋果慕斯",
    category: "甜點",
    tags: ["免烤", "蘋果", "冷藏", "下午茶"],
    time: "3 小時",
    note: "模具用半圓矽膠模，脫模後淋面才會光滑。",
    photo: "/recipes/green-apple-mousse.jpg",
    serves: "6 個",
    ingredients: ["青蘋果 2 顆", "奶油乳酪 150g", "鮮奶油 150ml", "細砂糖 50g", "吉利丁片 3 片", "白巧克力 100g（淋面）", "抹茶粉 少許（淋面）", "奶酥餅乾底 6 片"],
    steps: [
      "青蘋果切小丁，加 20g 糖煮到軟化成內餡，放涼。",
      "奶油乳酪加糖打軟，拌入融化的吉利丁，再拌入打到六分發的鮮奶油。",
      "慕斯糊擠進半圓模具，中間放蘋果內餡，蓋上餅乾底，冷凍 2 小時。",
      "白巧克力加抹茶粉融化做成淋面，淋在脫模的慕斯上，插上白巧克力片當蘋果梗。",
    ],
    tone: "#eef0ea",
    credit: pexels("Anat Landa", "38431267"),
  },
  {
    slug: "shokupan",
    name: "生吐司",
    category: "其他",
    tags: ["吐司", "烘焙", "早餐"],
    time: "4 小時",
    note: "加了鮮奶油和蜂蜜，不烤直接吃也很柔軟。",
    photo: "/recipes/shokupan.jpg",
    serves: "1 條（12 兩）",
    ingredients: ["高筋麵粉 300g", "鮮奶油 60ml", "牛奶 150ml", "蜂蜜 20g", "細砂糖 15g", "鹽 5g", "速發酵母 3g", "無鹽奶油 20g"],
    steps: [
      "奶油以外的材料揉成團，再加入奶油揉到可以拉出薄膜。",
      "室溫發酵 60 分鐘到兩倍大，分成三份滾圓，鬆弛 15 分鐘。",
      "擀開捲起放入吐司模，二次發酵到模具九分滿。",
      "蓋上蓋子，180°C 烤 35 分鐘，出爐立刻脫模放涼。",
    ],
    tone: "#f0ebe3",
    credit: pexels("Cats Coming", "6594575"),
  },
  {
    slug: "matcha-orange-bread",
    name: "抹茶橙皮吐司",
    category: "其他",
    tags: ["吐司", "烘焙", "抹茶"],
    time: "4 小時",
    note: "橙皮丁在最後整形時才捲進去，麵團才不會染色。",
    photo: "/recipes/matcha-orange-bread.jpg",
    serves: "2 條（小吐司模）",
    ingredients: ["高筋麵粉 280g", "抹茶粉 10g", "牛奶 190ml", "細砂糖 25g", "鹽 4g", "速發酵母 3g", "無鹽奶油 20g", "糖漬橙皮丁 80g"],
    steps: [
      "麵粉與抹茶粉先混合過篩，加入牛奶、糖、鹽、酵母揉成團，再加奶油揉到出膜。",
      "室溫發酵 60 分鐘，分成兩份滾圓，鬆弛 15 分鐘。",
      "擀開後鋪上橙皮丁，捲起放入吐司模，二次發酵到模具八分滿。",
      "表面篩一點高筋麵粉，割出葉子紋路，180°C 烤 25 分鐘。",
    ],
    tone: "#eceee8",
    credit: pexels("Cats Coming", "7774550"),
  },
  {
    slug: "butter-cookies",
    name: "奶油擠花餅乾",
    category: "其他",
    tags: ["烘焙", "下午茶", "烤箱"],
    time: "40 分",
    note: "奶油打到泛白蓬鬆，餅乾才會酥。",
    photo: "/recipes/butter-cookies.jpg",
    serves: "約 30 片",
    ingredients: ["無鹽奶油 120g", "糖粉 40g", "鹽 1g", "蛋白 25g", "低筋麵粉 140g", "可可粉 10g（巧克力口味）"],
    steps: [
      "奶油室溫軟化，加糖粉與鹽打到泛白蓬鬆。",
      "分次加入蛋白拌勻，篩入麵粉（巧克力口味換 10g 為可可粉）拌到無粉粒。",
      "裝入擠花袋，用星形花嘴在烤盤上擠出花圈。",
      "170°C 烤 15–18 分鐘到邊緣上色，放涼後裝罐密封。",
    ],
    tone: "#eeebe7",
    credit: pexels("Cats Coming", "7541729"),
  },
];
