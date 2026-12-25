// 事例ページの読み物部分（スラッグごと）。
// 書いてよいのは次の3つだけ：(1) faise-tokyo.ts と営業資料にある事実、(2) その数字から計算できること、(3) 日本市場の一般的な説明と Faise の考え方。
// お客様の発言・社内事情・途中の数字など、資料にないことは書かない。一般論は「この案件でこうした」と読めない書き方にする。
export type Point = { title: string; body: string }
export type CaseDepth = {
  background: string[] // 日本市場の背景
  why: Point[] // その進め方が日本で理にかなう理由
  numbers: (Point & { value: string })[] // 数字の読み解き（計算で出せるものだけ）
  lessons: Point[] // 読む人が自分のブランドで使えること
  fit: string[]
  notFit: string[]
  guides: { slug: string; title: string }[]
}

export const caseDepth: Record<string, CaseDepth> = {
  luxora: {
    background: [
      'Skincare shoppers in Japan rarely buy on the first visit. They read ingredients, compare prices across marketplaces, look for reviews and check that the seller can be trusted. A store that only shows products and prices loses most of them before checkout.',
      'That makes traffic expensive to waste. When fewer than 1 in 100 visitors buy, every extra yen of advertising mostly pays for people who leave. Fixing the store first makes each later yen work harder.',
    ],
    why: [
      { title: 'Conversion multiplies everything else', body: 'Ads, creators and email all send people to the same store. Raise the share of visitors who buy, and every one of those channels improves at once, without spending more on any of them.' },
      { title: 'Acquisition and retention pay for each other', body: 'Skincare runs out, so a happy buyer has a natural reason to come back. When second and third orders are planned from the start, a brand can afford to spend more to win the first one.' },
      { title: 'LINE reaches people email misses', body: 'LINE is the everyday messaging app in Japan. Splitting customers into segments, then using LINE and email together, lets a store send a reminder to people who are likely to need one and stay quiet with everyone else.' },
    ],
    numbers: [
      { value: '6.5 → 30.3', title: 'Orders per 1,000 visits', body: 'This is what a move from 0.65% to 3.03% means in practice. The same 1,000 visits now bring in more than four times as many orders.' },
      { value: '4.66× of 10×', title: 'How much came from conversion', body: 'Sales are visits, times conversion rate, times order value. Read over the same 12 months, a 4.66× rise in conversion leaves a factor of about 2.1 for more visits and larger orders. On that reading, conversion was the biggest single lever.' },
    ],
    lessons: [
      { title: 'Check your conversion rate before you raise your ad budget', body: 'If it is under 1%, start with the product page, the delivery and returns information, and the payment options. Then buy more traffic.' },
      { title: 'Design the second purchase before you launch', body: 'Decide what you will offer a first-time buyer, when, and on which channel. It is far easier to build this in than to add it once sales slow down.' },
      { title: 'Give one team the whole path', body: 'When ads, store and email sit with different vendors, each one can hit its own target while total sales stay flat. Put one person in charge of revenue, not of a channel.' },
    ],
    fit: ['You already have traffic in Japan, but few visitors buy', 'You sell something people use up and buy again', 'You can change your store, not just your ads'],
    notFit: ['You have no store or product page in Japanese yet. Start with localization', 'You sell only through marketplaces, where the page layout is fixed'],
    guides: [
      { slug: 'japan-ecommerce-market-entry', title: 'Entering the Japanese e-commerce market' },
      { slug: 'japanese-consumer-behavior-overseas-brands', title: 'How Japanese consumers decide what to buy' },
    ],
  },
  'power-station': {
    background: [
      'A power station is hard to sell with specifications alone. Watt-hours and output ratings mean little to someone who has never owned one. The question a buyer in Japan really asks is simpler: when would I use this?',
      'There are two strong answers. One is outdoor life, such as car camping. The other is preparing for power cuts after earthquakes and typhoons. Both are easier to show in a video than to explain on a product page.',
    ],
    why: [
      { title: 'Many creators show many situations', body: 'One celebrity gives you one story. A large group of creators can cover everything from car camping to home backup, so each viewer can find a scene that looks like their own life.' },
      { title: 'Organic posts work as a creative test', body: 'You learn which opening, scene and message hold attention before you put media budget behind them. The audience does the first round of selection.' },
      { title: 'Creator videos look at home in the feed', body: 'People scroll past things that look like advertising. A video filmed by a person, in a real place, earns a few more seconds, and those seconds are where the product gets explained.' },
    ],
    numbers: [
      { value: '~39%', title: 'More customers for the same budget', body: 'When cost per acquisition falls by 28%, the same spend buys about 1.39 times as many customers. That is the practical meaning of −28%.' },
      { value: '38.1M of 50M+', title: 'One Reel brought most of the views', body: 'Up to three quarters of all views came from a single video. This is normal in creator marketing, and it is the reason to cast widely. Nobody can reliably pick the winner in advance.' },
    ],
    lessons: [
      { title: 'Agree on ad rights before the shoot', body: 'If you may want to run a creator’s video as an ad, put the usage period, channels and editing rights in the first agreement. Asking after a video takes off costs more and takes longer.' },
      { title: 'Brief the situation, not the script', body: 'Give creators the scene and the one point that must be correct, such as capacity or safety. Let them choose the words. Their audience notices when they read someone else’s.' },
      { title: 'Compare CPA, not views', body: 'Views tell you what people watched. Cost per acquisition tells you what made them buy. Judge the ads on the second number, against the ads you were running before.' },
    ],
    fit: ['Your product is easier to understand when you see it in use', 'You already run ads in Japan and want a lower CPA', 'You can send products to a large number of creators'],
    notFit: ['You need every word of every post approved in advance', 'You don’t have a page in Japanese for the ads to lead to'],
    guides: [
      { slug: 'influencer-marketing-japan', title: 'Influencer marketing in Japan' },
      { slug: 'influencer-disclosure-rules-japan', title: 'Disclosure rules for sponsored posts in Japan' },
      { slug: 'pse-giteki-japan', title: 'PSE and Giteki: certification for electronics' },
    ],
  },
  'translation-earbuds': {
    background: [
      'A new kind of gadget from a brand nobody knows is a hard first sale in Japan. There are no reviews in Japanese yet, no shop to try it in, and no friend who already owns one. Retailers ask the same question as buyers: has it sold here before?',
      'Makuake answers that question in public. It is Japan’s leading crowdfunding platform for new products, and people visit it to find things that aren’t in shops yet. The page shows how much was raised and how many people backed it, so a good result becomes proof that anyone can check.',
    ],
    why: [
      { title: 'Early adopters are already there', body: 'On a marketplace, a new product competes on price and review count. On Makuake, being new is the reason people look. That suits a product that needs a few minutes of explanation.' },
      { title: 'An active account answers “is this brand real?”', body: 'Many people check a brand’s Instagram before they pay. An account in Japanese, with regular posts, shows that someone is there to answer questions after the sale.' },
      { title: 'The store catches demand after the campaign', body: 'A campaign ends on a fixed date, but articles and posts keep sending people. A localized store gives them somewhere to buy.' },
    ],
    numbers: [
      { value: '~¥51,000', title: 'Average pledge per backer', body: '¥32.4M from 630 backers. People committed a significant amount, in advance, to a new product. This was not demand for a cheap novelty.' },
      { value: '~¥300,000', title: 'The goal behind the 108×', body: 'Makuake goals are often set low, so the multiple alone can flatter a campaign. When you compare results, look at the amount raised and the number of backers first. Here, those are ¥32.4M and 630.' },
    ],
    lessons: [
      { title: 'Rewrite the page, don’t translate it', body: 'Makuake pages in Japan are long, and they explain who made the product, why, and how it fits into a normal day. A translated product sheet leaves most of a buyer’s questions open.' },
      { title: 'Sort out certification early', body: 'Wireless products need Giteki certification to be used in Japan, and many battery products need the PSE mark. Check both before you set a launch date.' },
      { title: 'Plan the week after the campaign', body: 'Decide in advance where late visitors can buy, at what price, and who answers questions in Japanese. The attention is highest when the campaign closes.' },
    ],
    fit: ['Your product is new to Japan and needs explaining', 'You want proof of demand before you talk to retailers', 'You can deliver on a fixed date after the campaign'],
    notFit: ['Your product is already widely sold in Japan', 'You need sales this month. A campaign takes time to prepare and to deliver'],
    guides: [
      { slug: 'makuake-japan-launch', title: 'How to launch on Makuake' },
      { slug: 'pse-giteki-japan', title: 'PSE and Giteki: certification for electronics' },
    ],
  },
  'k-beauty-viral-reels': {
    background: [
      'Korean beauty is one of the most crowded categories in Japan, and new brands arrive all the time. A brand nobody has heard of starts with nothing to lean on: no searches for its name, no reviews, no reason to be chosen over the product beside it.',
      'Single sponsored posts rarely change that. Viewers see a different face each time and forget the name. On Qoo10, where many young shoppers buy Korean cosmetics, rankings are public, so a brand that gets attention and sales at the same moment becomes visible to even more people.',
    ],
    why: [
      { title: 'An ambassador gives an unknown brand a face', body: 'People in Japan are careful with names they don’t know. A person they already enjoy watching, appearing for the brand again and again, gives them something familiar to start from.' },
      { title: 'Casting and content work as a set', body: 'Appointing an ambassador is only an announcement if nothing follows. When the series is planned at the same time as the casting, each post builds on the one before.' },
      { title: 'Concentrated attention helps a brand launch fast', body: 'Seven Reels with one person put the brand in front of the same audience many times. That is how awareness can build in a short time and not slowly over years.' },
    ],
    numbers: [
      { value: '14M+', title: 'Average views per Reel', body: '100M+ views across 7 Reels. The best one reached 22.8M, less than a quarter of the total. The result came from the series, not from one lucky video.' },
      { value: '1 creator', title: 'Behind all 7 Reels', body: 'The usual advice is to spread a budget over many people. For a brand nobody knows yet, one well-chosen person seen many times can do more.' },
    ],
    lessons: [
      { title: 'Plan the content before you sign the ambassador', body: 'Decide what the person will do in the first posts, and what comes after. If you can’t describe the series, it is too early to choose the face.' },
      { title: 'Choose by fit and audience, not by category', body: 'Here the ambassador was an entertainment creator, not a beauty specialist. Ask whose audience you want and how that person makes them react.' },
      { title: 'Have stock and a store page ready', body: 'When awareness rises quickly, people look for the product at once. Your marketplace page, price and inventory should be in place before the first post.' },
    ],
    fit: ['Your brand is unknown in Japan and you want to launch fast', 'You can commit to one person and a series, not a single post', 'You are in a crowded category where every post looks the same'],
    notFit: ['You want to test many creators with a small budget first', 'You need precise product claims in every post'],
    guides: [
      { slug: 'korean-cosme-japan-success-case', title: 'How Korean cosmetics grew in Japan' },
      { slug: 'launch-beauty-brand-japan', title: 'Launching a beauty brand in Japan' },
      { slug: 'influencer-disclosure-rules-japan', title: 'Disclosure rules for sponsored posts in Japan' },
    ],
  },
  'seoul-clinic-japanese-patients': {
    background: [
      'Seoul is a short flight from Japan, and many people combine a clinic visit with a weekend trip. Interest is not the problem. The problem is worry: will anyone speak Japanese, will the doctor understand what I want, and who do I ask if something feels wrong afterwards?',
      'Those questions are rarely answered by a price list. People look for someone like them who has already been, and they look on Instagram.',
    ],
    why: [
      { title: 'A first-hand visit answers the real questions', body: 'A creator can show what a visit is really like from start to finish. In posts about this clinic, creators mention that they could speak with the director one-on-one in Japanese. For a nervous first-time visitor, that matters more than a list of machines.' },
      { title: 'Steady visits beat one big campaign', body: 'People plan a trip weeks or months ahead. With new visits every month, there is always a recent post when someone starts to search.' },
      { title: 'The clinic’s own account ties it together', body: 'A creator’s post creates interest, and the Japanese account is where people check the details before they decide.' },
    ],
    numbers: [
      { value: '3.5–4.2×', title: 'The range behind “about 4×”', body: 'From 5–6 patients to 21. The starting number is small, so read this as a working channel that can be built on, not as a market forecast.' },
      { value: '60–84', title: 'Creator visits in a year', body: 'Five to seven a month adds up. Each visit leaves posts that people can still find later, so the library of first-hand experience keeps growing.' },
    ],
    lessons: [
      { title: 'List the worries, then make one post for each', body: 'Language, payment, downtime, aftercare, how to get there. Each worry is a topic. This is more useful than another before-and-after photo.' },
      { title: 'Offer the whole path in Japanese', body: 'If the post is in Japanese but the booking form is not, you lose people at the last step. Check every message a patient receives, including the ones after treatment.' },
      { title: 'Check the advertising rules first', body: 'Japan has strict guidelines for medical advertising, and sponsored posts must be disclosed. Agree on what creators can and can’t say before they travel.' },
    ],
    fit: ['You run a clinic, salon, hotel or experience that welcomes visitors from Japan', 'You have someone on site who can speak Japanese', 'You can host creators every month'],
    notFit: ['You can’t yet support customers in Japanese', 'You want results from a single visit'],
    guides: [
      { slug: 'japanese-instagram-marketing-overseas-brands', title: 'Instagram marketing in Japan' },
      { slug: 'find-influencers-in-japan-for-brands', title: 'How to find influencers in Japan' },
    ],
  },
  'skincare-launch': {
    background: [
      'European skincare has a good image in Japan, but a good image doesn’t explain a product. Shoppers want to know what it does for their skin, how it fits into the steps they already follow, and whether it suits a humid summer and a dry winter.',
      'There is also a legal side. Cosmetics are regulated in Japan, and the claims you can make are limited. Copy that is normal in Europe may have to be rewritten before it can be used here.',
    ],
    why: [
      { title: 'One message across every touchpoint', body: 'A shopper may see an ad, then a creator, then the store, all within a day. If each one describes the product differently, trust drops. Working on them together keeps the story the same.' },
      { title: 'Faster learning during launch', body: 'When the people who make the ads also see the store’s results, a message that works in one place can move to the others within days, not after a monthly meeting.' },
      { title: 'Delivery is part of the brand', body: 'Buyers in Japan expect fast, careful delivery and clear tracking. Cyspera handled the shipping in this launch. Whoever does it, put it in the launch plan, because the parcel is the first physical contact with a new brand.' },
    ],
    numbers: [
      { value: '1,600+', title: 'Units a month, on average', body: '10,000+ units within six months. For a brand new to the market, that means the store, stock and shipping had to work from the first weeks.' },
      { value: '4 areas', title: 'Moving at the same time', body: 'Positioning, store, ads and creators. Any one of them can hold back the other three, which is why we treat them as one project.' },
    ],
    lessons: [
      { title: 'Start with claims, not with design', body: 'Confirm what you are allowed to say about the product in Japan first. Rewriting ads, pages and creator briefs after a legal check is slow and expensive.' },
      { title: 'Show how to use it, step by step', body: 'Say when in the routine it goes, how much to use and what to combine it with. This is often the most-read part of a skincare page.' },
      { title: 'Let ads and creators share material', body: 'Creator footage can become ads, and lines that work in ads can go into the next brief. Plan the rights so that both are possible.' },
    ],
    fit: ['You are launching a beauty brand in Japan from zero', 'You have no team in Japan yet', 'You want one partner for positioning, the store, ads and creators'],
    notFit: ['You already have a distributor who controls pricing and the store', 'Your product hasn’t been checked against Japanese cosmetics rules'],
    guides: [
      { slug: 'launch-beauty-brand-japan', title: 'Launching a beauty brand in Japan' },
      { slug: 'localize-brand-japan', title: 'How to localize a brand for Japan' },
    ],
  },
  'gaming-power-bank': {
    background: [
      'Power banks are everywhere in Japan, from electronics stores to convenience stores. A new brand can’t win on capacity or price. It needs a reason for people to stop and look.',
      'This product has one. It is a power bank that is also a small retro game console. The campaign page says so in its first line, which calls it a game arcade that slips into your pocket and charges your phone.',
    ],
    why: [
      { title: 'One idea, understood in one second', body: 'The main image shows a hand, a phone and a game screen. You understand the product before you read a word, and that matters on a page full of other projects.' },
      { title: 'Novelty is an advantage on Makuake', body: 'In a shop, an unusual product sits between categories and is hard to find. On a platform for new things, being hard to categorize is what makes people click.' },
      { title: 'A pre-sale limits the risk', body: 'Orders come in before general sale. The brand can see real demand, in yen, before it decides how much stock to commit to Japan.' },
    ],
    numbers: [
      { value: '~¥9,200', title: 'Average order per supporter', body: '¥3,319,800 from 361 supporters. That is a comfortable price for a gift or an impulse purchase, and very different from the larger commitment behind a premium gadget.' },
      { value: '33×', title: 'The goal, in context', body: 'The goal was ¥100,000, so 3,319% sounds enormous. The more useful facts are the 361 people who paid in advance and the ¥3.32M they spent.' },
    ],
    lessons: [
      { title: 'Put the idea in the first line', body: 'If a stranger can’t repeat your product in one sentence, simplify the sentence before you improve the page.' },
      { title: 'Use the main image to explain', body: 'Show size, use and result in one picture. Many visitors decide whether to scroll based on that image alone.' },
      { title: 'Check battery rules before you import', body: 'Power banks need the PSE mark to be sold in Japan. Ask your factory for the documents early, because fixing this late can stop a launch.' },
    ],
    fit: ['Your product combines two things in a new way', 'It is priced for a quick decision', 'You want a small, visible test before a wider launch'],
    notFit: ['Your product needs a trial or a consultation before purchase', 'Your margin can’t absorb platform fees and an early-supporter price'],
    guides: [
      { slug: 'makuake-japan-launch', title: 'How to launch on Makuake' },
      { slug: 'pse-giteki-japan', title: 'PSE and Giteki: certification for electronics' },
    ],
  },
}
