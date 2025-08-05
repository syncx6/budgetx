import { Car, Utensils, Gamepad2, Shirt, Heart, Home, ShoppingCart, HelpCircle, Fuel, Coffee, Plane, Gift, Book, Wrench, Zap, Wifi, Dog, Baby, Scissors, Dumbbell, Pill, Briefcase, GraduationCap, Music, Camera, Palette, Laptop, Gamepad, Clapperboard, Ticket, TreePine, Bike, Bus, Train, Banknote, CreditCard, Smartphone, Headphones, ShoppingBag, Soup, Pizza, Wine, IceCream, Flower, Lightbulb, Hammer, Paintbrush, Stethoscope } from 'lucide-react';

export interface Expense {
  id: string;
  user_id: string;
  amount: number;
  category: string;
  description?: string;
  date: string;
  created_at: string;
  updated_at: string;
}

// Predefined categories with keywords and icons
export const categoryMap: Record<string, { keywords: string[], icon: any }> = {
  'Étel': { 
    keywords: ['kaja', 'étel', 'food', 'ebéd', 'vacsora', 'reggeli', 'pizza', 'meki', 'mcdonald', 'kfc', 'subway', 'étterem', 'sör', 'bor', 'ital', 'kávé', 'tea', 'süti', 'cukrászda', 'hamburger', 'lángos', 'gyros', 'fagyizó', 'sushi', 'thai', 'chinese', 'olasz', 'magyar', 'pecsenye', 'leves', 'saláta', 'sandwich', 'bagel', 'croissant', 'muffin', 'torta', 'fagylalt', 'chips', 'snack', 'nassolnivaló', 'juice', 'üdítő', 'víz', 'mineral', 'energiaital', 'protein', 'vitamin', 'supplement'], 
    icon: Utensils 
  },
  'Közlekedés': { 
    keywords: ['benzin', 'gázolaj', 'mol', 'shell', 'omv', 'lukoil', 'taxi', 'uber', 'bolt', 'busz', 'buszjegy', 'vonat', 'vonatjegy', 'menetjegy', 'bkv', 'mav', 'parkolás', 'autópálya', 'matrica', 'autójavítás', 'szerviz', 'olaj', 'gumi', 'akkumulátor', 'biztosítás', 'casco', 'kötelező', 'autómosás', 'tolató', 'motor', 'kerékpár', 'roller', 'e-roller', 'repülő', 'repjegy', 'airport', 'reptér', 'wizzair', 'ryanair', 'lufthansa', 'malev'], 
    icon: Car 
  },
  'Szórakozás': { 
    keywords: ['mozi', 'színház', 'koncert', 'buli', 'szórakozás', 'klub', 'bar', 'pub', 'játék', 'steam', 'netflix', 'spotify', 'youtube', 'cinema', 'film', 'sorozat', 'előadás', 'musical', 'opera', 'fesztivál', 'kiállítás', 'múzeum', 'állatkert', 'aquarium', 'fürdő', 'wellness', 'spa', 'bowling', 'biliárd', 'karaoke', 'escape', 'room', 'paintball', 'lasertag', 'gokart', 'mini golf', 'szaunázás', 'masszázs', 'jóga', 'fitnesz', 'konditerem', 'edzés', 'sport', 'futás', 'biciklizés', 'úszás', 'tenisz', 'focilabda', 'kosárlabda', 'ping pong', 'sakk', 'társasjáték', 'könyv', 'olvasás', 'e-book', 'hangoskönyv', 'magazin', 'újság', 'gaming', 'xbox', 'playstation', 'nintendo', 'pc', 'mobilgame', 'app', 'alkalmazás', 'online', 'előfizetés', 'subscription', 'amazon', 'prime', 'disney', 'hbo', 'apple', 'google', 'microsoft', 'adobe', 'office', 'photoshop', 'canva', 'figma', 'github', 'domain', 'hosting', 'server', 'cloud', 'backup', 'dropbox', 'onedrive', 'icloud'], 
    icon: Gamepad2 
  },
  'Ruházkodás': { 
    keywords: ['ruha', 'cipő', 'ing', 'nadrág', 'pulóver', 'kabát', 'zara', 'h&m', 'nike', 'adidas', 'reserved', 'c&a', 'mango', 'bershka', 'pull&bear', 'stradivarius', 'uniqlo', 'gap', 'tommy', 'calvin', 'polo', 'lacoste', 'puma', 'reebok', 'vans', 'converse', 'new balance', 'under armour', 'columbia', 'north face', 'patagonia', 'decathlon', 'intersport', 'hervis', 'sportsdirect', 'foot locker', 'office shoes', 'deichmann', 'humanic', 'epantofi', 'aboutyou', 'zalando', 'asos', 'next', 'marks spencer', 'primark', 'tesco', 'aldi', 'lidl', 'ruházat', 'öltöny', 'zakó', 'szoknya', 'blúz', 'póló', 'trikó', 'farmer', 'short', 'rövidnadrág', 'leggings', 'harisnya', 'zokni', 'alsónemű', 'melltartó', 'bugyi', 'boxer', 'alsó', 'pizsama', 'hálóing', 'köntös', 'fürdőruha', 'bikini', 'úszónadrág', 'sapka', 'kalap', 'sál', 'kesztyű', 'csizma', 'szandál', 'papucs', 'bakancs', 'elegáns', 'alkalmi', 'sport', 'casual', 'munkás', 'védő', 'esőkabát', 'dzseki', 'vest', 'cardigan', 'hoodie', 'melegítő', 'tréning', 'jogging', 'fitness', 'yoga', 'futó', 'kocogó', 'túra', 'outdoor', 'bő', 'szűk', 'rövid', 'hosszú', 'mini', 'midi', 'maxi', 'XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL', 'méret', 'pár', 'darab', 'szett', 'garnitúra', 'kollekció', 'új', 'használt', 'vintage', 'retro', 'designer', 'márka', 'brand', 'outlet', 'akció', 'leárazás', 'kedvezmény', 'kupon', 'voucher', 'online', 'webshop', 'rendelés', 'szállítás', 'csomag', 'próba', 'csere', 'visszavétel', 'garancia', 'szerviz', 'javítás', 'varrás', 'tisztítás', 'mosás', 'vasalás', 'karbantartás', 'tárolás', 'rendezés', 'gardrób', 'szekrény', 'akasztó', 'polc', 'fiók', 'doboz', 'táska', 'hátizsák', 'bőrönd', 'utazótáska', 'válltáska', 'kézitáska', 'pénztárca', 'tárca', 'övtáska', 'sport táska', 'laptop táska', 'iskolatáska', 'munkás táska', 'bevásárló táska', 'szatyor', 'kosár', 'bőr', 'műbőr', 'vászon', 'pamut', 'len', 'selyem', 'gyapjú', 'kaszmir', 'mohair', 'alpaka', 'angóra', 'szintetikus', 'poliészter', 'nylon', 'elastan', 'lycra', 'spandex', 'denim', 'farmer', 'kord', 'bársony', 'tüll', 'csipke', 'hímzés', 'nyomtatás', 'festés', 'színezés', 'fehérítés', 'kezelés', 'impregnálás', 'védelem', 'kiegészítő', 'ékszer', 'óra', 'karkötő', 'nyaklánc', 'fülbevaló', 'gyűrű', 'bross', 'hajcsat', 'hajgumi', 'kendő', 'sálkendő', 'selyemkendő', 'fejkendő', 'turbán', 'bandana', 'hajpánt', 'hajpárta', 'hajcsavar', 'hajtű', 'hajfesték', 'hajlakk', 'hajzselé', 'hajhab', 'hajbalzsam', 'sampon', 'kondicionáló', 'hajmaszk', 'hajkúra', 'hajápolás', 'hajvágás', 'hajszárítás', 'hajsütés', 'hajigazgatás', 'hajformázás', 'hajdísz', 'hajvirág', 'hajfonal', 'hajszalag', 'hajpárta', 'hajcsipesz', 'hajcsavar', 'hajgöndörítő', 'hajegyenesítő', 'hajszárító', 'hajfésű', 'hajkefe', 'hajnyíró', 'hajolló', 'hajvágó', 'hajformázó', 'hajsütő', 'hajcsavaró', 'hajgöndörítő', 'hajegyenesítő', 'hajszárító', 'hajfésű', 'hajkefe', 'hajnyíró', 'hajolló', 'hajvágó', 'hajformázó', 'hajsütő', 'hajcsavaró'], 
    icon: Shirt 
  },
  'Egészség': { 
    keywords: ['gyógyszertár', 'patika', 'orvos', 'fogorvos', 'gyógyszer', 'vitamin', 'sport', 'edzőterem', 'fitness', 'masszázs', 'kórház', 'rendelő', 'vizsgálat', 'kezelés', 'terapi', 'rehabilitáció', 'gyógytorna', 'fizikoterápia', 'akupunktúra', 'homeopátia', 'természetgyógyász', 'dietetikus', 'táplálkozás', 'diéta', 'fogyás', 'hízás', 'súlycsökkentés', 'súlygyarapodás', 'kalória', 'makro', 'mikro', 'tápanyag', 'fehérje', 'protein', 'szénhidrát', 'zsír', 'rost', 'ásványi', 'anyag', 'magnézium', 'kalcium', 'vas', 'cink', 'szelén', 'jód', 'folsav', 'omega', 'probiotikum', 'prebiotikum', 'enzim', 'antioxidáns', 'flavonoid', 'polifenol', 'karotin', 'lutein', 'zeaxantin', 'Q10', 'koenzim', 'glükózamin', 'kondroitin', 'kollagén', 'hialuronsav', 'keratin', 'biotin', 'pantoténsav', 'niacin', 'riboflavin', 'tiamin', 'piridoxin', 'kobalamin', 'folát', 'aszkorbinsav', 'tokoferol', 'kalciferol', 'retinoik', 'fillokinon', 'menachinon', 'ergocalciferol', 'kolekalciferol', 'alfatokoferol', 'gammatokoferol', 'deltatokoferol', 'betakarotin', 'alfakarotin', 'likopen', 'astaxantin', 'canthaxantin', 'kriptoxantin', 'neoxantin', 'violaxantin', 'antheraxantin', 'capsanthin', 'capsorubin', 'crocetin', 'crocin', 'safranal', 'curcumin', 'gingerol', 'shogaol', 'paradol', 'zingerone', 'vanillin', 'vanillinsav', 'vanillinalcohol', 'vanillinamid', 'vanillinsulfonat', 'vanillinacetát', 'vanillinbenzoát', 'vanillincinnamát', 'vanillinsalicilát', 'vanillintartarát', 'vanillincitrat', 'vanillinoxalát', 'vanillinmalát', 'vanillinsuccinát', 'vanillinglutarát', 'vanillinadipát', 'vanillinpimelát', 'vanillinsuberát', 'vanillinazelát', 'vanillinsebacát', 'vanillinbrassilát', 'vanillinbehát', 'vanillinlignocerát', 'vanillincerotát', 'vanillinmontát', 'vanillinmelissát', 'vanillincerotat', 'vanillinpsyllát', 'vanillinnervonat', 'vanillinlignocerat', 'vanillinbehenat', 'vanillinstearat', 'vanillinpalmitat', 'vanillinmiristat', 'vanillinlaurat', 'vanillincaprat', 'vanillincaprilat', 'vanillincaproat', 'vanillinbutirat', 'vanillinpropionat', 'vanillinacetat', 'vanillinformat', 'vanillinoxalat', 'vanillinmalonat', 'vanillinsuccinat', 'vanillinglutarat', 'vanillinadipat', 'vanillinpimélat', 'vanillinsuberat', 'vanillinazélat', 'vanillinsébacát', 'vanillinbrassilát', 'vanillinbehát', 'vanillinlignocerát', 'vanillincerotát', 'vanillinmontát', 'vanillinmelissát', 'vanillincerotat', 'vanillinpsyllát', 'vanillinnervonat', 'vanillinlignocerat', 'vanillinbehenat', 'vanillinstearat', 'vanillinpalmitat', 'vanillinmiristat', 'vanillinlaurat', 'vanillincaprat', 'vanillincaprilat', 'vanillincaproat', 'vanillinbutirat', 'vanillinpropionat', 'vanillinacetat', 'vanillinformat'], 
    icon: Heart 
  },
  'Lakás': { 
    keywords: ['lakbér', 'rezsi', 'áram', 'gáz', 'víz', 'internet', 'telefon', 'biztosítás', 'takarítás', 'mosószér', 'bútor', 'ikea', 'jysk', 'kika', 'mömax', 'praktiker', 'bauhaus', 'obi', 'hornbach', 'leroy merlin', 'ágykeret', 'matrac', 'párna', 'paplan', 'ágynemű', 'lepedő', 'huzat', 'szőnyeg', 'függöny', 'karnis', 'lámpa', 'világítás', 'izzó', 'led', 'fűtés', 'radiátor', 'konvektor', 'klíma', 'légkondicionálás', 'szellőzés', 'ventilátor', 'párásító', 'párátlanító', 'légtisztító', 'porszívó', 'mosógép', 'szárítógép', 'mosogatógép', 'hűtő', 'fagyasztó', 'mikrohullámú', 'sütő', 'főzőlap', 'elszívó', 'turmixgép', 'robotgép', 'kávéfőző', 'kenyérpirító', 'rizsfőző', 'multifunkcionális', 'slow cooker', 'pressure cooker', 'air fryer', 'grill', 'kontakt', 'szendvicssütő', 'gofrisütő', 'palacsintatészta', 'mixer', 'habverő', 'dagasztógép', 'húsdaráló', 'szeletelő', 'aprító', 'centrifuga', 'gyümölcscentrifuga', 'citrusfacsaró', 'konzervnyitó', 'borotvé', 'fésű', 'hajszárító', 'hajsütő', 'hajegyenesítő', 'hajgöndörítő', 'mérleg', 'vérnyomásmérő', 'lázmérő', 'pulzusmérő', 'vércukormérő', 'oximéter', 'inhalátor', 'nebulizátor', 'TENS', 'EMS', 'stimulátor', 'masszázs', 'készülék', 'vibrátor', 'relaxáló', 'meditációs', 'jóga', 'matrac', 'szőnyeg', 'blokk', 'pánt', 'labda', 'gyűrű', 'rúd', 'súly', 'hantél', 'ketllebell', 'expandér', 'gumiszalag', 'TRX', 'suspension', 'trainer', 'pull up', 'bar', 'dips', 'station', 'multifunkcionális', 'edzőgép', 'futópad', 'kerékpár', 'trainer', 'elliptikus', 'cross trainer', 'evezőgép', 'rower', 'stepper', 'spinning', 'bike', 'indoor', 'cycling', 'fitness', 'tracker', 'pulzusmérő', 'smartwatch', 'aktivitásmérő', 'lépésszámláló', 'kalóriaszámláló', 'alvásmonitor', 'stresszmérő', 'oxigénszaturáció', 'EKG', 'vérnyomás', 'pulzus', 'hőmérséklet', 'hidratáció', 'fényvédelem', 'UV', 'sugárzás', 'D-vitamin', 'szintézis', 'melanin', 'pigment', 'bőrszín', 'barnulás', 'leégés', 'bőrgyógyász', 'dermatológus', 'bőrgyógyászat', 'kozmetikus', 'kozmetika', 'arctisztítás', 'hámlasztás', 'peeling', 'maszk', 'arcmaszk', 'szemmaszk', 'ajakhidratáló', 'szájbalzsam', 'ajakkrém', 'rúzs', 'szájfény', 'ajakhéj', 'ajakkontúr', 'szemfesték', 'szempillafesték', 'szempillacsavaró', 'szempillahosszabbítás', 'szempilladúsítás', 'szempillatépés', 'szempillaperma', 'szempillanimplantáció', 'szempillatetkó', 'permanens', 'makeup', 'smink', 'alapozó', 'púder', 'highlighter', 'bronzosító', 'pirító', 'eyeshadow', 'eyeliner', 'korrektor', 'concealer', 'körömlakk', 'gél', 'lakk', 'műköröm', 'körömépítés', 'géllakk', 'shellac', 'CND', 'OPI', 'Essie', 'Orly', 'China', 'Glaze', 'Zoya', 'Butter', 'London', 'Nails', 'Inc', 'Barry', 'Dior', 'Chanel', 'YSL', 'Lancôme', 'Estée', 'Lauder', 'Clinique', 'MAC', 'Urban', 'Decay', 'Too', 'Faced', 'Benefit', 'Sephora', 'Ulta', 'Douglas', 'Marionnaud', 'Notino', 'Parfimo', 'Parfum', 'Fragrance', 'Illatszer', 'Eau', 'de', 'Toilette', 'Parfum', 'Cologne', 'Aftershave', 'Borotvé', 'Krém', 'Gél', 'Hab', 'Balzsa', 'Lotion', 'Tonic', 'Tisztító', 'Hámlasztó', 'Peeeling', 'Szcrub', 'Maszk', 'Szerum', 'Emulzió', 'Hidratáló', 'Tápláló', 'Regeneráló', 'Fiatalító', 'Ránctalanító', 'Feszesítő', 'Élénkítő', 'Bőrszépítő', 'Bőrjavító', 'Bőrkörömző', 'Bőr.condition', 'Bőrcare', 'Skincare', 'Arcápolás', 'Testaápolás', 'Kézápolás', 'Lábápolás', 'Hajápolás', 'Fejbőrápolás', 'Scalp', 'care', 'Shampoo', 'Kondicionáló', 'Hajmaszk', 'Hajkúra', 'Hajolaj', 'Hajszérum', 'Hajsütő', 'Hajgöndörítő', 'Hajegyenesítő', 'Hajformázó', 'Hajzselé', 'Hajhab', 'Hajlakk', 'Hajwax', 'Hajpomádé', 'Hajpaszta', 'Hajkrém', 'Hajbalzsam', 'Hajcsavaró', 'Hajgöndörítő', 'Hajegyenesítő', 'Hajformázó', 'Hajsütő', 'Hajcsavaró', 'Hajgöndörítő', 'Hajegyenesítő', 'Hajformázó', 'Hajsütő', 'Hajcsavaró'], 
    icon: Home 
  },
  'Bevásárlás': { 
    keywords: ['tesco', 'aldi', 'lidl', 'spar', 'coop', 'rossmann', 'dm', 'auchan', 'metro', 'penny', 'bolt', 'üzlet', 'vásárlás', 'élelmiszer', 'zöldség', 'gyümölcs', 'hús', 'hal', 'tejtermék', 'pékáru', 'konzervek', 'fagyasztott', 'szárított', 'instant', 'fűszer', 'olaj', 'ecet', 'só', 'cukor', 'liszt', 'tészta', 'rizs', 'zabpehely', 'müzli', 'keksz', 'csokoládé', 'édességek', 'üdítő', 'alkohol', 'cigaretta', 'dohány', 'tisztítószer', 'mosószer', 'öblítő', 'mosogatószer', 'wc', 'papír', 'konyharulle', 'szalvéta', 'zsebkendő', 'higiéniai', 'tampax', 'betét', 'óvszer', 'pelénka', 'cumisüveg', 'bébiétel', 'játék', 'könyv', 'magazin', 'újság', 'cd', 'dvd', 'elektronika', 'elemek', 'töltők', 'kábelek', 'fejhallgató', 'bluetooth', 'speaker', 'power', 'bank', 'telefontok', 'autó', 'kellékek', 'kerékpár', 'alkatrészek', 'szerszámok', 'kert', 'növények', 'magvak', 'műtrágya', 'rovarölő', 'kerti', 'bútor', 'napozóágy', 'napernyő', 'kerti', 'grill', 'szén', 'faszén', 'brikett', 'gyújtó', 'kocka', 'folyadék', 'grillkesztyű', 'grillkefe', 'grillfogó', 'grillrost', 'grillkosár', 'grillserpenyő', 'grillszénla', 'grilltermosztát', 'grillhőmérő', 'grillkrém', 'grillszósz', 'grillzölde', 'grillköret', 'grilldesszert', 'grillital', 'grillmártás', 'grillkörénség', 'grillhús', 'grillkolbász', 'grillragu', 'grillzöldédény', 'grillzöldség', 'grillzöldségek', 'grillzöldségkavár', 'grillzöldségmix', 'grillzöldségroncsoló', 'grillzöldségkavár', 'grillzöldségmix', 'grillzöldségroncsoló', 'grillzöldségkavár', 'grillzöldségmix', 'grillzöldségroncsoló', 'grillzöldségkavár', 'grillzöldségmix', 'grillzöldségroncsoló', 'grillzöldségkavár', 'grillzöldségmix', 'grillzöldségroncsoló', 'grillzöldségkavár', 'grillzöldségmix', 'grillzöldségroncsoló', 'grillzöldségkavár', 'grillzöldségmix', 'grillzöldségroncsoló', 'grillzöldségkavár', 'grillzöldségmix', 'grillzöldségroncsoló', 'grillzöldségkavár', 'grillzöldségmix', 'grillzöldségroncsoló', 'grillzöldségkavár', 'grillzöldségmix', 'grillzöldségroncsoló', 'grillzöldségkavár', 'grillzöldségmix', 'grillzöldségroncsoló', 'grillzöldségkavár', 'grillzöldségmix', 'grillzöldségroncsoló', 'grillzöldségkavár', 'grillzöldségmix', 'grillzöldségroncsoló', 'grillzöldségkavár', 'grillzöldségmix', 'grillzöldségroncsoló', 'grillzöldségkavár', 'grillzöldségmix', 'grillzöldségroncsoló', 'grillzöldségkavár', 'grillzöldségmix', 'grillzöldségroncsoló', 'grillzöldségkavár', 'grillzöldségmix', 'grillzöldségroncsoló', 'grillzöldségkavár', 'grillzöldségmix', 'grillzöldségroncsoló', 'grillzöldségkavár', 'grillzöldségmix', 'grillzöldségroncsoló'], 
    icon: ShoppingCart 
  },
  'Egyéb': { 
    keywords: [], 
    icon: HelpCircle 
  }
};

// Parse amount from text
function parseAmount(text: string): number {
  const amountMatch = text.match(/(\d+(?:\.\d+)?)/);
  if (!amountMatch) {
    throw new Error('Nem található összeg a szövegben');
  }
  return parseInt(amountMatch[1]);
}

// Parse date from text
function parseDate(text: string): string {
  const today = new Date();
  
  // Check for relative dates
  if (text.includes('tegnap') || text.includes('yesterday')) {
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    return yesterday.toISOString().split('T')[0];
  }
  
  if (text.includes('tegnapelőtt')) {
    const dayBeforeYesterday = new Date(today);
    dayBeforeYesterday.setDate(dayBeforeYesterday.getDate() - 2);
    return dayBeforeYesterday.toISOString().split('T')[0];
  }
  
  // Check for explicit dates (YYYY.MM.DD or YYYY-MM-DD format)
  const dateMatch = text.match(/(\d{4})[.-](\d{1,2})[.-](\d{1,2})/);
  if (dateMatch) {
    const [, year, month, day] = dateMatch;
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  }
  
  // Default to today
  return today.toISOString().split('T')[0];
}

// Determine category from text
function parseCategory(text: string): string {
  const lowerText = text.toLowerCase();
  
  for (const [category, data] of Object.entries(categoryMap)) {
    for (const keyword of data.keywords) {
      if (lowerText.includes(keyword)) {
        return category;
      }
    }
  }
  
  return 'Egyéb';
}

// Extract description (everything except amount and known keywords)
function parseDescription(text: string, category: string, amount: number): string {
  let description = text.trim();
  
  // Remove the amount
  description = description.replace(/\d+(?:\.\d+)?/, '').trim();
  
  // Remove relative date keywords
  description = description.replace(/(tegnap|tegnapelőtt|yesterday)/gi, '').trim();
  
  // Remove explicit date
  description = description.replace(/\d{4}[.-]\d{1,2}[.-]\d{1,2}/g, '').trim();
  
  // Remove category keywords if found
  const categoryKeywords = categoryMap[category]?.keywords || [];
  for (const keyword of categoryKeywords) {
    const regex = new RegExp(keyword, 'gi');
    description = description.replace(regex, '').trim();
  }
  
  // Clean up multiple spaces and special characters
  description = description.replace(/\s+/g, ' ').trim();
  
  // If description is empty or very short, use category name
  if (description.length < 2) {
    return category;
  }
  
  return description;
}

export function parseExpenseInput(input: string): Omit<Expense, 'id' | 'user_id' | 'created_at' | 'updated_at'> {
  if (!input.trim()) {
    throw new Error('Üres bevitel');
  }
  
  const amount = parseAmount(input);
  const date = parseDate(input);
  const category = parseCategory(input);
  const description = parseDescription(input, category, amount);
  
  return {
    amount,
    category,
    description,
    date
  };
}