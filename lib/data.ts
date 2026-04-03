export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  subcategory: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  reviews: number;
  images: string[];
  description: string;
  features: string[];
  stock: number;
  trending?: boolean;
}

export interface SubCategory {
  id: string;
  name: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
  subcategories: SubCategory[];
}

export const CATEGORIES: Category[] = [
  { id: 'fashion', name: 'Fashion', icon: '👗', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&fit=crop', subcategories: [
    { id: 'men', name: 'Men' }, { id: 'women', name: 'Women' }, { id: 'kids', name: 'Kids' }
  ]},
  { id: 'electronics', name: 'Electronics', icon: '💻', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&fit=crop', subcategories: [
    { id: 'laptops', name: 'Laptops' }, { id: 'mobiles', name: 'Mobiles' }, { id: 'tablets', name: 'Tablets' }, { id: 'accessories', name: 'Accessories' }, { id: 'cameras', name: 'Cameras' }, { id: 'gaming', name: 'Gaming' }
  ]},
  { id: 'beauty', name: 'Beauty', icon: '💄', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&fit=crop', subcategories: [
    { id: 'skincare', name: 'Skincare' }, { id: 'haircare', name: 'Haircare' }, { id: 'perfumes', name: 'Perfumes' }, { id: 'bodycare', name: 'Body Care' }
  ]},
  { id: 'home', name: 'Home', icon: '🏠', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&fit=crop', subcategories: [
    { id: 'furniture', name: 'Furniture' }, { id: 'decor', name: 'Decor' }, { id: 'kitchen', name: 'Kitchen' }
  ]},
  { id: 'sports', name: 'Sports', icon: '🏃', image: 'https://images.unsplash.com/photo-1461896836934-bd45ba3a291c?w=400&fit=crop', subcategories: [
    { id: 'fitness', name: 'Fitness Equipment' }, { id: 'shoes', name: 'Sports Shoes' }, { id: 'apparel', name: 'Sports Apparel' }
  ]},
  { id: 'toys', name: 'Toys', icon: '🧸', image: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&fit=crop', subcategories: [
    { id: 'action', name: 'Action Figures' }, { id: 'educational', name: 'Educational' }, { id: 'board-games', name: 'Board Games' }
  ]},
  { id: 'baby', name: 'Baby Products', icon: '👶', image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&fit=crop', subcategories: [
    { id: 'clothing', name: 'Clothing' }, { id: 'feeding', name: 'Feeding' }, { id: 'diapers', name: 'Diapers & Wipes' }
  ]},
  { id: 'books', name: 'Books', icon: '📚', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&fit=crop', subcategories: [
    { id: 'fiction', name: 'Fiction' }, { id: 'non-fiction', name: 'Non-Fiction' }, { id: 'academic', name: 'Academic' }
  ]},
];

// Helper to generate products
function gen(id: string, name: string, brand: string, cat: string, sub: string, price: number, origPrice: number, rating: number, reviews: number, img: string, desc: string, features: string[], trending?: boolean): Product {
  return { id, name, brand, category: cat, subcategory: sub, price, originalPrice: origPrice, discount: Math.round(((origPrice - price) / origPrice) * 100), rating, reviews, images: [img], description: desc, features, stock: Math.floor(Math.random() * 50) + 5, trending };
}

export const ALL_PRODUCTS: Product[] = [
  // ===== FASHION - MEN =====
  gen('fm1','Slim Fit Cotton Shirt','Arrow','fashion','men',799,1499,4.3,230,'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&fit=crop','Premium slim fit cotton shirt for everyday wear.',['100% Cotton','Machine Washable','Slim Fit'],true),
  gen('fm2','Classic Polo T-Shirt','US Polo','fashion','men',599,999,4.5,340,'https://images.unsplash.com/photo-1625910513413-5fc42fc454e0?w=400&fit=crop','Comfortable polo t-shirt with breathable fabric.',['Breathable','Collar Neck','Regular Fit']),
  gen('fm3','Skinny Fit Jeans','Levi\'s','fashion','men',1299,2499,4.6,520,'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&fit=crop','Classic skinny fit denim jeans.',['Stretchable','5 Pocket','Zip Fly']),
  gen('fm4','Casual Sneakers','Nike','fashion','men',1999,3999,4.7,890,'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&fit=crop','Lightweight sneakers for daily comfort.',['Cushioned Sole','Breathable Mesh','Lace-Up']),
  gen('fm5','Analog Watch','Fossil','fashion','men',4999,8999,4.8,124,'https://images.unsplash.com/photo-1524592094714-a579c20d9692?w=400&fit=crop','Premium chronograph watch with leather strap.',['Water Resistant','Sapphire Glass','Leather Strap'],true),
  gen('fm6','Leather Wallet','Tommy Hilfiger','fashion','men',899,1799,4.4,210,'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&fit=crop','Genuine leather bifold wallet.',['Genuine Leather','RFID Blocking','6 Card Slots']),
  gen('fm7','Aviator Sunglasses','Ray-Ban','fashion','men',1499,2999,4.6,340,'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&fit=crop','Classic aviator sunglasses with UV protection.',['UV400','Polarized','Metal Frame']),
  gen('fm8','Printed T-Shirt','H&M','fashion','men',499,899,4.2,180,'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&fit=crop','Trendy printed round neck t-shirt.',['100% Cotton','Round Neck','Regular Fit']),
  gen('fm9','Chino Trousers','Allen Solly','fashion','men',999,1999,4.3,150,'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&fit=crop','Comfortable chino trousers for formal and casual wear.',['Cotton Blend','Flat Front','Tapered Fit']),
  gen('fm10','Track Pants','Adidas','fashion','men',799,1499,4.5,290,'https://images.unsplash.com/photo-1515586838455-8f8f940d6853?w=400&fit=crop','Comfortable polyester track pants.',['Elasticated Waist','Side Pockets','Quick Dry']),
  gen('fm11','Formal Blazer','Raymond','fashion','men',3999,7999,4.4,95,'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&fit=crop','Premium formal blazer for special occasions.',['Poly-Viscose','Notch Lapel','Slim Fit']),
  gen('fm12','Leather Belt','Woodland','fashion','men',599,1199,4.3,175,'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&fit=crop','Genuine leather belt with metal buckle.',['Genuine Leather','Pin Buckle','Adjustable']),
  gen('fm13','Cotton Kurta','FabIndia','fashion','men',899,1599,4.2,165,'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&fit=crop','Handwoven cotton kurta for festive occasions.',['Handwoven','Cotton','Mandarin Collar']),
  gen('fm14','Running Shoes','Puma','fashion','men',1799,3499,4.6,420,'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&fit=crop','Lightweight running shoes with cushioned sole.',['Mesh Upper','EVA Sole','Lace-Up']),
  gen('fm15','Denim Jacket','Pepe Jeans','fashion','men',1499,2999,4.5,210,'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400&fit=crop','Classic denim jacket with button closure.',['100% Denim','Button Closure','2 Chest Pockets']),

  // ===== FASHION - WOMEN =====
  gen('fw1','Floral Maxi Dress','Zara','fashion','women',1299,2499,4.5,320,'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&fit=crop','Elegant floral maxi dress for special occasions.',['Flowy Fabric','Floral Print','Maxi Length'],true),
  gen('fw2','Silk Saree','Kanchipuram','fashion','women',1999,3999,4.8,180,'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&fit=crop','Traditional Kanchipuram silk saree.',['Pure Silk','Zari Border','6.5 Meters']),
  gen('fw3','Crop Top','Forever 21','fashion','women',399,799,4.2,250,'https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?w=400&fit=crop','Trendy crop top with ribbed texture.',['Ribbed','Sleeveless','Regular Fit']),
  gen('fw4','High Rise Jeans','Zara','fashion','women',1199,2299,4.4,380,'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&fit=crop','High rise skinny fit jeans.',['Stretchable','High Rise','Skinny Fit']),
  gen('fw5','Kurti Set','W','fashion','women',899,1699,4.3,290,'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&fit=crop','Printed kurti with palazzo set.',['Cotton','A-Line','3/4 Sleeves']),
  gen('fw6','Heeled Sandals','Aldo','fashion','women',1499,2999,4.5,150,'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&fit=crop','Elegant block heel sandals.',['Block Heel','Ankle Strap','Cushioned Sole']),
  gen('fw7','Crossbody Bag','Michael Kors','fashion','women',1999,3999,4.6,210,'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&fit=crop','Premium leather crossbody bag.',['Genuine Leather','Adjustable Strap','Zip Closure']),
  gen('fw8','Ethnic Dupatta','FabIndia','fashion','women',499,999,4.3,130,'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&fit=crop','Hand block printed cotton dupatta.',['Cotton','Block Print','2.5 Meters']),
  gen('fw9','Yoga Pants','Nike','fashion','women',999,1899,4.7,340,'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&fit=crop','High-waist yoga pants with 4-way stretch.',['4-Way Stretch','High Waist','Moisture Wicking']),
  gen('fw10','Silver Earrings','Tanishq','fashion','women',1299,2499,4.5,95,'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&fit=crop','Sterling silver jhumka earrings.',['925 Silver','Oxidized','Traditional']),
  gen('fw11','Pleated Skirt','H&M','fashion','women',799,1499,4.2,200,'https://images.unsplash.com/photo-1583496661160-fb5886a0aeae?w=400&fit=crop','Flowy pleated midi skirt.',['Polyester','Elastic Waist','Midi Length']),
  gen('fw12','Leather Jacket','Mango','fashion','women',2499,4999,4.6,120,'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&fit=crop','Faux leather biker jacket.',['Faux Leather','Zip Closure','Lined Interior']),
  gen('fw13','Cotton Palazzo','Global Desi','fashion','women',599,1199,4.3,175,'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&fit=crop','Wide leg cotton palazzo pants.',['Pure Cotton','Wide Leg','Elastic Waist']),
  gen('fw14','Statement Necklace','Accessorize','fashion','women',799,1599,4.4,88,'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&fit=crop','Bold statement necklace with crystals.',['Crystal Stones','Gold Plated','Lobster Clasp']),
  gen('fw15','Wraparound Dress','Marks & Spencer','fashion','women',1499,2999,4.5,165,'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&fit=crop','Elegant wraparound midi dress.',['Crepe Fabric','Tie Waist','V-Neck']),

  // ===== FASHION - KIDS =====
  gen('fk1','Boys Graphic Tee','H&M','fashion','kids',299,599,4.3,180,'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&fit=crop','Fun graphic printed t-shirt for boys.',['100% Cotton','Round Neck','Machine Wash']),
  gen('fk2','Girls Frock','Max','fashion','kids',499,999,4.4,210,'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=400&fit=crop','Pretty floral frock for girls.',['Cotton','Floral Print','Sleeveless']),
  gen('fk3','Kids Sneakers','Skechers','fashion','kids',999,1999,4.5,340,'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&fit=crop','Colorful lightweight sneakers.',['Velcro Closure','Cushioned','Lightweight']),
  gen('fk4','Denim Shorts','GAP','fashion','kids',399,799,4.2,150,'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&fit=crop','Classic denim shorts.',['Denim','Elastic Waist','Pockets']),
  gen('fk5','School Backpack','Wildcraft','fashion','kids',699,1399,4.6,290,'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&fit=crop','Durable school backpack with fun prints.',['Padded Straps','Water Resistant','Multiple Pockets']),
  gen('fk6','Winter Jacket','United Colors of Benetton','fashion','kids',999,1999,4.4,120,'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&fit=crop','Warm puffer jacket for kids.',['Polyester Fill','Zip Closure','Hooded']),
  gen('fk7','Printed Pyjama Set','Carter\'s','fashion','kids',499,899,4.5,220,'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&fit=crop','Comfortable printed pyjama set.',['Cotton','Elastic Waist','Set of 2']),
  gen('fk8','Boys Kurta Set','Fabindia','fashion','kids',699,1299,4.3,95,'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&fit=crop','Festive kurta pyjama set.',['Cotton','Mandarin Collar','Set of 2']),

  // ===== ELECTRONICS - LAPTOPS =====
  gen('el1','Pavilion 15 Laptop','HP','electronics','laptops',45999,59999,4.5,430,'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&fit=crop','HP Pavilion 15 with Intel i5, 8GB RAM, 512GB SSD.',['Intel i5 12th Gen','8GB RAM','512GB SSD','15.6" FHD'],true),
  gen('el2','Inspiron 14','Dell','electronics','laptops',52999,69999,4.6,380,'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&fit=crop','Dell Inspiron 14 with AMD Ryzen 5.',['AMD Ryzen 5','16GB RAM','512GB SSD','14" FHD']),
  gen('el3','Vivobook 15','ASUS','electronics','laptops',39999,54999,4.4,290,'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400&fit=crop','ASUS Vivobook 15 lightweight laptop.',['Intel i3 12th Gen','8GB RAM','256GB SSD','15.6" FHD']),
  gen('el4','Aspire 5','Acer','electronics','laptops',42999,56999,4.3,250,'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&fit=crop','Acer Aspire 5 for work and play.',['AMD Ryzen 5','8GB RAM','512GB SSD','15.6" FHD']),
  gen('el5','IdeaPad Slim 3','Lenovo','electronics','laptops',35999,49999,4.5,520,'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=400&fit=crop','Lenovo IdeaPad Slim 3 ultrabook.',['Intel i5 11th Gen','8GB RAM','256GB SSD','14" FHD']),
  gen('el6','MacBook Air M2','Apple','electronics','laptops',79999,99999,4.9,820,'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&fit=crop','Apple MacBook Air with M2 chip.',['M2 Chip','8GB RAM','256GB SSD','13.6" Retina'],true),
  gen('el7','ROG Strix G15','ASUS','electronics','laptops',74999,94999,4.7,310,'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&fit=crop','Gaming laptop with RTX 3050.',['AMD Ryzen 7','16GB RAM','512GB SSD','RTX 3050']),
  gen('el8','ThinkPad E14','Lenovo','electronics','laptops',55999,74999,4.6,195,'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&fit=crop','Business laptop with premium build.',['Intel i5 13th Gen','16GB RAM','512GB SSD','14" FHD IPS']),

  // ===== ELECTRONICS - MOBILES =====
  gen('em1','Galaxy S23 FE','Samsung','electronics','mobiles',29999,44999,4.6,680,'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&fit=crop','Samsung Galaxy S23 FE with Exynos.',['Exynos 2200','8GB RAM','128GB','6.4" AMOLED'],true),
  gen('em2','iPhone 15','Apple','electronics','mobiles',69999,79999,4.8,1200,'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&fit=crop','Apple iPhone 15 with Dynamic Island.',['A16 Bionic','6GB RAM','128GB','6.1" OLED']),
  gen('em3','Pixel 8','Google','electronics','mobiles',49999,59999,4.7,450,'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&fit=crop','Google Pixel 8 with AI photography.',['Tensor G3','8GB RAM','128GB','6.2" OLED']),
  gen('em4','OnePlus 12R','OnePlus','electronics','mobiles',35999,42999,4.5,590,'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&fit=crop','OnePlus 12R flagship killer.',['Snapdragon 8 Gen 2','8GB RAM','128GB','6.78" AMOLED']),
  gen('em5','Redmi Note 13 Pro','Xiaomi','electronics','mobiles',19999,24999,4.4,890,'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&fit=crop','Redmi Note 13 Pro with 200MP camera.',['Snapdragon 7s Gen 2','8GB RAM','128GB','6.67" AMOLED']),
  gen('em6','Nothing Phone 2','Nothing','electronics','mobiles',32999,44999,4.3,320,'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&fit=crop','Nothing Phone 2 with unique Glyph.',['Snapdragon 8+ Gen 1','12GB RAM','256GB','6.7" OLED']),

  // ===== ELECTRONICS - TABLETS =====
  gen('et1','iPad 10th Gen','Apple','electronics','tablets',32999,44999,4.7,340,'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&fit=crop','Apple iPad 10th Gen for everyday productivity.',['A14 Bionic','64GB','10.9" LCD','USB-C']),
  gen('et2','Galaxy Tab S9 FE','Samsung','electronics','tablets',26999,36999,4.5,210,'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&fit=crop','Samsung Galaxy Tab S9 FE with S Pen.',['Exynos 1380','6GB RAM','128GB','10.9" TFT']),
  gen('et3','Tab M10 Plus','Lenovo','electronics','tablets',16999,22999,4.3,180,'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&fit=crop','Lenovo Tab M10 Plus for media consumption.',['Helio G80','4GB RAM','128GB','10.6" 2K IPS']),

  // ===== ELECTRONICS - ACCESSORIES =====
  gen('ea1','Wireless Earbuds','Sony','electronics','accessories',4999,8999,4.7,640,'https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=400&fit=crop','Sony wireless earbuds with ANC.',['ANC','24H Battery','IPX4','LDAC'],true),
  gen('ea2','Power Bank 20000mAh','Anker','electronics','accessories',1499,2499,4.6,520,'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&fit=crop','Anker 20000mAh power bank with fast charge.',['20000mAh','22.5W Fast Charge','USB-C','Dual Port']),
  gen('ea3','Bluetooth Speaker','JBL','electronics','accessories',2999,4999,4.5,380,'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&fit=crop','JBL Flip 6 portable Bluetooth speaker.',['IP67','12H Battery','PartyBoost','USB-C']),
  gen('ea4','Over-Ear Headphones','Sony','electronics','accessories',12499,19999,4.9,840,'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&fit=crop','Sony WH-1000XM5 noise cancelling headphones.',['ANC','30H Battery','LDAC','Multipoint'],true),
  gen('ea5','Smartwatch','Apple','electronics','accessories',29999,44999,4.6,490,'https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=400&fit=crop','Apple Watch SE with health tracking.',['GPS','Heart Rate','Water Resistant','watchOS']),

  // ===== ELECTRONICS - CAMERAS =====
  gen('ec1','Mirrorless Camera','Sony','electronics','cameras',74999,89999,4.8,120,'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&fit=crop','Sony Alpha a6400 mirrorless camera.',['24.2MP','4K Video','Real-time Eye AF','E-mount']),
  gen('ec2','DSLR Camera','Canon','electronics','cameras',44999,59999,4.6,180,'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&fit=crop','Canon EOS 200D II entry-level DSLR.',['24.1MP','4K Video','Dual Pixel AF','EF-S Mount']),
  gen('ec3','Action Camera','GoPro','electronics','cameras',29999,39999,4.7,340,'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&fit=crop','GoPro HERO12 action camera.',['5.3K Video','HyperSmooth','Waterproof 10m','Cloud Connected']),

  // ===== ELECTRONICS - GAMING =====
  gen('eg1','Gaming Controller','Xbox','electronics','gaming',4999,5999,4.5,290,'https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=400&fit=crop','Xbox Wireless Controller.',['Wireless','USB-C','Textured Grip','3.5mm Jack']),
  gen('eg2','Mechanical Keyboard','Razer','electronics','gaming',7999,11999,4.6,210,'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&fit=crop','Razer BlackWidow V3 mechanical keyboard.',['Green Switches','RGB','Wrist Rest','Macro Keys']),
  gen('eg3','Gaming Mouse','Logitech','electronics','gaming',3499,4999,4.7,450,'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&fit=crop','Logitech G502 HERO gaming mouse.',['25K DPI','11 Buttons','RGB','Adjustable Weights']),

  // ===== BEAUTY - SKINCARE =====
  gen('bs1','Vitamin C Serum','Minimalist','beauty','skincare',499,699,4.5,680,'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&fit=crop','10% Vitamin C face serum for glowing skin.',['Paraben Free','Vegan','30ml'],true),
  gen('bs2','Sunscreen SPF 50','La Shield','beauty','skincare',399,599,4.4,520,'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&fit=crop','SPF 50+ sunscreen with PA+++ protection.',['SPF 50+','PA+++','Non-Greasy','50g']),
  gen('bs3','Face Wash','Cetaphil','beauty','skincare',349,499,4.6,420,'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&fit=crop','Gentle skin cleanser for sensitive skin.',['Gentle','Non-Foaming','pH Balanced','250ml']),
  gen('bs4','Moisturizing Cream','Neutrogena','beauty','skincare',449,699,4.5,310,'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&fit=crop','Hydro Boost water gel moisturizer.',['Hyaluronic Acid','Oil-Free','Non-Comedogenic','50g']),
  gen('bs5','Night Cream','Olay','beauty','skincare',599,999,4.4,250,'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&fit=crop','Regenerist night recovery cream.',['Niacinamide','Anti-Aging','50g']),

  // ===== BEAUTY - HAIRCARE =====
  gen('bh1','Anti-Hair Fall Shampoo','Dove','beauty','haircare',299,449,4.3,380,'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=400&fit=crop','Nourishing shampoo to reduce hair fall.',['Keratin','SLS Free','340ml']),
  gen('bh2','Hair Oil','Indulekha','beauty','haircare',399,599,4.5,290,'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=400&fit=crop','Bringha ayurvedic hair oil.',['Ayurvedic','100ml','Selfie Bottle']),
  gen('bh3','Hair Serum','L\'Oreal','beauty','haircare',499,799,4.4,210,'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=400&fit=crop','Extraordinary oil hair serum for frizz control.',['Argan Oil','Smoothing','100ml']),
  gen('bh4','Conditioner','Pantene','beauty','haircare',249,399,4.3,185,'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=400&fit=crop','Silky smooth care conditioner.',['Pro-V','Silicone Free','180ml']),

  // ===== BEAUTY - PERFUMES =====
  gen('bp1','Eau de Parfum','Park Avenue','beauty','perfumes',599,999,4.3,210,'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&fit=crop','Premium long-lasting fragrance for men.',['EDP','Long Lasting','100ml']),
  gen('bp2','Floral Perfume','Skinn by Titan','beauty','perfumes',999,1799,4.5,150,'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=400&fit=crop','Celeste floral fragrance for women.',['EDP','Floral Notes','50ml']),
  gen('bp3','Deodorant Set','Fogg','beauty','perfumes',399,599,4.2,320,'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&fit=crop','Body spray combo pack of 3.',['No Gas','150ml x 3','Long Lasting']),

  // ===== BEAUTY - BODYCARE =====
  gen('bb1','Body Lotion','Vaseline','beauty','bodycare',299,449,4.4,280,'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&fit=crop','Intensive care cocoa radiant body lotion.',['Cocoa Butter','Non-Greasy','400ml']),
  gen('bb2','Body Wash','Dove','beauty','bodycare',249,399,4.5,310,'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&fit=crop','Deeply nourishing body wash.',['Moisturizing','Sulfate Free','250ml']),
  gen('bb3','Lip Balm','Nivea','beauty','bodycare',149,249,4.3,190,'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&fit=crop','Essential lip care balm.',['SPF 15','Cherry','4.8g']),

  // ===== HOME - FURNITURE =====
  gen('hf1','Wooden Bookshelf','Urban Ladder','home','furniture',3499,5999,4.4,120,'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=400&fit=crop','5-shelf wooden bookshelf in walnut finish.',['Solid Wood','5 Shelves','Walnut Finish']),
  gen('hf2','Ergonomic Office Chair','Green Soul','home','furniture',5999,9999,4.6,210,'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400&fit=crop','Adjustable ergonomic office chair.',['Lumbar Support','Adjustable Arms','Mesh Back']),
  gen('hf3','Coffee Table','IKEA','home','furniture',2499,4499,4.3,95,'https://images.unsplash.com/photo-1532372320572-cda25653a694?w=400&fit=crop','Minimalist round coffee table.',['MDF','Round','Oak Finish']),

  // ===== HOME - DECOR =====
  gen('hd1','Ceramic Vase','Home Centre','home','decor',1499,2499,4.7,86,'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=400&fit=crop','Handcrafted ceramic vase in matte finish.',['Hand Made','Matte','Premium Ceramic']),
  gen('hd2','Wall Art Canvas','Art Street','home','decor',899,1699,4.4,130,'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=400&fit=crop','Abstract wall art canvas set of 3.',['Canvas','Set of 3','Framed']),
  gen('hd3','LED Fairy Lights','Quace','home','decor',299,599,4.5,290,'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=400&fit=crop','Warm white LED fairy lights.',['10m','USB Powered','Warm White']),

  // ===== HOME - KITCHEN =====
  gen('hk1','Non-Stick Pan Set','Prestige','home','kitchen',1499,2499,4.5,340,'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&fit=crop','3-piece non-stick cookware set.',['PFOA Free','Induction Base','Set of 3']),
  gen('hk2','Mixer Grinder','Preethi','home','kitchen',2499,3999,4.4,250,'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&fit=crop','750W mixer grinder with 3 jars.',['750W','3 Jars','Overload Protection']),

  // ===== SPORTS =====
  gen('sf1','Yoga Mat','Boldfit','sports','fitness',599,1199,4.5,420,'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&fit=crop','6mm thick anti-slip yoga mat.',['6mm Thick','Anti-Slip','Carry Strap']),
  gen('sf2','Dumbbells Set','Protoner','sports','fitness',1299,2299,4.4,180,'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&fit=crop','PVC coated dumbbell set 10kg.',['PVC Coated','10kg Set','Anti-Roll']),
  gen('sf3','Resistance Bands','Fitlastics','sports','fitness',499,899,4.3,290,'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=400&fit=crop','Set of 5 resistance bands.',['Set of 5','Latex','Carry Bag']),
  gen('ss1','Running Shoes','Asics','sports','shoes',2999,4999,4.7,380,'https://images.unsplash.com/photo-1539185441755-769473a23570?w=400&fit=crop','Gel cushioning running shoes.',['GEL Cushioning','Breathable Mesh','AHAR Outsole']),
  gen('ss2','Football Boots','Nivia','sports','shoes',1299,2499,4.3,150,'https://images.unsplash.com/photo-1511886929837-354d827aae26?w=400&fit=crop','Pro encounter football boots.',['Studs','PU Upper','Lace-Up']),
  gen('sa1','Dry Fit T-Shirt','Decathlon','sports','apparel',499,899,4.5,260,'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&fit=crop','Quick dry sports t-shirt.',['Dry Fit','UV Protection','Lightweight']),

  // ===== TOYS =====
  gen('ta1','LEGO City Set','LEGO','toys','action',1999,2999,4.8,290,'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=400&fit=crop','LEGO City Police Station building set.',['246 Pieces','Ages 6+','3 Minifigures']),
  gen('ta2','Remote Control Car','Hot Wheels','toys','action',999,1799,4.4,180,'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=400&fit=crop','RC stunt car with 360 rotation.',['Remote Control','USB Charging','360° Rotation']),
  gen('te1','Science Kit','Einstein Box','toys','educational',799,1299,4.6,150,'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=400&fit=crop','8 experiments science kit for kids.',['8 Experiments','Ages 6-12','Lab Manual']),
  gen('te2','Globe World Map','Globus','toys','educational',1499,2499,4.5,90,'https://images.unsplash.com/photo-1589262804704-c5aa9e6def89?w=400&fit=crop','Illuminated world globe with stand.',['Illuminated','30cm','Metal Stand']),
  gen('tb1','Chess Set','Staunton','toys','board-games',599,999,4.4,130,'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=400&fit=crop','Tournament standard chess set.',['Wooden','Tournament Size','Velvet Base']),

  // ===== BABY PRODUCTS =====
  gen('bc1','Cotton Romper Set','Carter\'s','baby','clothing',699,1099,4.5,210,'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=400&fit=crop','Pack of 3 cotton rompers.',['100% Cotton','Set of 3','Snap Buttons']),
  gen('bc2','Baby Booties','Mothercare','baby','clothing',299,499,4.4,150,'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=400&fit=crop','Soft knitted baby booties.',['Knitted','Anti-Slip Sole','0-12 Months']),
  gen('bf1','Feeding Bottle','Philips Avent','baby','feeding',499,799,4.7,380,'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&fit=crop','Anti-colic feeding bottle 260ml.',['Anti-Colic','BPA Free','260ml']),
  gen('bd1','Baby Diapers Pack','Pampers','baby','diapers',799,999,4.6,540,'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&fit=crop','Premium care pants diapers pack of 56.',['Size M','Pack of 56','12H Protection']),
  gen('bd2','Baby Wipes','MamyPoko','baby','diapers',199,299,4.3,280,'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&fit=crop','Gentle cleansing baby wipes pack of 80.',['Alcohol Free','Pack of 80','Aloe Vera']),

  // ===== BOOKS =====
  gen('bkf1','Atomic Habits','James Clear','books','fiction',299,599,4.8,1200,'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&fit=crop','Tiny changes, remarkable results.',['Paperback','320 Pages','Bestseller'],true),
  gen('bkf2','The Alchemist','Paulo Coelho','books','fiction',199,399,4.7,890,'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&fit=crop','A fable about following your dream.',['Paperback','197 Pages','Translated']),
  gen('bkf3','Ikigai','Hector Garcia','books','fiction',249,499,4.6,680,'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&fit=crop','The Japanese secret to a long life.',['Paperback','194 Pages','Bestseller']),
  gen('bkn1','Sapiens','Yuval Noah Harari','books','non-fiction',399,699,4.7,540,'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&fit=crop','A brief history of humankind.',['Paperback','498 Pages','Illustrated']),
  gen('bkn2','Rich Dad Poor Dad','Robert Kiyosaki','books','non-fiction',249,499,4.5,720,'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&fit=crop','What the rich teach their kids about money.',['Paperback','336 Pages','Finance']),
  gen('bka1','NCERT Mathematics','NCERT','books','academic',199,299,4.3,420,'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&fit=crop','Class 12 Mathematics textbook.',['Paperback','Official','Class 12']),
];

// Helper to get products by category and subcategory
export function getProductsByCategory(categoryId: string): Product[] {
  return ALL_PRODUCTS.filter(p => p.category === categoryId);
}

export function getProductsBySubcategory(categoryId: string, subcategoryId: string): Product[] {
  return ALL_PRODUCTS.filter(p => p.category === categoryId && p.subcategory === subcategoryId);
}

export function getProductById(id: string): Product | undefined {
  return ALL_PRODUCTS.find(p => p.id === id);
}

export function getCategoryById(id: string): Category | undefined {
  return CATEGORIES.find(c => c.id === id);
}

export function getTrendingProducts(): Product[] {
  return ALL_PRODUCTS.filter(p => p.trending);
}

// Keep backward compat
export const MOCK_PRODUCTS = ALL_PRODUCTS.slice(0, 4);
