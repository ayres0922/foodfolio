import { getRecipe, type Recipe } from "./recipes";

export type JournalEntry = {
  /** 網址代號：/journal/[slug] */
  slug: string;
  date: string;
  title: string;
  /** 列表上顯示的一句話摘要 */
  text: string;
  /** 成品照片（public/ 底下） */
  photo: string;
  /** 這次參考的食譜 */
  recipeSlug: string;
  /** 心得全文，一個字串一段 */
  body: string[];
  /** 下次想調整的地方 */
  nextTime: string[];
};

// 隨筆：記錄做好的成品與心得。照片來自 Pexels（public/journal），之後換成自己拍的成品照即可
export const journal: JournalEntry[] = [
  {
    slug: "first-shokupan",
    date: "2026.12.06",
    title: "第一條沒有塌腰的生吐司",
    text: "出爐的那一刻整間屋子都是奶香，切開時還冒著熱氣。",
    photo: "/journal/first-shokupan.jpg",
    recipeSlug: "shokupan",
    body: [
      "之前烤的吐司，脫模後側邊總會往內凹。查了很多資料，才知道是烤不夠久，加上出爐後沒有馬上震一下讓蒸氣散出去。",
      "這次揉麵揉到能拉出很薄的膜，二發也耐心等到模具九分滿才進烤箱。多烤了三分鐘，表面是很漂亮的焦糖色。",
      "出爐後連模具往桌上敲了一下，立刻脫模側放。放涼之後四邊都是直的，終於不再塌腰。",
      "第一片什麼都沒抹，直接撕著吃。鮮奶油跟蜂蜜的香味很明顯，組織像棉花一樣軟。",
    ],
    nextTime: ["蜂蜜可以多加 5g，表皮顏色會更深一點", "試試把一半牛奶換成優格"],
  },
  {
    slug: "herbal-chicken-soup",
    date: "2026.11.22",
    title: "換季的時候，燉一鍋暖身雞湯",
    text: "香菇、蟲草花和老薑慢慢燉，喝完整個人都暖起來了。",
    photo: "/journal/herbal-chicken-soup.jpg",
    recipeSlug: "herbal-chicken-soup",
    body: [
      "這陣子早晚溫差大，連續幾天都覺得有點累，喉嚨也乾乾的。家人說換季要好好補一下，就決定燉一鍋雞湯。",
      "乾香菇前一晚就先泡著，泡發的水是整鍋湯的靈魂。蟲草花在南北貨行買的，金黃色的細絲煮起來湯色很漂亮，也帶一點淡淡的甜味。",
      "沒有加任何調味料，只靠香菇、老薑和紅棗慢慢燉出味道。起鍋前淋一點米酒，香氣一下子就出來了。",
      "配著一壺熱茶，一碗接一碗地喝。湯很清，不會油膩，喝完身體從裡到外都暖了起來。",
    ],
    nextTime: ["紅棗可以先劃開，甜味比較容易釋出", "試試加幾片山藥，口感會更豐富"],
  },
  {
    slug: "pudding-and-latte",
    date: "2026.11.15",
    title: "布丁配一杯拿鐵的下午",
    text: "這次在布丁上放了一球香草冰淇淋，焦糖沿著邊緣慢慢流下來。",
    photo: "/journal/pudding-latte-afternoon.jpg",
    recipeSlug: "caramel-pudding",
    body: [
      "做布丁失敗過好幾次，不是有氣孔，就是倒扣時整個塌掉。這次決定每一步都放慢。",
      "布丁液過篩了兩次，表面的泡泡也一個一個用湯匙撈掉。烤盤注入熱水後，把溫度降到 150 度慢慢烤，出爐時中間還會輕輕晃動。",
      "冷藏一整晚之後倒扣，焦糖完整地流下來。最後在上面放一小球香草冰淇淋，再點一片薄荷葉，看起來就像咖啡廳的甜點。",
      "週六下午泡了一杯拿鐵，坐在窗邊慢慢吃完。口感比之前做的都滑，這個配方會一直留著。",
    ],
    nextTime: ["焦糖再煮深一點，苦甜的層次會更好", "冰淇淋要等布丁上桌前才放，才不會融得太快"],
  },
  {
    slug: "leftover-toast",
    date: "2026.11.09",
    title: "剩下的吐司，變成下午茶",
    text: "放了兩天的生吐司切厚片，抹上優格和莓果醬，又是新的一盤。",
    photo: "/journal/leftover-toast-tea.jpg",
    recipeSlug: "shokupan",
    body: [
      "一條吐司一個人吃不完，到了第三天邊邊開始有點乾。捨不得丟，想試試看能不能變成別的東西。",
      "切成兩公分的厚片，用平底鍋把兩面煎到微脆，中間還是軟的。",
      "上面放一匙希臘優格，再淋上之前煮起司蛋糕時多煮的莓果醬，旁邊擺一小束乾燥花，拍起來很有下午茶的感覺。",
      "酸酸甜甜的，比剛出爐的時候還好吃。之後吐司剩下，大概都會這樣處理。",
    ],
    nextTime: ["煎的時候抹一點奶油，香氣會更好", "優格換成馬斯卡彭也許更濃郁"],
  },
];

export const getJournal = (slug: string) => journal.find((e) => e.slug === slug);

export const journalRecipe = (entry: JournalEntry): Recipe | undefined =>
  getRecipe(entry.recipeSlug);
