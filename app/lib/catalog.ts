export type Product = {
  slug: string;
  name: string;
  category: string;
  price: number;
  color: string;
  description: string;
  details: string[];
  image: string;
  tag?: string;
  trending?: boolean;
  trendRank?: number;
};

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=85`;

export const products: Product[] = [
  { slug:"sculpted-blazer", name:"The Sculpted Blazer", category:"Tailoring", price:12800, color:"Warm Sand", description:"A softly structured silhouette with considered proportions. Cut to bring quiet definition to everyday dressing.", details:["Relaxed, tailored fit","Single-button closure","Fully lined","Dry clean only"], image:photo("photo-1591047139829-d91aecb6caea"), tag:"Bestseller", trending:true, trendRank:4 },
  { slug:"form-knit", name:"The Form Knit", category:"Knitwear", price:6400, color:"Oat", description:"An effortless layer in a tactile, softly weighted knit. Designed for the in-between moments.", details:["Soft-touch knit","Relaxed silhouette","Ribbed neckline and cuffs","Hand wash cold"], image:photo("photo-1576566588028-4147f3842f27") },
  { slug:"column-trouser", name:"The Column Trouser", category:"Essentials", price:7200, color:"Espresso", description:"A fluid, elongated line with a considered drape. A foundation for countless ways of dressing.", details:["High-rise waist","Straight-leg silhouette","Side pockets","Gentle machine wash"], image:"https://shopattersee.com/cdn/shop/files/20251112_ATTERSEE_ATHE_PINTUCK_TAILORED_TROUSERSESPRESSO_003_1024x.jpg?v=1772633641", tag:"Bestseller", trending:true, trendRank:3 },
  { slug:"everyday-shirt", name:"The Everyday Shirt", category:"Essentials", price:5800, color:"Ivory", description:"A refined essential with an easy drape and a little room to move.", details:["Relaxed fit","Concealed button placket","Lightweight woven fabric","Gentle machine wash"], image:photo("photo-1598554747436-c9293d6a588f"), tag:"New" },
  { slug:"soft-structure-dress", name:"The Soft Structure Dress", category:"Dresses", price:14900, color:"Stone", description:"An understated statement shaped by clean lines, movement, and beautiful restraint.", details:["Midi length","Defined waist","Side seam pockets","Dry clean only"], image:photo("photo-1566174053879-31528523f8ae") },
  { slug:"weekend-tote", name:"The Weekend Tote", category:"Objects", price:4900, color:"Natural", description:"A considered carry-all for the everyday edit, made to go wherever the day takes you.", details:["Generous interior","Interior slip pocket","Reinforced handles","Spot clean"], image:photo("photo-1590874103328-eac38a683ce7") },

  { slug:"belted-wool-coat", name:"The Belted Wool Coat", category:"Tailoring", price:18900, color:"Chocolate", description:"A long, softly structured coat with a generous line and a quietly defined waist. Designed to make outerwear the whole look.", details:["Relaxed longline silhouette","Wide lapel and clean front","Self-tie waist belt","Fully lined · Dry clean only"], image:photo("photo-1539533018447-63fcce2678e3"), tag:"Trending", trending:true, trendRank:1 },
  { slug:"volume-trouser", name:"The Volume Trouser", category:"Tailoring", price:8400, color:"Stone", description:"A modern wide-leg shape with fluid movement and a clean, high-rise finish. Easy volume, balanced by precise tailoring.", details:["High-rise waistband","Front pleat detailing","Relaxed wide leg","Side pockets"], image:photo("photo-1789110853687-71692f0e86be"), tag:"Trending", trending:true, trendRank:2 },
  { slug:"cropped-leather-blouson", name:"The Leather Blouson", category:"Tailoring", price:16900, color:"Ink", description:"A cropped leather layer with a confident edge and a softly sculpted shape. The new finishing piece for simple looks.", details:["Cropped relaxed fit","Structured collar","Zip-front fastening","Professional leather care"], image:photo("photo-1771580425717-432119336ab1"), tag:"Trending", trending:true, trendRank:5 },
  { slug:"pinstripe-blazer", name:"The Pinstripe Blazer", category:"Tailoring", price:13800, color:"Charcoal", description:"A sharp, elongated blazer softened by an easy fit. A modern take on precise, everyday power dressing.", details:["Single-breasted front","Fine pinstripe finish","Lightly structured shoulders","Fully lined"], image:photo("photo-1771072426459-1ab467cd80f0"), tag:"Trending", trending:true, trendRank:6 },
  { slug:"plush-collar-coat", name:"The Plush Collar Coat", category:"Tailoring", price:21800, color:"Deep Mocha", description:"A tactile statement layer with a plush finish and an enveloping silhouette. Rich texture, kept beautifully restrained.", details:["Soft plush texture","Relaxed straight silhouette","Side pockets","Professional dry clean"], image:photo("photo-1570215779942-7514932a7e94"), tag:"Trending", trending:true, trendRank:7 },
  { slug:"cable-knit-jumper", name:"The Cable Knit Jumper", category:"Knitwear", price:8900, color:"Soft Ivory", description:"A generous, tactile knit that brings warmth and dimension to the everyday wardrobe. Made for easy layering.", details:["Textured cable-knit finish","Relaxed fit","Ribbed neckline and cuffs","Hand wash cold"], image:photo("photo-1790933286244-9974c10d4a0f"), tag:"Trending", trending:true, trendRank:8 },
  { slug:"botanical-midi-dress", name:"The Botanical Midi Dress", category:"Dresses", price:12400, color:"Dark Floral", description:"A fluid floral silhouette with a romantic finish. A little pattern, balanced by an elegant and easy shape.", details:["Midi length","Soft draped silhouette","Floral print","Gentle machine wash"], image:photo("photo-1787504734584-3c802fca7f19"), tag:"Trending", trending:true, trendRank:9 },
  { slug:"velvet-column-dress", name:"The Velvet Column Dress", category:"Dresses", price:14900, color:"Black", description:"A clean, elongated silhouette in rich velvet. Made for evenings that call for texture rather than excess.", details:["Column silhouette","Velvet-touch finish","Elegant neckline","Dry clean only"], image:"https://www.dresshireau.com.au/cdn/shop/files/yasmin-maxi-dress-black-velvet-243820_1800x1800_99aa774a-bffc-4107-99a7-72d63be2d4b5_600x.jpg?v=1721104305", tag:"Trending", trending:true, trendRank:10 },
  { slug:"sheer-lace-layer", name:"The Sheer Lace Layer", category:"Essentials", price:6200, color:"Black", description:"A delicate layer that adds depth to simple dressing. Wear it under tailoring or let the texture stand alone.", details:["Lightweight sheer lace","Close, comfortable fit","Long sleeves","Hand wash cold"], image:"https://cdn.bsl.com.tr/ContentImages/Product/2025-kis/20344/dantel-top_20344_siyah-siyah_5_buyuk.webp", tag:"Trending", trending:true, trendRank:11 },
  { slug:"deco-evening-dress", name:"The Deco Evening Dress", category:"Dresses", price:18900, color:"Aubergine", description:"An evening silhouette with expressive detail and a soft, fluid finish. A statement piece with a refined point of view.", details:["Elegant occasion silhouette","Embellished surface detail","Soft lining","Specialist dry clean"], image:"https://www.elahe.in/cdn/shop/files/39_965374da-74b3-4fd9-ad33-42dedcf1aa6b_2048x.jpg?v=1738395596", tag:"Trending", trending:true, trendRank:12 }
];

export const formatPrice = (price:number) => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(price);
