# "5 ways to read more instead of scrolling": BookTok native ad (Pinterest / TikTok carousel)

The same pin, format, photo, colours and typography as the original "I bought a Kindle" pin, with a new headline. Seven photo slides: a cover, one slide per tip (the five tips are ad-free and brand-free), and the advertisement as its own clearly labelled last slide (Kindle Paperwhite + code OLA20).

| File | What it is |
|---|---|
| `sample-material.pdf` | **2-page sample-material sheet** in the same layout as the main campaign: 3 phone mock-ups (TikTok feed, comments, Pinterest pin) with headline, caption, call to action and disclosure cards; then the 7 slides, the colour palette with hex codes, type, visual concept and insight |
| `sample-material-instagram.pdf` | **Instagram version** (2 pages, same layout): feed carousel, story and comments mock-ups with hook, caption, call to action and disclosure; then the 3 story frames, the lock-screen freebie, metrics and palette |
| `instagram/post-1…7.png` | The 7 slides at Instagram's 3:4 size (1080 × 1440) |
| `instagram/story-1…3.png`, `instagram/lock-screen-freebie.png` | Stories (1080 × 1920): post + poll, the ad part (Kindle) + question sticker, code + link sticker + countdown; the lock screen (1080 × 2340) sent by DM to everyone who comments READ |
| `mockups/instagram-*.png` | Instagram phone mock-ups (source: `source/instagram-mockups.html`, `source/instagram-stories.html`) |
| `mockups/tiktok-feed.png`, `tiktok-comments.png`, `pinterest-pin-page.png` | The phone mock-ups used on the sheet (source: `source/app-mockups.html`) |
| `carousel/slide-1…7.png` | The 7-slide carousel (cover, 5 tips, the ad) (1080 × 1452, the pin's original 3:4 format) |
| `mockups/pinterest-pin.png` | The pin in the Pinterest app (dark mode), as in the reference screenshot |
| `canva/` | Images placed in the team's Canva deck (slides 5–8): one phone template per platform (`t-*.png`), the key photo band for the visual-identity slide, and the ready photos (all 7 slides and the 3 stories). Built by `source/canva-images.py` |
| `source/carousel.html`, `source/pin-mockup.html`, `source/sample-material.html` | Editable sources. `img/cover-clean.jpg` is the original photo with the old text and the Pinterest buttons removed |

## Instagram version

Same photo, headline, slides and code, adapted to how Instagram works: the carousel is posted at 3:4 with the "Paid partnership with amazon" label and boosted as a partnership ad; three stories the same evening (post + poll "last night you… read / scrolled", the labelled ad part ("my 1 am helper", Kindle) + question sticker "what's your 1 am book?", the OLA20 ticket + link sticker to amazon.pl + countdown to 15.02.2027); and a keyword CTA, "comment READ", which sends a free lock-screen wallpaper by DM ("read first ♡ scroll later" + the 5 tips, no brand, no code). Metrics: saves and shares per reach, READ comments → DMs, link-sticker taps, countdown reminders, OLA20 redemptions, poll votes.

## Palette ("1 am lamp light", sampled from the creator's photo)

butter `#f3efb9` (headlines) · vanilla `#fbf8d8` (small text, labels) · lamp amber `#a9603a` · toffee `#834820` · cinnamon `#58290e` · cocoa `#3a2414` (ticket text) · 1 am black `#120d08`. Type: Inter Display Bold (headlines), Inter Light Italic (voice lines), JetBrains Mono (code).

## The carousel

1. **Cover:** "5 ways to read more / instead of scrolling at 1 am", "simple ones, i promise (+ one ad at the end) ♡"
2. **Tip 1, read before you scroll:** the first 10 minutes in bed are for pages, not the feed. the feed can wait. the plot can't.
3. **Tip 2, your phone sleeps in another room:** charge it in the kitchen. no phone in bed = no "just one more video".
4. **Tip 3, read on something that can't ping you:** a paper book, a library book, an e-reader with no apps. no notifications = no rabbit hole.
5. **Tip 4, 5 minutes still counts:** bus, queue, between lectures. keep a book in your bag, so a queue = 5 pages, not 5 tiktoks.
6. **Tip 5, make it social:** one buddy read a month with friends, a booktok TBR, and talk about the plot twist offline.
7. **The ad ("the ad part ♡ / my 1 am helper"):** Kindle Paperwhite: no apps, no notifications (tip 3), warm light for 1 am reading, lives in my bag (tip 4), battery lasts weeks. Ticket "−20% on Kindle Paperwhite, code **OLA20**, amazon.pl, until 15.02.2027, link in bio", plus "Reklama: paid partnership with Amazon. I earn a commission on code OLA20. paper books and the library work too: the 5 tips are free ♡"

Each slide is a different crop of the same photo, so the carousel reads as one evening.

**Caption:** 5 simple ways I read more and scroll less ♡ save this for your 2027 reading goal. which one are you trying first? 👇 code OLA20 = −20% on Kindle Paperwhite until 15.02 (link in bio) · #reklama #ad #booktok #booktokpolska #czytam #kindle #readingchallenge #screentime

**Disclosure:** "Reklama / #Ad · Paid partnership with Amazon" on every slide, plus the platform's paid-partnership label (Pinterest, and the TikTok content disclosure setting), following the UOKiK (2022) guidelines.

## BookTok research: what shaped the post

- **BookTok sells books, in Europe too.** In 2025, more than 50 million BookTok-recommended books were sold across six European markets, worth about €800 million (TikTok with NielsenIQ BookData and Media Control, March 2026); about 28 million in Germany alone. US estimates tie roughly 59 million print sales to BookTok (Circana data via TikTok; the year differs between sources).
- **The audience is young and female-skewed, and discovery happens online.** Polish data suggests 15–24-year-olds are far more likely than older readers to get book tips online (17% vs 2% for 40+; secondary source).
- **E-readers are part of the aesthetic.** "Kindle accessories" content has had billions of views on TikTok (Fast Company), and decorating your Kindle with cases and stickers is a trend of its own, which is why the cover shows a stickered Kindle.
- **Romance and "Kindle Unlimited tropes" dominate the conversation** (YouScan), but in Poland there is no Kindle Store or Kindle Unlimited. So the post sells the habit and the device, not the store.
- **Screen-time fatigue is real.** A 2025 survey of Gen Z readers found that wanting a "digital detox" is one reason they choose print. Everand's 2025 reading report found romance is the top genre for 18–24-year-olds. This is the insight: *I don't need more time to read. I need my phone to stop winning the last hour of the day.*
- **Formats that work:** saveable photo carousels with numbered tips, a personal hook (POV or "I did X"), soft lo-fi night lighting, and a question in the caption to drive comments.

Note: the BookTok-specific numbers come from TikTok-commissioned analyses and secondary sources. Use them as directional, and quote the TikTok newsroom release as the source.

## Sources

- TikTok Newsroom (19 March 2026), "#BookTok community helps sell more than 50 million books across Europe": https://newsroom.tiktok.com/booktok-community-50-million-books?lang=en-150
- Media Control, the same release: https://media-control-de.azurewebsites.net/booktok-community-helps-sell-more-than-50-million-books-across-europe.html
- Publishers Weekly (2026), "Print Book Sales Rose Slightly in 2025" (Circana BookScan): https://www.publishersweekly.com/pw/by-topic/industry-news/financial-reporting/article/99417-print-book-sales-rose-slightly-in-2025.html
- Fast Company, "How BookTok made the Kindle the internet's latest obsession": https://www.fastcompany.com/91184229/how-booktok-made-the-kindle-the-internets-latest-obsession
- YouScan, "BookTok Trends: Exploring Seasonal Reading Habits in the UK and USA": https://youscan.io/blog/booktok-trends/
- Newsweek, "Why Gen Z Is Obsessed With BookTok and Reading Romance": https://www.newsweek.com/entertainment/why-gen-z-is-obsessed-with-booktok-reading-romance-heated-rivalry-valentines-day-11515707
- CEO.com.pl, "BookTok. Jak TikTok wpływa na sprzedaż książek": https://ceo.com.pl/ekonomia-rekomendacji-praktyce-czego-commerce-marki-27243
- Biblioteka Narodowa (2026), *Stan czytelnictwa w Polsce w 2025 r.*
