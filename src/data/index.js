import leatherShoes from '../assets/leather-shoes.jpg'
import leatherGloves from '../assets/leather-gloves.jpg'

export const PRODUCTS = [
  { id:1,  name:'Sheep Nappa Garment',  origin:'sheep',   finish:'nappa',    thickness:'0.5–0.8mm', applications:['Jackets','Gloves'],  color:'#c9a07a', image:'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=600&q=80', description:'Ultra-soft nappa finish ideal for high-end garment applications. Consistent grain, uniform dyeing, exceptional drape and body.' },
  { id:2,  name:'Goat Glove Leather',   origin:'goat',    finish:'nappa',    thickness:'0.4–0.6mm', applications:['Gloves','Wallets'], color:'#8B6340', image:leatherGloves, description:'Fine-grained, supple goat leather with exceptional hand feel. Benchmark grade for precision glove and small goods manufacturing.' },
  { id:3,  name:'Cow Full Grain',       origin:'cow',     finish:'pullup',   thickness:'1.2–1.8mm', applications:['Shoes','Bags'],     color:'#6b4a2a', image:leatherShoes, description:'Premium full grain cowhide with natural pull-up effect. Develops rich patina with use — favoured by heritage boot makers.' },
  { id:4,  name:'Buffalo Heavy Suede',  origin:'buffalo', finish:'suede',    thickness:'1.5–2.2mm', applications:['Shoes','Jackets'],  color:'#4a3020', image:'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80', description:'Durable buffalo suede with rich nap texture. Excellent abrasion resistance for heavy-duty footwear and outerwear production.' },
  { id:5,  name:'Sheep Oily Nubuck',    origin:'sheep',   finish:'oily',     thickness:'0.6–0.9mm', applications:['Jackets'],          color:'#a07850', image:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80', description:'Oily nubuck finish with vintage patina effect. High absorption rate, tactile surface — prized in luxury garment production.' },
  { id:6,  name:'Cow Embossed Croco',   origin:'cow',     finish:'embossed', thickness:'1.0–1.4mm', applications:['Bags','Wallets'],   color:'#5a3a20', image:'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80', description:'Crocodile-embossed cowhide for luxury bag and accessory production. Custom pattern scales and depths available on order.' },
  { id:8,  name:'Goat Suede Lining',    origin:'goat',    finish:'suede',    thickness:'0.3–0.5mm', applications:['Wallets','Gloves'], color:'#b89060', image:'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80', description:'Micro-suede goat leather with even nap. Perfect for premium linings, small leather goods, and glove interior finishing.' },
  { id:9,  name:'Cow Oily Pull-up',     origin:'cow',     finish:'oily',     thickness:'1.3–1.9mm', applications:['Shoes','Bags'],     color:'#7a5030', image:'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600&q=80', description:'Waxy pull-up effect with natural markings and character. Each hide unique — popular with artisan shoemakers worldwide.' },
  { id:10, name:'Sheep Suede Garment',  origin:'sheep',   finish:'suede',    thickness:'0.5–0.7MM', applications:['Jackets','Gloves'], color:'#c4a080', image:'https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=600&q=80', description:'Buttery soft sheep suede for premium garments. Even nap, consistent grain across the full hide — superior to split suede.' },
];

export const TIMELINE = [
  { year:'1991', title:'Founded', desc:'Super Enterprises established in Karachi by Mr. Muhammad Azeem, Qualified Leather Technologist from the Institute of Leather Technology, Gujranwala.' },
  { year:'1992', title:'Garment Leather Foundations', desc:'Began manufacturing sheep and goat skin leathers for jacket and glove industries. Established core expertise in soft nappa and suede grades.' },
  { year:'1995', title:'Heavy Leather Expansion', desc:'Extended into cow and buffalo leather processing — entering the footwear and bag manufacturing sectors with heavier, full-grain grades.' },
  { year:'2013', title:'International Export Launch', desc:'Entered the global leather export market. Began supplying international buyers and traders in the USA, Europe, and UAE with certified grades.' },
  { year:'2020', title:'Finished Goods Manufacturing', desc:'Launched in-house production of finished leather goods — garments, bags, wallets, and custom-order products for global brands and private label buyers.' },
];

export const MARKETS = [
  { name:'United States', flag:'🇺🇸', status:'Primary Market', color:'#C19A6B' },
  { name:'United Kingdom', flag:'🇬🇧', status:'Active', color:'#b08050' },
  { name:'Germany', flag:'🇩🇪', status:'Active', color:'#9a6a40' },
  { name:'Italy', flag:'🇮🇹', status:'Active', color:'#8a5a30' },
  { name:'United Arab Emirates', flag:'🇦🇪', status:'Active', color:'#7a4a20' },
  { name:'Global Traders', flag:'🌍', status:'Open', color:'#6a3a10' },
];

export const STATS = [
  { num:'28+', label:'Years in Trade' },
  { num:'65',  label:'Skilled Workers' },
  { num:'9',   label:'Leather Grades' },
  { num:'5',   label:'Export Markets' },
];

export const WORKFLOW = [
  { step:'01', title:'Hide Selection & Grading', desc:'Raw hides sourced and classified by origin, grade, and weight. Defects mapped, cutting yield optimised per order spec.' },
  { step:'02', title:'Tanning Process', desc:'Chrome, vegetable, or combination tannage applied based on end use. pH and temperature monitored throughout processing.' },
  { step:'03', title:'Finishing & Surface Treatment', desc:'Dyeing, fatliquoring, buffing, embossing, and top-coat application — customised to buyer\'s specified hand and appearance.' },
  { step:'04', title:'Quality Control', desc:'Physical testing — tensile, tear, flexing. Chemical screening for REACH compliance. Thickness gauge check across every batch.' },
  { step:'05', title:'Export Ready', desc:'Packed to buyer specification. Commercial invoice, packing list, and test reports prepared. DHL/sea freight arranged per order terms.' },
];

export const TEAM_FEATURES = [
  { icon:'precision', title:'Thickness Precision', body:'±0.1mm tolerance across the full hide. Consistent splitting and buffing for uniform garment and footwear cuts.' },
  { icon:'color', title:'Color Consistency', body:'Batch-matched dyeing with spectrophotometric verification. Repeat orders delivered within ΔE < 1.5.' },
  { icon:'reach', title:'REACH Compliance', body:'EU chemical regulation adherence for all export grades. Tested for restricted substances including azo dyes and heavy metals.' },
  { icon:'tannage', title:'Custom Tannage', body:'Chrome, vegetable, and combination tannage available. Tailored formulations for specific softness, temper, and tear strength.' },
];
