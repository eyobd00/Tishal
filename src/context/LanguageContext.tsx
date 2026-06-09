import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, Testimonial } from '../types';

export type Language = 'en' | 'am';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  translateProduct: (product: Product) => Product;
  translateTestimonial: (testimonial: Testimonial) => Testimonial;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const DICTIONARY: Record<Language, Record<string, string>> = {
  en: {
    // Navbar
    'nav.products': 'Our Products',
    'nav.whyUs': 'Why Tishal?',
    'nav.heritage': 'Our Heritage & Process',
    'nav.reviews': 'Customer Stories',
    'nav.contact': 'Order & Support',
    'nav.hotline': 'Hotline: 0913005347',
    'nav.telegram': 'Join Tishal on Telegram',
    'nav.adminConsole': 'Access Admin Console',
    'nav.trackOrders': 'Track My Orders',
    'nav.compare': 'Compare Product Specifications',
    'nav.wishlist': 'View Bookmarked Favorites',
    'nav.cart': 'Shopping Cart',
    'nav.logoText': 'TISHAL',
    'nav.logoSub': 'Butter & Honey',
    'nav.instantLogin': '⚡ Click to instant login',
    'nav.backToStore': '← Back to Public Store / Home',
    'nav.backToHome': 'Back to Home',
    'nav.logout': 'Logout Admin',

    // Hero Section
    'hero.badge': 'Authentic Ethiopian Harvest',
    'hero.title1': 'Pure by Nature,',
    'hero.title2': 'Trusted by Families',
    'hero.subtitle': 'Discover the finest authentic Ethiopian white honey, organic wildflower rainforest honey, and traditional hand-churned spiced butter (Niter Qibe). Directly sourced from sustainable rural hives and highlands, created with care.',
    'hero.btnShop': 'Browse E-Commerce Shop',
    'hero.btnSupport': 'Join Telegram Support',
    'hero.val1Title': '100% Genuine',
    'hero.val1Sub': 'Zero Additives',
    'hero.val2Title': 'Handcrafted',
    'hero.val2Sub': 'Traditional Recipes',
    'hero.val3Title': 'Home Delivery',
    'hero.val3Sub': 'To Your Doorstep',
    'hero.betaBanner': 'E-Commerce Live Beta: Browse honey and butter products, place order, and confirm delivery details. We support payments through standard digital portals Telebirr & CBE Birr.',
    'hero.stamp': '100% ETHIOPIAN',
    'hero.overlayTitle': 'Ethiopian Highland Heritage',
    'hero.overlaySub': 'Pristine honey harvest gathered from remote, bio-diverse mountain regions and crafted with centuries of ancestral wisdom.',

    // Story and Values
    'story.promise': 'Our Organic Promise',
    'story.title': 'Honest Flavors, Sourced Responsibly',
    'story.body1': 'Tishal Butter & Honey started as a humble local collective supplying pure wild forest honey to families in Addis Ababa. Over the years, we expanded our network, establishing trusted bounds with beekeepers and pasture dairy producers.',
    'story.quote': 'Delivering pure, natural, and authentic Ethiopian honey and traditional butter directly from trusted highland sources to customer tables.',
    'story.quoteAuthor': '— The Tishal Promise',
    'story.preserveTitle': 'Preserving Heritage Techniques',
    'story.preserveBody': 'We clarify our spiced butter in small clay cooking vessels (Mitad) according to deep regional culinary procedures, infusing ancient herbal seasonings.',
    'story.pillarsHeader': 'The Six Pillars of Tishal Butter & Honey',

    // Pillars Card Titles & Description
    'pillar.1.title': 'Authenticity',
    'pillar.1.desc': 'We source only 100% genuine honey and butter. Free from any syrup dilution, artificial thickeners, or color preservatives.',
    'pillar.2.title': 'Quality',
    'pillar.2.desc': 'Rigorous selection standards. Our honeys are tested for purity, sweetness, and consistency, while our butter goes through double clarity rendering.',
    'pillar.3.title': 'Freshness',
    'pillar.3.desc': 'Hand-packed in small artisanal batches and stored in temperature-controlled glass jars, maintaining maximum bio-active compounds.',
    'pillar.4.title': 'Trust & Safety',
    'pillar.4.desc': 'Honoring hundreds of Ethiopian household partnerships. Sealed jars, sanitary packaging, and reliable direct phone delivery.',
    'pillar.5.title': 'Sustainability',
    'pillar.5.desc': 'Sustainably supporting local Ethiopian beekeepers and bio-diverse floral reserves, protecting nature for generations.',
    'pillar.6.title': 'Customer Satisfaction',
    'pillar.6.desc': 'Warm, personable assistance. Prompt deliveries with CBE Birr or Telebirr digital payouts, and open returns policies.',

    // Heritage Process Section
    'heritage.heading': 'How We Maintain Unmatched Purity',
    'heritage.caption': 'From the Hive and Highlands to Your Table',
    'heritage.desc': 'By merging traditional Ethiopian field-craft with modern sterile standards, we guarantee every bite of butter and spoonful of honey is exactly as nature intended.',
    'heritage.step1.title': 'Ethical Highland Sourcing',
    'heritage.step1.desc': 'Beekeepers place organic hives in wild blooming meadows across Gojjam, Kaffa forests, and Bale. Dairy farmers pasture-raise traditional Zebu cattle on fresh grasses.',
    'heritage.step2.title': 'Traditional Harvest',
    'heritage.step2.desc': 'Beeswax combs are gathered at twilight. Raw honey is cold-infused to filter out coarse particles while preserving healthy active enzymes, pollen, and natural sugars.',
    'heritage.step3.title': 'Spiced Clarification',
    'heritage.step3.desc': 'Fresh table butter undergoes traditional slow boiling. We infuse highland herbs like Koseret and Besobila, drawing out pure Ghee oil with fragrant spiced accents.',
    'heritage.step4.title': 'Eco-Sealed Jarring',
    'heritage.step4.desc': 'Honeys & butters are sealed in sterile air-tight luxury glass jars. This blocks light & moisture degradation, locking in original textures, flavors, and aromas.',
    'heritage.step5.title': 'Immediate Delivery',
    'heritage.step5.desc': 'Once orders come through our Telegram bot or digital platform, delivery riders route freshly jarred food directly to your home in Addis Ababa and surrounding cities.',
    'heritage.premium': '🌱 Premium standard',

    // Marketplace (Products) UI
    'market.title': 'Highland Organic Marketplace',
    'market.subtitle': 'Ethically Harvested Authentic Honey & Clarified Traditional Butter',
    'market.searchPlaceholder': 'Search honey, spiced butter, origin...',
    'market.recentSearches': 'Recent Searches',
    'market.clearAll': 'Clear All',
    'market.saveHint': 'Type and press Enter to save your query.',
    'market.quickSearch': 'Click here to save this search query',
    'market.delete': 'Delete query',
    'market.filterAll': 'All Harvests',
    'market.filterHoney': 'Premium Honey',
    'market.filterButter': 'Clarified Butter (Qibe)',
    'market.filterGift': 'Gift Sets & Hampers',
    'market.noProducts': 'No products match your criteria.',
    'market.popular': 'Best Seller',
    'market.price': 'Price',
    'market.etb': 'ETB',
    'market.addToCart': 'Add to Cart',
    'market.adding': 'Adding...',
    'market.compared': 'Compare',
    'market.share': 'Share',
    'market.rating': 'Rating',
    'market.outOfStock': 'Out of Stock',
    'market.compareTitle': 'Compare Specifications',

    // Sidebar drawers
    'cart.title': 'Your Shopping Basket',
    'cart.empty': 'Your Basket is Empty',
    'cart.emptySubtitle': 'Browse our premium highland harvests to fill your culinary basket with natural goodness!',
    'cart.shopNow': 'Shop our Harvests now',
    'cart.summary': 'Basket Summary',
    'cart.subtotal': 'Subtotal',
    'cart.deliveryFee': 'Delivery Fee',
    'cart.free': 'FREE',
    'cart.freeOver': 'Free delivery on orders 1,000 ETB or more!',
    'cart.total': 'Total Estimated',
    'cart.checkoutBtn': 'Proceed to secure checkout',
    'cart.secureCheckout': 'Secure Local Delivery Checkout',

    // Wishlist Drawer
    'wishlist.title': 'My Saved Favorites',
    'wishlist.empty': 'No saved favorites yet',
    'wishlist.emptySub': 'Tap the heart icon on any premium honey or hand-carved spiced butter to save them here.',
    'wishlist.addCart': 'Add to Cart',

    // Track orders page / modal
    'track.title': 'Highland Order Logistics Tracker',
    'track.subtitle': 'Monitor your honey & spiced butter delivery routing securely',
    'track.inputPlaceholder': 'Enter 12-char Order ID (e.g. TISHAL-...)',
    'track.btn': 'Trace Delivery Package',
    'track.noOrders': 'No active orders placed this session.',
    'track.status.pending': 'Order Placed (Pending)',
    'track.status.confirmed': 'Hand-Clarified & Packed (Confirmed)',
    'track.status.delivered': 'Delivered (Direct to Doorstep)',
    'track.status.cancelled': 'Returned / Cancelled',
    'track.orderId': 'Order Reference ID',
    'track.customer': 'Recipient Customer',
    'track.destination': 'Delivery Destination',
    'track.payment': 'Payment Method',
    'track.itemsNum': 'Items Count',
    'track.summaryTitle': 'Purchase Receipt Summary',
    'track.cbeAccount': 'CBE Birr Wallet Address',
    'track.tbAccount': 'Telebirr Mobile Payout Number',
    'track.transaction': 'Txn ID Reference',
    'track.back': '← Back to Public Store / Home',

    // WhatsApp Floating / Support
    'support.hover': 'Need Instant Support? Chat on Telegram or Call Us',
    'support.title': 'Highland Care Bot',
    'support.body': 'Hi there! We harvest Gojjam White Honey and Sheno Spiced Butter fresh weekly. What can we help you with?',
    'support.q1': 'How can I pay via Telebirr or CBE Birr?',
    'support.q2': 'What is the delivery time inside Addis Ababa?',
    'support.q3': 'How are the honeys tested for absolute purity?',
    'support.phoneLabel': 'Call Direct Hotline',
    'support.telegramLabel': 'Telegram Support Bot',

    // Footer
    'footer.navHeader': 'Tishal Directory',
    'footer.quickSearchTitle': 'Quick Order Lookup',
    'footer.quickSearchPlaceholder': 'Paste Order Ref ID...',
    'footer.quickSearchBtn': 'Track',
    'footer.newsletterHeader': 'Join our Newsletter',
    'footer.newsletterDesc': 'Keep updated on new honey harvests, local butter churning seasons, and traditional Ethiopian culinary recipes.',
    'footer.newsletterPlaceholder': 'Enter email address...',
    'footer.newsletterBtn': 'Subscribe',
    'footer.newsletterJoining': 'Joining...',
    'footer.newsletterSuccess': '🎉 Subscribed successfully!',
    'footer.newsletterExists': 'Already Subscribed',
    'footer.newsletterInvalid': 'Invalid Email Format',
    'footer.reserved': 'All rights reserved.',
    'footer.desc': 'Artisanal organic farmers collective delivering raw unrefined honey and spiced dairy butter throughout Ethiopia.',

    // Checkout modal strings
    'checkout.title': 'Highland Order Checkout',
    'checkout.subtitle': 'Kindly fill real delivery details. We arrange direct shipping across Addis Ababa.',
    'checkout.name': 'Full Name',
    'checkout.phone': 'Phone Number (For Rider Coordination)',
    'checkout.phonePlaceholder': 'e.g., 09********',
    'checkout.altPhone': 'Alternative Phone (Optional)',
    'checkout.telegram': 'Telegram Username (Optional)',
    'checkout.telegramPlaceholder': 'e.g., @username',
    'checkout.address': 'Exact Delivery Street / House / Landmark',
    'checkout.addressPlaceholder': 'e.g., Bole subcity, near Medhanialem Mall, House #402',
    'checkout.city': 'City / Subcity',
    'checkout.paymentHeader': 'Choose Digital Payment Portal',
    'checkout.tbDesc': 'Instant mobile checkout. Pay to Telebirr merchant/payout #0913005347 [Tishal Foods & Butter Collective].',
    'checkout.cbeDesc': 'Direct bank transaction transfer. Pay to CBE account #1000300455621 or CBE Birr Wallet ID: 0913005347.',
    'checkout.codDesc': 'Pay in cash to the delivery rider once your sealed glass jars are inspected and delivered.',
    'checkout.accName': 'Your Banking/Wallet Account Name',
    'checkout.accNamePlaceholder': 'e.g. Kebede Abebe',
    'checkout.txn': '10-Digit Txn Transaction ID (From CBE/Telebirr SMS confirmation)',
    'checkout.txnPlaceholder': 'e.g. TXN1028394A',
    'checkout.placeOrder': 'Authorize Highland Order Placing',
    'checkout.submitting': 'Authorizing & Dispatching...',
    'checkout.successTitle': '✨ Order Dispatched Successfully!',
    'checkout.successId': 'Your Unique Secure Tracker Ref ID:',
    'checkout.successDesc': 'Please write down or copy this ID! You can live-track its packaging, dispatch, and delivery stages directly in our "Track Order" lookup panel. A customer counselor will phone you shortly to coordinate coordinates.',
    'checkout.copyBtn': 'Copy ID to clipboard',
    'checkout.copied': 'ID Copied!',
    'checkout.supportBtn': 'Chat on active Telegram Hotline',
    'checkout.closeBtn': 'Return to Marketplace Store',

    // Testimonials
    'review.header': 'Testimonials',
    'review.title': 'Loved by Generations of Ethiopian Households',
    'review.desc': 'Our customers are chefs, families, nutrition specialists, and cultural connoisseurs who refuse to compromise on natural purity.',
    'review.addReview': 'Share Your Tishal Product Story',
    'review.writeTitle': 'Add Honest Review',
    'review.writeDesc': 'Your genuine feedback maintains our high-class artisanal standard. Thank you!',
    'review.formAuthor': 'Your Name',
    'review.formRole': 'Who are you cooking for? (e.g. Home Chef, Addis Resident)',
    'review.formRating': 'Star Rating',
    'review.formContent': 'Describe your taste experience...',
    'review.submitReview': 'Publish Review',

    // Admin portal
    'admin.title': 'Tishal Secure Security Administration Portal',
    'admin.subtitle': 'Review customer placements, complete transactions, or manage stock inventories',
    'admin.orders': 'Placements Log',
    'admin.inventory': 'E-Shop Inventories',
    'admin.testimonials': 'Manage Reviews',
    'admin.noPlacements': 'No customer placements logged yet.',
    'admin.totalPlacements': 'Total Placements',
    'admin.revenue': 'Earned Revenue',
    'admin.activeStock': 'Total Active Stock Items'
  },
  am: {
    // Navbar
    'nav.products': 'ምርቶቻችን',
    'nav.whyUs': 'ለምን ቲሻል?',
    'nav.heritage': 'የባህል አሰራራችን',
    'nav.reviews': 'የደንበኞች ምስክርነት',
    'nav.contact': 'ትዕዛዝ እና ድጋፍ',
    'nav.hotline': 'በስልክ ለማዘዝ: 0913005347',
    'nav.telegram': 'በቴሌግራም ይቀላቀሉን',
    'nav.adminConsole': 'የአስተዳዳሪ ማዕከል',
    'nav.trackOrders': 'ትዕዛዞቼን ተከታተል',
    'nav.compare': 'ምርቶችን አነጻጽር',
    'nav.wishlist': 'የምኞት ዝርዝር',
    'nav.cart': 'የግዢ ጋሪ',
    'nav.logoText': 'ቲሻል',
    'nav.logoSub': 'ቅቤ እና ማር',
    'nav.instantLogin': '⚡ በአንድ ጠቅታ ቀጥታ ግባ',
    'nav.backToStore': '← ወደ ዋናው የቲሻል ገጽ ተመለስ',
    'nav.backToHome': 'ወደ መነሻ ገጽ',
    'nav.logout': 'ውጣ (አስተዳዳሪ)',

    // Hero Section
    'hero.badge': 'እውነተኛ የኢትዮጵያ ህዝብ እምነት ያለበት ምርት',
    'hero.title1': 'በተፈጥሮ የጠራ፣',
    'hero.title2': 'በቤተሰቦች የታመነ',
    'hero.subtitle': 'ከደጋማ ቦታዎች እና ደኖች በተፈጥሯዊ መንገድ የተሰበሰበውን ምርጥ የተፈጥሮ ነጭ ማር፣ የዱር ማር እና ባህላዊውን ጣፋጭ የቅመም ንጥር ቅቤ ከተሟላ የእጅ ጥበብ ጋር ያግኙ።',
    'hero.btnShop': 'ምርቶችን ገዝተው ይዘዙ',
    'hero.btnSupport': 'የቴሌግራም ፈጣን ድጋፍ',
    'hero.val1Title': '100% እውነተኛ',
    'hero.val1Sub': 'ሰው ሰራሽ ነገር የሌለበት',
    'hero.val2Title': 'በእጅ የተናጠ',
    'hero.val2Sub': 'በባህላዊ የትውልድ አሰራር',
    'hero.val3Title': 'ቤት ድረስ ማድረስ',
    'hero.val3Sub': 'ያሉበት ቦታ እናቀርባለን',
    'hero.betaBanner': 'የተሟላ የኦንላይን ማዕከል፡ የማር እና የቅቤ ምርቶችን ይጎብኙ፣ በቴሌብር ወይም በሲቢኢ ብር ይክፈሉ፣ በፍጥነት ያሉበት ቦታ እናደርሳለን።',
    'hero.stamp': '100% የኢትዮጵያ',
    'hero.overlayTitle': 'የኢትዮጵያ ደጋማ ቦታዎች ቅርስ',
    'hero.overlaySub': 'ከአባቶቻችን ጥበብ ጋር በከፍተኛ ተራራዎች እና በተፈጥሮ ደኖች ውስጥ በጥንቃቄ የተሰበሰበ ንፁህ ምርት።',

    // Story and Values
    'story.promise': 'የተፈጥሮ ምርት መለያችን',
    'story.title': 'እውነተኛ ጣዕም፣ በኃላፊነት የተቀዳ',
    'story.body1': 'ቲሻል ቅቤ እና ማር በአዲስ አበባ ለሚገኙ ቤተሰቦች ንፁህ የዱር ደን ማር በማቅረብ የተጀመረ አነስተኛ ስብስብ ነበር። ባለፉት አመታት ታማኝ ንብ አርቢዎችንና ባለሙያዎችን በማስተሳሰር ጥራት ላይ አተኩረን አድገናል።',
    'story.quote': 'ንፁህ፣ ተፈጥሯዊ እና እውነተኛ የኢትዮጵያ ማርና ባህላዊ ቅቤን ከደጋው በቀጥታ ለደንበኞቻችን ማዕድ እናቀርባለን።',
    'story.quoteAuthor': '— የቲሻል ቃል ኪዳን',
    'story.preserveTitle': 'ባህላዊ ጥበባትን ጠብቆ ማቆየት',
    'story.preserveBody': 'ባህላዊ ንጥር ቅቤያችንን ትክክለኛ የደጋ ባህላዊ ቅመሞችን አዋህደን በባህላዊ የሸክላ እቃዎች በጥንቃቄ እንነጥራለን።',
    'story.pillarsHeader': 'ስድስቱ የቲሻል ቅቤ እና ማር መርሆዎች',

    // Pillars Card Titles & Description
    'pillar.1.title': 'እውነተኛነት',
    'pillar.1.desc': '100% እውነተኛ ማር እና ቅቤ ብቻ እናቀርባለን። ከማንኛውም ሰው ሰራሽ ማጣፈጫ፣ ውፍረት አርቢ ወይም መከላከያ ነጻ ነው።',
    'pillar.2.title': 'ጥራት',
    'pillar.2.desc': 'እጅግ ጥብቅ የጥራት ደረጃዎች። ማሮቻችን ለንፅህና እና ወጥነት በቤተ ሙከራና በባለሙያዎች ይፈተሻሉ፤ ቅቤያችንም የረከሰ አነጣጠር ሳይሆን ከፍተኛ ጥረት ይከተላል።',
    'pillar.3.title': 'ትኩስነት',
    'pillar.3.desc': 'በባህላዊ መንገድ በጥቂቱ በንጽህና ተዘጋጅቶ በብርጭቆ ማሰሮ በመቀመጥ ተፈጥሯዊ ጠቀሜታው ሳይቀንስ በጣዕሙ ይቀርባል።',
    'pillar.4.title': 'እምነት እና ደህንነት',
    'pillar.4.desc': 'ለብዙ አባወራዎች እምነት ክብር በመስጠት፤ የታሸጉ ማሰሮዎችን፣ ንጹህ አሸሻግንና አስተማማኝ አቅርቦትን ማሟላት።',
    'pillar.5.title': 'ዘላቂነት',
    'pillar.5.desc': 'አካባቢን እና በጫካ ውስጥ የሚሰሩትን ንብ አርቢዎች በመደገፍ ታላቅ ተፈጥሮን ለቀጣይ ትውልድ መጠበቅ።',
    'pillar.6.title': 'የደንበኞች እርካታ',
    'pillar.6.desc': 'ፈገግታ የታከለበት ፈጣን ድጋፍ። በሲቢኢ ብር ወይም በቴሌብር ምቹ ክፍያ እና ፈጣን የትራንስፖርት አገልግሎት።',

    // Heritage Process Section
    'heritage.heading': 'እንዴት ጥራቱን እንጠብቃለን?',
    'heritage.caption': 'ከቀፎው እና ከደጋው ማሳ በቀጥታ ወደ ማዕድዎ',
    'heritage.desc': 'ባህላዊውን የኢትዮጵያ የአሰባሰብ ዘዴ ከዘመናዊ ንጽህና አጠባበቅ ጋር በማዋሃድ እያንዳንዱ ምርት በተፈጥሯዊ ጤንነቱ እንዲደርስዎ ዋስትና እንሰጣለን።',
    'heritage.step1.title': 'ከልዩ የደጋ ቦታዎች መሰብሰብ',
    'heritage.step1.desc': 'ንብ አርቢዎቻችን በጎጃም፣ በካፋ ደኖች እና በባሌ ተራሮች ላይ ቀፎዎቻቸውን ያኖራሉ። ላሞችም በተራራ ግጦሽ ላይ ብቻ ይሰማራሉ።',
    'heritage.step2.title': 'ባህላዊ አሰባሰብ',
    'heritage.step2.desc': 'ንቦች ሲያርፉ በማታው ጀንበር ሰም ያለው ማር ይሰበሰባል። ሳይበላሽ ለስላሳነቱ እንዲጠበቅ በጥንቃቄ ተጣርቶ ይዘጋጃል።',
    'heritage.step3.title': 'በባህል ቅመማ ቅመም ማቅለጥ/መንጠር',
    'heritage.step3.desc': 'ትኩሱ ቅቤ በጥንቃቄ ቀስ ብሎ ይነጥራል። እንደ ኮሰረት፣ በሶብላ፣ ኮረሪማ እና ዝንጅብል ያሉ ባህላዊ ቅመሞች ታክለውበት መዓዛው ዝነኛ ይሆናል።',
    'heritage.step4.title': 'በመስታወት ማሰሮ ማሸግ',
    'heritage.step4.desc': 'ከፍተኛ ጥራቱ ሳይለወጥ ለረጅም ጊዜ እንዲቆይ በንጹህ የመስታወት ማሰሮዎች ውስጥ በታሸገ አየር ይዘጋል።',
    'heritage.step5.title': 'ወዲያውኑ ማድረስ',
    'heritage.step5.desc': 'በቴሌግራም ወይም በድረገጻችን ትዕዛዝ ሲልኩልን ፈጣን የትራንስፖርት አሽከርካሪዎቻችን በአዲስ አበባ ውስጥ ቤትዎ ድረስ በፍጥነት ያመጡልዎታል።',
    'heritage.premium': '🌱 ከፍተኛ ጥራት',

    // Marketplace (Products) UI
    'market.title': 'የደጋ ተፈጥሮ ገበታ (ሱቃችን)',
    'market.subtitle': 'በባህላዊ መንገድ በቀጥታ የተሰበሰቡ ንጹህ ማሮች እና የተነጠሩ ቅመማ ቅቤዎች',
    'market.searchPlaceholder': 'ማር፣ ቅመም ቅቤ፣ መነሻ ቦታ ፈልግ...',
    'market.recentSearches': 'የቅርብ ጊዜ ፍለጋዎች',
    'market.clearAll': 'ሁሉንም አጽዳ',
    'market.saveHint': 'ለመፈለግ ቃላቶቹን አስገብተው በቁልፍ ሰሌዳዎ ላይ Enter ይጫኑ።',
    'market.quickSearch': 'ይህንን ፍለጋ ለመመዝገብ እዚህ ይጫኑ',
    'market.delete': 'ፍለጋን ሰርዝ',
    'market.filterAll': 'ሁሉም ምርቶች',
    'market.filterHoney': 'ምርጥ የተፈጥሮ ማር',
    'market.filterButter': 'የተነጠረ ቅመም ቅቤ',
    'market.filterGift': 'ያማሩ የባህል ስጦታዎች',
    'market.noProducts': 'ከመረጡት መመዘኛ ጋር የሚዛመድ ምርት አልተገኘም።',
    'market.popular': 'ተወዳጅ ምርት',
    'market.price': 'ዋጋ',
    'market.etb': 'ብር',
    'market.addToCart': 'ጋሪ ውስጥ ጨምር',
    'market.adding': 'በመጨመር ላይ...',
    'market.compared': 'አነጻጽር',
    'market.share': 'አጋራ',
    'market.rating': 'ደረጃ',
    'market.outOfStock': 'ያለቀ ምርት',
    'market.compareTitle': 'የምርት ማነጻጸሪያ ሰንጠረዥ',

    // Sidebar drawers
    'cart.title': 'የግዢ ጋሪዎ ይዘት',
    'cart.empty': 'የግዢ ጋሪዎ ባዶ ነው',
    'cart.emptySubtitle': 'ጣፋጭ የተፈጥሮ ደጋ ማሮችን እና ባህላዊ ጣፋጭ ቅቤዎችን ወደ ጋሪዎ በመጨመር ጤናማ ማዕድ ያዘጋጁ!',
    'cart.shopNow': 'ምርቶቻችንን ይጎብኙ',
    'cart.summary': 'የሂሳብ ማጠቃለያ',
    'cart.subtotal': 'የምርቶቹ ዋጋ',
    'cart.deliveryFee': 'የማድረሻ ሂሳብ',
    'cart.free': 'ነጻ',
    'cart.freeOver': 'ከ 1,000 ብር በላይ ሲያዙ ማድረሻው ሙሉ በሙሉ ነጻ ነው!',
    'cart.total': 'ጠቅላላ ሂሳብ',
    'cart.checkoutBtn': 'ትዕዛዝዎ እንዲጠናቀቅ ይክፈሉ',
    'cart.secureCheckout': 'በትክክለኛ አድራሻ እዘዝ',

    // Wishlist Drawer
    'wishlist.title': 'የኔ የተመረጡ ምኞቶች',
    'wishlist.empty': 'የተመረጠ ምርት የለም',
    'wishlist.emptySub': 'የሚወዱትን ምርት በቀላሉ ለማግኘት በልብ ምልክቱ ይምረጡት። እዚህ ተቀምጦ ያገኙታል።',
    'wishlist.addCart': 'ጋሪ ውስጥ ጨምር',

    // Track orders page / modal
    'track.title': 'የትዕዛዝ መከታተያ ማዕከል',
    'track.subtitle': 'የእርስዎን ማር እና ቅቤ ማድረስ ጉዞ አስተማማኝ በሆነ መንገድ ይከታተሉ',
    'track.inputPlaceholder': 'ባለ 12-አሃዝ መለያ ቁጥርዎን ያስገቡ (ለምሳሌ. TISHAL-...)',
    'track.btn': 'ትዕዛዜን ፈልግ',
    'track.noOrders': 'በዚህ ጊዜ እስካሁን ምንም ክፍያ አልተፈጸመም።',
    'track.status.pending': 'ትዕዛዝ ተቀምጧል (በሂደት ላይ)',
    'track.status.confirmed': 'የተነጠረ እና የተዘጋጀ (የተረጋገጠ)',
    'track.status.delivered': 'ቤትዎ ደርሷል (ለደንበኛ ተሰጥቷል)',
    'track.status.cancelled': 'የተመለሰ ወይም የተሰረዘ',
    'track.orderId': 'የትዕዛዝ መለያ ቁጥር',
    'track.customer': 'ተቀባይ ደንበኛ',
    'track.destination': 'የማድረሻ አድራሻ',
    'track.payment': 'የአከፋፈል ዘዴ',
    'track.itemsNum': 'የምርቶቹ ብዛት',
    'track.summaryTitle': 'የክፍያ ደረሰኝ ማጠቃለያ',
    'track.cbeAccount': 'የሲቢኢ ብር ዋሌት አድራሻ',
    'track.tbAccount': 'የቴሌብር ሞባይል ክፍያ ቁጥር',
    'track.transaction': 'የግብይት መለያ ቁጥር (Txn ID)',
    'track.back': '← ወደ ዋናው የቲሻል ገጽ ተመለስ',

    // WhatsApp Floating / Support
    'support.hover': 'የፈጣን እገዛ እዚህ ያገኛሉ',
    'support.title': 'ቲሻል የድጋፍ ረዳት',
    'support.body': 'ሰላም! በየሳምንቱ ሰብል የጎጃም ለስላሳ ነጭ ማርና የሸኖ ልዩ ቅቤ እናነጥራለን። በምን እንርዳዎት?',
    'support.q1': 'በቴሌብር ወይም በሲቢኢ ብር እንዴት መክፈል እችላለሁ?',
    'support.q2': 'በአዲስ አበባ ውስጥ ለማድረስ ስንት ሰዓት ይፈጃል?',
    'support.q3': 'የማሩን እውነተኛነት እንዴት ታረጋግጣላችሁ?',
    'support.phoneLabel': 'ቀጥታ ስልክ መደወያ',
    'support.telegramLabel': 'የቴሌግራም ረዳታችን',

    // Footer
    'footer.navHeader': 'ቲሻል ገጾች',
    'footer.quickSearchTitle': 'ፈጣን ትዕዛዝ ፍለጋ',
    'footer.quickSearchPlaceholder': 'የመለያ ቁጥሩን እዚህ ይለጥፉ...',
    'footer.quickSearchBtn': 'ክትትል',
    'footer.newsletterHeader': 'የዜና መጽሔታችንን ይቀላቀሉ',
    'footer.newsletterDesc': 'ስለ ትኩስ ማር ምርቶች፣ ባህላዊ የነጠረ ቅቤ ወቅታዊ መረጃዎችን እና የኢትዮጵያ ባህላዊ ድንቅ የምግብ አሰራሮችን ያግኙ።',
    'footer.newsletterPlaceholder': 'የኢሜል አድራሻ ያስገቡ...',
    'footer.newsletterBtn': 'ይመዝገቡ',
    'footer.newsletterJoining': 'በመመዝገብ ላይ...',
    'footer.newsletterSuccess': '🎉 በተሳካ ሁኔታ ተመዝግበዋል!',
    'footer.newsletterExists': 'በቀድሞው ተመዝግቧል',
    'footer.newsletterInvalid': 'የኢሜል ፎርማቱ የተሳሳተ ነው',
    'footer.reserved': 'መብቱ በህግ የተጠበቀ ነው።',
    'footer.desc': 'ንፁህ ከፍተኛ ጥራት ያለው የኢትዮጵያ ማር እና ባህላዊ ቅመም ንጥር ቅቤን በአጠቃላይ ኢትዮጵያ የሚያቀርቡ የባህል አርሶአደሮች ስብጥር።',

    // Checkout modal strings
    'checkout.title': 'ትዕዛዝ ማረጋገጫ (ክፍያ)',
    'checkout.subtitle': 'እባክዎ ትክክለኛ አድራሻ ያስገቡ። በአዲስ አበባ እና በአቅራቢያዎ ያሉ ከተሞች ፈጣን አቅርቦት እናመቻቻለን።',
    'checkout.name': 'ሙሉ ስም',
    'checkout.phone': 'የስልክ ቁጥር (ለደላላው ቅንጅት)',
    'checkout.phonePlaceholder': 'ምሳሌ፡ 09********',
    'checkout.altPhone': 'ሌላ ስልክ ቁጥር (ከተፈለገ)',
    'checkout.telegram': 'የቴሌግራም መለያ ስም (አማራጭ)',
    'checkout.telegramPlaceholder': 'ምሳሌ፡ @username',
    'checkout.address': 'ትክክለኛ ሰፈር / ቤት ቁጥር / ልዩ ምልክት',
    'checkout.addressPlaceholder': 'ምሳሌ፡ ቦሌ ክ/ከተማ፣ ከመድኃኔዓለም ህንፃ ጀርባ፣ ቤት ቁጥር 402',
    'checkout.city': 'ከተማ / ክፍለ ከተማ',
    'checkout.paymentHeader': 'የዲጂታል ክፍያ መተግበሪያ ይምረጡ',
    'checkout.tbDesc': 'የሞባይል ክፍያ ፈጣን ማረጋገጫ። በቴሌብር ነጋዴ ቁጥር #0913005347 [ቲሻል የምግብ እና ቅቤ ስብስብ] ይክፈሉ ያረጋግጡ።',
    'checkout.cbeDesc': 'የባንክ ማስተላለፍ። በኢትዮጵያ ንግድ ባንክ (CBE) አካውንት #1000300455621 ወይም CBE Birr ዋሌት ID: 0913005347 ይክፈሉ ያረጋግጡ።',
    'checkout.codDesc': 'ምርቶቹ መስታወቱ ሳይሰበር ንፅህናው ተረጋግጦ እጅዎ ሲደርስ ለአሽከርካሪው በጥሬ ገንዘብ ክፍያ መፈጸም።',
    'checkout.accName': 'የከፋዩ ስም (ክፍያ የፈጸሙበት ስም)',
    'checkout.accNamePlaceholder': 'ምሳሌ፡ ከበደ አበበ',
    'checkout.txn': 'ባለ 10-አሃዝ የስኬት ግብይት ቁጥር (ከባንክ የመጣለትን SMS ኮድ ያስገቡ)',
    'checkout.txnPlaceholder': 'ምሳሌ፡ TXN1028394A',
    'checkout.placeOrder': 'ክፍያውን አረጋግጥና እዘዝ',
    'checkout.submitting': 'ትዕዛዙን በመመዝገብ ላይ...',
    'checkout.successTitle': '✨ ትዕዛዝዎ በተሳካ ሁኔታ ተመዝግቧል!',
    'checkout.successId': 'የእርስዎ ድንቅ ልዩ መከታተያ መለያ ኮድ፡',
    'checkout.successDesc': 'እባክዎ ይህንን የቁጥር መለያ ኮድ ይቅዱት ወይም ይጻፉት! በማንኛውም ሰዓት በእኛ "የትዕዛዝ መከታተያ" ክፍል ውስጥ የትዕዛዝዎን ዝግጅት፣ ማጓጓዝ እና መድረስ ደረጃዎች በቀጥታ መከታተል ይችላሉ። የአገልግሎት ረዳታችን በቅርቡ ይደውልልዎታል።',
    'checkout.copyBtn': 'መለያ ኮዱን ቅዳ',
    'checkout.copied': 'ኮዱ ተቀድቷል!',
    'checkout.supportBtn': 'በቴሌግራም ረዳታችን ላይ አስተያየት ይስጡ',
    'checkout.closeBtn': 'ወደ ሱቃችን ተመለስ',

    // Testimonials
    'review.header': 'የደንበኞች አስተያየት',
    'review.title': 'በኢትዮጵያ ቤተሰቦችና ታዋቂ ሰዎች የተመሰከረለት',
    'review.desc': 'ደንበኞቻችን ጥራት ላይ የማይደራደሩ ታዋቂ ምግብ አብሳዮች፣ የስነ-ምግብ ሃኪሞች እና የእለት ተእለት ቤተሰቦች ናቸው።',
    'review.addReview': 'የራስዎን የቲሻል ጣዕም ታሪክ ያጋሩ',
    'review.writeTitle': 'እውነተኛ ምስክርነትዎን ይጻፉ',
    'review.writeDesc': 'የእርስዎ አስተያየት አርሶአደሮቻችን ከፍተኛ ጥራት ያላቸውን ምርቶች እንዲያቀርቡ ብርታት ይሆንላቸዋል።',
    'review.formAuthor': 'የእርስዎ ስም',
    'review.formRole': 'ማን ለሚለው መለያ (ምሳሌ፡ የምግብ ባለሙያ፣ የቦሌ ነዋሪ)',
    'review.formRating': 'የኮከብ ደረጃ መለኪያ',
    'review.formContent': 'የምርቱን ጣዕምና መዓዛ ይግለጹ...',
    'review.submitReview': 'ምስክርነቱን አትም',

    // Admin portal
    'admin.title': 'ከፍተኛ አስተማማኝ የአስተዳደር ማዕከል',
    'admin.subtitle': 'የደንበኞችን የገንዘብ ክፍያ ያረጋግጡ፣ የዕቃዎች ክምችት ይቆጣጠሩ፣ አስተያየቶችን ያስተዳድሩ',
    'admin.orders': 'የትዕዛዝ መዝገብ',
    'admin.inventory': 'የሱቅ ዕቃዎች ዝርዝር',
    'admin.testimonials': 'ምስክርነቶችን አስተዳድር',
    'admin.noPlacements': 'እስካሁን የተመዘገበ የደንበኛ ትዕዛዝ የለም።',
    'admin.totalPlacements': 'ጠቅላላ ትዕዛዞች',
    'admin.revenue': 'ጠቅላላ ገቢ',
    'admin.activeStock': 'የክምችት ጠቅላላ ብዛት'
  }
};

const PRODUCT_TRANSLATIONS: Record<string, { name: string; description: string; pricePerUnit: string; benefits: string[]; origin: string }> = {
  'honey-white-gojjam': {
    name: 'የጎጃም ንፁህ ነጭ ማር',
    description: 'ከጎጃም ተራሮች ከፍተኛ ደኖች የሚገኝ፣ ይህ ውድ ነጭ ማር ጥቅጥቅ ያለ፣ ለስላሳ እና መካከለኛ የአበባ መዓዛ ያለው ነው። ለላቀ ጥራት እና ለጤና ጠቀሜታው በጣም ተፈላጊ ነው።',
    pricePerUnit: '500ግ የብርጭቆ ማሰሮ',
    origin: 'ጎጃም ተራሮች፣ ኢትዮጵያ',
    benefits: [
      '100% ያልተቀነባበረ እና የተፈጥሮ',
      'ከተፈጥሮ የዱር አበባዎች የተሰበሰበ',
      'በአንቲኦክሲዳንት እና በተፈጥሮ ኢንዛይሞች የበለፀገ',
      'ውድ ባህላዊ መድኃኒት'
    ]
  },
  'honey-amber-kaffa': {
    name: 'የካፋ ደን የዱር አበባ ማር',
    description: 'በዩኔስኮ በተመዘገበው የካፋ ዝናባማ ደን ውስጥ ከሚገኙ የዱር ቀፎዎች የተሰበሰበ። ይህ ጥቁር አምበር ማር የበለፀገ፣ መሬታዊ እና ቅመም የበዛባቸው ማስታወሻዎች ያሉት ነው።',
    pricePerUnit: '500ግ የብርጭቆ ማሰሮ',
    origin: 'ካፋ የዝናብ ደን፣ ኢትዮጵያ',
    benefits: [
      'ጥልቅ እና ውስብስብ ጣዕም',
      'በባህላዊ እና ጥንቃቄ በተሞላበት መንገድ የተሰበሰበ',
      'የተፈጥሮ የአበባ ዱቄት ቅንጣቶችን ይዟል',
      'ለሻይ፣ ለዳቦ መጋገር ወይም በቀጥታ ለመመገብ ምርጥ'
    ]
  },
  'butter-spiced-sheno': {
    name: 'የሸኖ ባህላዊ የቅመም ቅቤ (ንጥር ቅቤ)',
    description: 'በጥንታዊ የአሰራር ጥበብ የተዘጋጀ እና በኮረሪማ፣ ኮሰረት፣ በሶብላ፣ ነጭ ሽንኩርት እና ዝንጅብል የተነጠረ። የኢትዮጵያ ባህላዊ ምግቦች ዋና ማጣፈጫ።',
    pricePerUnit: '500ግ የተነጠረ ቅቤ (በዕቃ)',
    origin: 'ሸኖ ሜዳዎች፣ ኢትዮጵያ',
    benefits: [
      'ለትኩስ እና ጥልቅ መዓዛ ቀስ ብሎ የተነጠረ',
      'በእውነተኛ የደጋ ባህላዊ ቅመሞች የበለፀገ',
      'ለዶሮ ወጥ እና ለክትፎ ፍፁም አስፈላጊ',
      'በባህላዊ አነጣጠር ምክኒያት ለረጅም ጊዜ የሚቆይ'
    ]
  },
  'butter-fresh-traditional': {
    name: 'ልዩ ንፁህ የተፈጥሮ ለገሰ ቅቤ',
    description: 'ከንፁህ የላም ወተት የተዘጋጀ ለስላሳ፣ ትኩስ እና ጨው የሌለው ቅቤ። በባህላዊ የሸክላ እቃ በእጅ የተናጠ ለስላሳ ሸካራነት እና ጣፋጭ ጣዕም።',
    pricePerUnit: '500ግ በሙዝ ቅጠል የታሸገ',
    origin: 'ፊቼ ደጋማ ቦታዎች፣ ኢትዮጵያ',
    benefits: [
      '100% ከተፈጥሮ ከብቶች ወተት የተገኘ',
      'ደማቅ ለስላሳ ሸካራነት እና ንፁህ የወተት ጣዕም',
      'ምንም አይነት ሰው ሰራሽ ቅመሞች እና መከላከያዎች የሌሉበት',
      'ትኩስነቱ እንዲጠበቅ በባህላዊ መንገድ በሙዝ ቅጠል የተገነዘ'
    ]
  },
  'honeycomb-organic-wild': {
    name: 'የዱር የተፈጥሮ ወለላ ማር (ማር ወለላ)',
    description: 'በደርቅ ከተራራማ ቀፎዎች በቀጥታ የተቆረጠ ንፁህ ሰም ያለው ማረወለላ። ለመжеር የሚመች፣ በጣፋጭ የአበባ ጭማቂ የተሞላ እውነተኛ ምርጦች መለያ።',
    pricePerUnit: '400ግ በባህላዊ የእንጨት ሳህን',
    origin: 'ባሌ ተራሮች፣ ኢትዮጵያ',
    benefits: [
      'በቀጥታ ከቀፎው፣ በሰው ሰራሽ ማሽን ያልተነካ',
      'ጠቃሚ የአበባ ዱቄት እና የንግስት ማር ፈሳሽ የያዘ',
      'ቀጥታ በመመገብ ከንፁህ ሰሙ ጋር እውነተኛ ጣዕሙ ይለቃል',
      'በባህላዊ ሳህን ያማረ አቀራረብ'
    ]
  },
  'tishal-royal-harvest-box': {
    name: 'የቲሻል ልዩ የባህል ስጦታ ሳጥን',
    description: 'በባህላዊ የእንጨት ተንሸራታች ሳጥን የተዘጋጀ ያማረ የኢትዮጵያ ጣዕሞች ስጦታ። 500ግ የጎጃም ነጭ ማር፣ 500ግ የሸኖ ቅመም ቅቤ (ንጥር ቅቤ) እና በእጅ የተሰራ የእንጨት ማር ማውጫ ያካትታል።',
    pricePerUnit: 'ልዩ የተዘጋጀ የባህል ስጦታ ጥቅል',
    origin: 'የቲሻል ባህላዊ አውደ ጥናት',
    benefits: [
      'የሚያምር የባህል እንጨት ሳጥን አሸሻግ',
      'ሁለቱን እጅግ ምርጥ ምርቶቻችንን ያጣመረ',
      'ባህላዊ ከወይራ እንጨት የተሰራ ማር ማውጫ የያዘ',
      'ለሰርግ፣ ለበዓላት እና ለቤተሰብ ስጦታዎች ፍጹም ተስማሚ'
    ]
  }
};

const TESTIMONIAL_TRANSLATIONS: Record<string, { author: string; role: string; content: string }> = {
  'test-1': {
    author: 'ወ/ሮ ትዕግስት ዮሐንስ',
    role: 'የቤት ውስጥ እመቤት እና የምግብ ጦማሪ',
    content: 'የሸኖ ቅመም ቅቤ አያቴ ስታዘጋጅ የነበረውን ያንን አስደናቂ መዓዛ በትክክል ይዟል። የባህላዊ ዶሮ ወጤን በእጅጉ አጣፍጦታል! በጥንቃቄ በታሸገ ዕቃ በፍጥነት ይደርሳል።'
  },
  'test-2': {
    author: 'ዶ/ር እዮብ ዳንኤል',
    role: 'የስነ-ምግብ ባለሙያ',
    content: 'የቲሻልን የጎጃም ነጭ ማር ካገኘሁ ወዲህ በክሊኒኬ ለደካሞች የምሰጠውን ምክር በሙሉ በሰው ሰራሽ ስኳር ፈንታ በማር ተክቻለሁ። 100% እውነተኛና የተፈጥሮ ነው።'
  },
  'test-3': {
    author: 'ዳንኤል ኃይሉ',
    role: 'የአዲስ አበባ ነዋሪ',
    content: 'እጅግ ፈጣን የኦንላይን ትዕዛዝ ሂደት! በቴሌግራም አዝዤ በቦሌ በኩል ቤት ድረስ አምጥተውልኛል። የቴሌብር ክፍያውም በጣም ፈጣንና ቀላል ነበር።'
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('tishal_language');
      return (saved === 'am' || saved === 'en') ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('tishal_language', lang);
    } catch (e) {
      console.error(e);
    }
  };

  const t = (key: string): string => {
    const section = DICTIONARY[language];
    if (section && section[key]) {
      return section[key];
    }
    // Fallback to English, then the key itself
    const enSection = DICTIONARY['en'];
    return (enSection && enSection[key]) ? enSection[key] : key;
  };

  const translateProduct = (product: Product): Product => {
    if (language === 'en') return product;
    const translation = PRODUCT_TRANSLATIONS[product.id];
    if (!translation) return product;
    return {
      ...product,
      name: translation.name,
      description: translation.description,
      pricePerUnit: translation.pricePerUnit,
      benefits: translation.benefits,
      origin: translation.origin
    };
  };

  const translateTestimonial = (testimonial: Testimonial): Testimonial => {
    if (language === 'en') return testimonial;
    const translation = TESTIMONIAL_TRANSLATIONS[testimonial.id];
    if (!translation) return testimonial;
    return {
      ...testimonial,
      author: translation.author,
      role: translation.role,
      content: translation.content
    };
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, translateProduct, translateTestimonial }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
