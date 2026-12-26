MEDLIBRARY — MVP BOSHLANG‘ICH LOYIHASI

Nima bor:
- MedLibrary nomi va dizayni bilan bosh sahifa
- 4 ta yo‘nalish bo‘limi
- Cloudflare Pages uchun umumiy login-parol middleware kodi

Hozircha nima yo‘q:
- Sayt internetga joylashtirilmagan
- PDF katalogi to‘ldirilmagan
- Administrator paneli va ko‘p muassasali obuna tizimi hali ishlab chiqilmagan

Internetga chiqarish:
1. Cloudflare hisobini oching.
2. Pages loyihasini yarating va ushbu ZIP faylni deploy qiling.
3. Pages > Settings > Variables and Secrets ichida KUTUBXONA_USER va KUTUBXONA_PASS ni Secret sifatida kiriting.
4. Deploy qiling. Cloudflare loyiha-nomi.pages.dev manzilini beradi.

XAVFSIZLIK:
- Login/parolni HTML yoki JavaScript fayllariga yozmang.
- Kuchli, taxmin qilish qiyin parol tanlang.
- Umumiy login-parolni ko‘p odam ishlatsa, uni davriy almashtiring.
- Fayllarni internetga joylashdan oldin tarqatish huquqini tekshiring.

Keyingi bosqichlarda PDF yuklash/admin paneli, fanlar bo‘yicha qidiruv, alohida muassasa sahifalari va obuna tizimi qo‘shiladi.
