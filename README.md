# The Passenger

Abubakir Abdurahmonovning shaxsiy portfolio sayti. Sayt ikki tilda ishlaydi: inglizcha va o‘zbekcha.
Sayt manzili: **https://abubakirabdurahmonov.github.io/**

Dizayn: kompyuterda chapda qotib turadigan panel (ism, menyu, havolalar), o‘ngda bo‘limlar.
Butun sayt bitta to‘q ko‘k palitrada, aksent — sovuq ko‘k (`#4C8DFF`). Shriftlar: Manrope va Inter.

Sayt oddiy HTML, CSS va JavaScript'da yozilgan. Framework ham, yig‘ish (build) jarayoni ham yo‘q:
`index.html` faylini brauzerda ochsangiz kifoya.

## Papkalar tuzilishi

```
index.html        Sahifa tuzilmasi, meta teglar (Google va ijtimoiy tarmoqlar uchun)
css/style.css     Barcha dizayn (ranglar, shriftlar, joylashuv)
js/data.js        BARCHA matn va shaxsiy ma’lumot — ikki tilda
js/main.js        data.js dagi ma’lumotni sahifaga chiqaradi, tilni almashtiradi
assets/
  favicon.svg           Brauzer yorlig‘idagi belgi (to‘q fonda ko‘k halqa)
  apple-touch-icon.png  iPhone bosh ekraniga qo‘shilganda chiqadigan belgi
  og-image.png          Telegram/Instagram/Facebook'da havola ulashilganda chiqadigan rasm
  photo.jpg             (ixtiyoriy) sizning rasmingiz — qo‘ysangiz, "AA" belgisi o‘rnida chiqadi
robots.txt        Qidiruv tizimlariga ruxsat va sitemap manzili
sitemap.xml       Google uchun sahifalar ro‘yxati
google6284758edf4702b0.html   Google Search Console tasdig‘i — O‘CHIRMANG
CLAUDE.md         Claude (AI yordamchi) uchun loyiha qoidalari
```

## Ma’lumotni qanday yangilash

Deyarli hamma narsa **`js/data.js`** faylida turadi: ism, yo‘l (route), loyihalar,
ko‘nikmalar, tillar, maqsadlar, tugmalar, sarlavhalar, xaritadagi yozuvlar.

Har bir matn ikki tilda yoziladi:

```js
status: { en: "In progress", uz: "Jarayonda" }
```

Ikkala tilda bir xil bo‘lsa (nomlar, brendlar), oddiy matn yozish mumkin: `title: "School 21"`.

Misollar:
- **Yangi loyiha qo‘shish** — `projects` ro‘yxatiga yangi `{ title, status, items }` qo‘shing.
- **Yo‘lga yangi bekat** — `route` ro‘yxatining boshiga qo‘shing va `now: true` ni yangi bekatga o‘tkazing.
- **Til darajasi** — `languages` dagi `level` (0–100) chiziq uzunligini belgilaydi.
- **Rasm** — kvadrat rasmni `assets/photo.jpg` nomi bilan qo‘ying (kamida 400×400 piksel). U avtomatik chiqadi.

Uchta joyni qo‘lda ham tekshirish kerak, chunki ular `index.html` ichida turadi:
1. **Chap paneldagi inglizcha matn** (shahar, ism, rol, shior) va Telegram/Instagram havolalari. Bu JavaScript o‘chiq bo‘lganda
   va Google uchun zaxira nusxa. `data.js` dagi `hero` ni o‘zgartirsangiz, buni ham yangilang
   (unutsangiz, brauzer konsolida ogohlantirish chiqadi).
2. **Meta teglar va JSON-LD** (`<head>` ichida) — Google va ulashish kartalari uchun.
3. **`assets/og-image.png`** — ism o‘zgarsa, rasmni ham yangilash kerak.

Muhim qoida: saytga faqat haqiqiy faktlarni yozing. O‘ylab topilgan yutuq, raqam yoki tajriba yo‘q.

## GitHub Pages'ga joylash

1. GitHub'da akkaunt oching (yoki mavjudiga kiring). Foydalanuvchi nomingizni (USERNAME) eslab qoling.
2. **`USERNAME.github.io`** nomli yangi ommaviy (Public) repository yarating.
   Nomi aynan shunday bo‘lsa, sayt `https://USERNAME.github.io/` manzilida ochiladi.
3. Fayllardagi `USERNAME` so‘zini o‘zingizning foydalanuvchi nomingizga almashtiring (pastda).
4. Kodni yuklang:
   ```bash
   git remote add origin https://github.com/USERNAME/USERNAME.github.io.git
   ```
   ```bash
   git push -u origin main
   ```
5. Repository → **Settings → Pages** → Source: **Deploy from a branch**, Branch: **main**, papka: **/ (root)** → Save.
6. 1–2 daqiqadan keyin sayt `https://USERNAME.github.io/` manzilida ochiladi.
7. (Ixtiyoriy) [Google Search Console](https://search.google.com/search-console)'ga saytni qo‘shing
   va `sitemap.xml` ni yuboring — Google saytni tezroq topadi.

### Sayt manzili qayerlarda yozilgan

Bu loyihada `USERNAME` allaqachon `abubakirabdurahmonov` ga almashtirilgan.
Manzil o‘zgarsa (masalan, boshqa akkauntga ko‘chirilsa), quyidagi joylarni yangilang.
Yangi loyihada esa `USERNAME` o‘rniga o‘z nomingizni yozasiz:

| Fayl | Nima |
|---|---|
| `index.html` | canonical, og:url, og:image, twitter:image, JSON-LD (`url` va `image`) |
| `sitemap.xml` | sayt manzili |
| `robots.txt` | sitemap manzili |

Hammasini bitta buyruq bilan almashtirish (`myname` o‘rniga o‘z nomingizni yozing):

```bash
sed -i 's/USERNAME/myname/g' index.html sitemap.xml robots.txt
```

macOS'da:

```bash
sed -i '' 's/USERNAME/myname/g' index.html sitemap.xml robots.txt
```

## Eski dizaynga qaytish

Birinchi (sariq, oq-qora) dizayn `v1-original` belgisi bilan saqlangan. Unga qaytish uchun loyiha papkasida bitta buyruq:

```bash
git revert --no-edit v1-original..HEAD && git push
```

Bu tarixni o‘chirmaydi: yangi dizayn o‘zgarishlarini bekor qiluvchi commitlar qo‘shadi, shuning uchun keyin yana qaytarish mumkin.
Diqqat: bu `v1-original` dan keyingi barcha o‘zgarishlarni qaytaradi (keyin `data.js` ga qo‘shilgan yangi ma’lumotlar ham).
