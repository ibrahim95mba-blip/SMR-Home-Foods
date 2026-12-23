import type { ComponentType } from 'react';
import { UtensilsCrossed,Utensils, Coffee, Drumstick } from 'lucide-react';

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  qty: string;
  image: string;
};

export type Category = {
  id: string;
  label: string;
  items: MenuItem[];
};
export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snacks' ;
export type ShopCategoryType = 'homefoods' | 'restaurant' | 'coffee' | 'meat';

export type Shop = {
  id: string;
  categoryType: ShopCategoryType;
  name: string;
  tagline: string;
  address: string;
  rating: number;
  coverImage: string;
  deliveryNote: string;
  categories: Category[];
};

export type ShopCategory = {
  type: ShopCategoryType;
  label: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  iconBg: string;
  iconColor: string;
  gradient: string;
  description: string;
};

export const SHOP_CATEGORIES: ShopCategory[] = [
  {
    type: 'homefoods',
    label: 'Home Foods',
    icon: UtensilsCrossed as any,
    iconBg: 'bg-yellow-400',
    iconColor: 'text-black',
    gradient: 'from-yellow-400 to-amber-500',
    description: 'Homestyle South Indian meals',
  },
  {
    type: 'restaurant',
    label: 'restaurent',
    icon: Utensils as any,
    iconBg: 'bg-orange-500',
    iconColor: 'text-white',
    gradient: 'from-orange-500 to-red-500',
    description: 'Restaurant-style dining',
  },
  {
    type: 'coffee',
    label: 'Coffee Shops',
    icon: Coffee as any,
    iconBg: 'bg-amber-700',
    iconColor: 'text-white',
    gradient: 'from-amber-700 to-amber-900',
    description: 'Freshly brewed beverages',
  },
  {
    type: 'meat',
    label: 'Meat Shops',
    icon: Drumstick as any,
    iconBg: 'bg-red-600',
    iconColor: 'text-white',
    gradient: 'from-red-600 to-rose-700',
    description: 'Fresh raw meat & seafood',
  },
];

const px = (id: string) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&h=400&w=400`;
const pxL = (id: string) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&h=300&w=800`;

export const SHOPS: Shop[] = [
  // ============ HOME FOODS ============
  {
    id: 'smr-home-foods',
    categoryType: 'homefoods',
    name: 'SMR Home Foods',
    tagline: 'South Indian Kitchen',
    address: 'Main Road, Tamil Nadu',
    rating: 4.8,
    coverImage: '/smrhomefoods-logo.png',
    deliveryNote: 'Order 3 hours before delivery time',
    categories: [
      {
        id: 'breakfast',
        label: 'Breakfast',
        items: [
          { id: 'hf-b1', name: 'Idli', description: '3 Nos (Chutney + Sambar)', price: 40, qty: '3 Nos', image: px('31199041') },
          { id: 'hf-b2', name: 'Dosa', description: '2 Nos Medium Size (Chutney + Sambar)', price: 50, qty: '2 Nos', image: px('20422123') },
          { id: 'hf-b3', name: 'Onion Dosa', description: '2 Nos (Chutney + Sambar)', price: 60, qty: '2 Nos', image: px('20422133') },
          { id: 'hf-b4', name: 'Poori', description: '2 Nos (Poori Masal)', price: 50, qty: '2 Nos', image: '/poori.png' },
          { id: 'hf-b5', name: 'Pongal', description: '1 Pcs (Chutney + Sambar)', price: 50, qty: '1 Pcs', image: '/pongal.png' },
          { id: 'hf-b6', name: 'Upma', description: '1 Pcs (Chutney + Sambar)', price: 50, qty: '1 Pcs', image: '/upma.png' },
        ],
      },
      {
        id: 'lunch',
        label: 'Lunch',
        items: [
          { id: 'hf-l1', name: 'Chicken Biryani', description: '1 Pcs (Raita + Dalcha)', price: 120, qty: '1 Pcs', image: '/chickenbriyani.png' },
          { id: 'hf-l2', name: 'Mutton Biryani', description: '1 Pcs (Raita + Dalcha)', price: 160, qty: '1 Pcs', image: '/muttonbriyani.png' },
          { id: 'hf-l3', name: 'Chilli Chicken', description: '100 Gram', price: 90, qty: '100 Gram', image: '/chickenchilli.png' },
          { id: 'hf-l4', name: 'Chicken Gravy', description: '1 Pcs', price: 80, qty: '1 Pcs', image: 'chickengravy.png' },
          { id: 'hf-l5', name: 'Egg Gravy', description: '2 Pcs', price: 50, qty: '2 Pcs', image: '/egggravy.png' },
          { id: 'hf-l6', name: 'Meals', description: 'Full South Indian Meals', price: 100, qty: '1 Plate', image: '/meals.png' },
        ],
      },
      {
        id: 'dinner',
        label: 'Dinner',
        items: [
          { id: 'hf-d1', name: 'Idli', description: '3 Nos (Chutney + Sambar)', price: 40, qty: '3 Nos', image: px('37867687') },
          { id: 'hf-d2', name: 'Dosa', description: '2 Nos Medium Size (Chutney + Sambar)', price: 50, qty: '2 Nos', image: px('20422121') },
          { id: 'hf-d3', name: 'Onion Dosa', description: '2 Nos (Chutney + Sambar)', price: 60, qty: '2 Nos', image: px('20422133') },
          { id: 'hf-d4', name: 'Chapathi', description: '2 Nos (Veg Kuruma)', price: 50, qty: '2 Nos', image: '/sappathi.png' },
          { id: 'hf-d5', name: 'Parotta', description: '2 Nos (Veg Kuruma)', price: 50, qty: '2 Nos', image: '/parotta.png' },
        ],
      },
    ],
  },


  // ============ HOTELS ============
  {
    id: 'LALA-BRIYANI-HOTEL-ANAIMALAI',
    categoryType: 'restaurant',
    name: 'Lala Briyani Hotel',
    tagline:'Advertisement Menu · it will come 15% extra  charge ',
    address: 'State Bank Opposite , Anaimalai',
    rating: 4.7,
    coverImage: '/lalabriyani-Logo.jpg',
    deliveryNote: 'open time 12:30pm to 10:00pm - Hot & fresh food delivered within 30 min',
    categories: [
      {
        id: 'briyani',
        label: 'Briyani & Rice Specials',
        items: [
          { id: 'lb-b1', name: 'Chicken Briyani', description: 'Chicken Curry,Righta,Boild Egg', price: 175, qty: '1 Plate', image: '/chickenbriyani.png' },
          { id: 'lb-b2', name: 'Egg Briyani', description: 'Briyani served with boiled egg', price: 140, qty: '1 Plate', image: px('35071825') },
          { id: 'lb-b3', name: 'Empty Briyani', description: 'Plain aromatic briyani rice', price: 115, qty: '1 Plate', image: px('3926133') },
          { id: 'lb-b4', name: 'Chilli Briyani', description: 'Spicy chicken chilli mixed briyani', price: 185, qty: '1 Plate', image: px('32825916') },
          { id: 'lb-b5', name: 'Chicken Chilli Briyani', description: 'Special style chicken china briyani', price: 185, qty: '1 Plate', image: px('32825916') },
          { id: 'lb-b6', name: 'Egg Chilli Briyani', description: 'Special egg china briyani', price: 140, qty: '1 Plate', image: px('31150262') },
          { id: 'lb-b7', name: 'Mutton Briyani (Only Sunday)', description: 'Special tender mutton briyani', price: 290, qty: '1 Plate', image:  px('17650172') }
        ]
      },
      {
        id: 'side-dish',
        label: 'Side Dish & Starters',
        items: [
          { id: 'lb-sd1', name: 'Chilly Chicken (Bone)', description: 'Crispy bone chicken chilli', price: 115, qty: '1 Plate', image:  px('7353388') },
          { id: 'lb-sd2', name: 'Chilly Chicken (Boneless)', description: 'Spicy boneless chicken chilli', price: 150, qty: '1 Plate', image: px('35071824') },
          { id: 'lb-sd3', name: 'Chicken Manchurian', description: 'Tossed in Manchurian sauce', price: 195, qty: '1 Plate', image: px('35071815')  },
          { id: 'lb-sd4', name: 'Pepper Chicken (Gravy)', description: 'Spicy pepper chicken gravy', price: 175, qty: '1 Plate', image: px('35532826')  },
          { id: 'lb-sd5', name: 'Pepper Chicken (Dry)', description: 'Dry pepper roasted chicken', price: 175, qty: '1 Plate', image: px('8408994') },
          { id: 'lb-sd6', name: 'Hot Pepper Chicken (Boneless)', description: 'Extremely hot pepper boneless chicken', price: 196, qty: '1 Plate', image: px('8174278') },
          { id: 'lb-sd7', name: 'Alpaham Chicken (Half)', description: 'Juicy roasted alpham chicken half', price: 290, qty: '1 Pcs', image: px('30271609') },
          { id: 'lb-sd8', name: 'Alpaham Chicken (Full)', description: 'Juicy roasted alpham chicken full', price: 575, qty: '1 Full', image: px('30271609') },
          { id: 'lb-sd9', name: 'Grill Chicken (Half)', description: 'Tender grilled chicken half', price: 300, qty: '1 Pcs', image: px('25391590') },
          { id: 'lb-sd10', name: 'Grill Chicken (Full)', description: 'Tender grilled chicken full', price: 575, qty: '1 Full', image: px('25391590') },
          { id: 'lb-sd11', name: 'Egg Gravy', description: 'Flavorful egg gravy curry', price: 115, qty: '1 Bowl', image: '/egggravy.png' },
          { id: 'lb-sd12', name: 'Shawarma (Evening)', description: 'Special evening chicken shawarma', price: 90, qty: '1 Plate', image: px('37322775') },
          { id: 'lb-sd13', name: 'Gobi 65', description: 'Crispy fried cauliflower', price: 80, qty: '1 Plate', image: px('28674543') },
          { id: 'lb-sd14', name: 'Mushroom 65', description: 'Crispy fried mushroom', price: 105, qty: '1 Plate', image: px('18698224') },
          { id: 'lb-sd15', name: 'Paneer 65', description: 'Crispy spiced paneer fry', price: 105, qty: '1 Plate', image: px('29631468') },
          { id: 'lb-sd16', name: 'Gobi Manchurian', description: 'Gobi tossed in Manchurian sauce', price: 160, qty: '1 Plate', image: px('35071828') },
          { id: 'lb-sd17', name: 'Mushroom Manchurian', description: 'Mushroom tossed in Manchurian sauce', price: 115, qty: '1 Plate', image: px('35066808') },
          { id: 'lb-sd18', name: 'Paneer Manchurian', description: 'Paneer tossed in Manchurian sauce', price: 140, qty: '1 Plate', image: px('31783383') },
          { id: 'lb-sd19', name: 'Mushroom 65 / Masala', description: 'Special mushroom starter', price: 175, qty: '1 Plate', image: px('38807025') }
        ]
      },
      {
        id: 'parotta-breads',
        label: 'Parotta & Breads',
        items: [
          { id: 'lb-pb1', name: 'Parotta (2 Pcs)', description: 'Soft layered Kerala parotta', price: 60, qty: '2 Pcs', image: '/parotta.png' },
          { id: 'lb-pb2', name: 'Ellai Parotta', description: 'Banana leaf wrapped special parotta', price: 150, qty: '1 Pc', image: px('8859972') },
          { id: 'lb-pb3', name: 'Kothu Parotta', description: 'Shredded parotta tossed with spices', price: 115, qty: '1 Plate', image: px('35071814') },
          { id: 'lb-pb4', name: 'Chicken Kothu Parotta', description: 'Kothu parotta loaded with chicken chunks', price: 150, qty: '1 Plate', image: '/chickenkothuparotta.jpg' },
          { id: 'lb-pb5', name: 'Chapati (2 Pcs)', description: 'Soft wheat chapathi', price: 60, qty: '2 Pcs', image: px('40262787') },
          { id: 'lb-pb6', name: 'Egg Chapati (2 Pcs)', description: 'Chapathi cooked with egg layer', price: 80, qty: '2 Pcs', image: px('31150262') },
          { id: 'lb-pb7', name: 'Chicken Salna / Gravy', description: 'Extra chicken gravy', price: 150, qty: '1 Bowl', image: px('38400477') },
          { id: 'lb-pb8', name: 'Egg Salna', description: 'Extra egg gravy', price: 115, qty: '1 Bowl', image: px('35066815') },
        ]
      },
      {
        id: 'dosa-tiffin',
        label: 'Dosa Varieties',
        items: [
          { id: 'lb-ds1', name: 'Plain Dosa', description: 'Crispy classic dosa', price: 60, qty: '1 Pc', image: px('20422121') },
          { id: 'lb-ds2', name: 'Roast', description: 'Crispy butter roast dosa', price: 70, qty: '1 Pc', image: px('20422133') },
          { id: 'lb-ds3', name: 'Egg Roast', description: 'Dosa layered with egg', price: 90, qty: '1 Pc', image: px('31150262') },
          { id: 'lb-ds4', name: 'Onion Roast', description: 'Crispy dosa with onion topping', price: 90, qty: '1 Pc', image: px('20422123') },
          { id: 'lb-ds5', name: 'Podi Roast', description: 'Dosa sprinkled with spicy gun podi', price: 90, qty: '1 Pc', image: px('20422129') },
          { id: 'lb-ds6', name: 'Onion Ghee Podi Roast', description: 'Rich ghee podi onion roast', price: 115, qty: '1 Pc', image: px('28107046') },
          { id: 'lb-ds7', name: 'Chicken Roast', description: 'Dosa stuffed with spicy chicken masala', price: 150, qty: '1 Pc', image: px('5560763') }
        ]
      },
      {
        id: 'rice-noodles',
        label: 'Rice & Noodles',
        items: [
          { id: 'lb-rn1', name: 'Chicken Rice', description: 'Flavorful chicken fried rice', price: 140, qty: '1 Plate', image: px('7758253') },
          { id: 'lb-rn2', name: 'Chicken Noodles', description: 'Stir-fried chicken noodles', price: 140, qty: '1 Plate', image: px('8983416') },
          { id: 'lb-rn3', name: 'Veg Rice', description: 'Classic vegetable fried rice', price: 105, qty: '1 Plate', image: px('3926124') },
          { id: 'lb-rn4', name: 'Mushroom Rice', description: 'Fried rice with fresh mushrooms', price: 115, qty: '1 Plate', image: px('34341985') },
          { id: 'lb-rn5', name: 'Cauliflower Rice', description: 'Fried rice with spiced cauliflower', price: 115, qty: '1 Plate', image: px('10695968') },
          { id: 'lb-rn6', name: 'Veg Noodles', description: 'Classic stir-fried veg noodles', price: 105, qty: '1 Plate', image: px('37165674') },
          { id: 'lb-rn7', name: 'Mushroom Noodles', description: 'Noodles tossed with mushrooms', price: 115, qty: '1 Plate', image: px('40262812') },
          { id: 'lb-rn8', name: 'Gobi Noodles', description: 'Noodles tossed with gobi pieces', price: 115, qty: '1 Plate', image: px('17848654') }
        ]
      },
      {
        id: 'tandoori-gravies',
        label: 'Tandoori Breads & Gravies',
        items: [
          { id: 'lb-tg1', name: 'Naan', description: 'Tandoor baked plain naan', price: 70, qty: '1 Pc', image: px('16851842') },
          { id: 'lb-tg2', name: 'Roti', description: 'Traditional tandoori wheat roti', price: 70, qty: '1 Pc', image: px('12427834') },
          { id: 'lb-tg3', name: 'Butter Naan', description: 'Soft naan brushed with butter', price: 80, qty: '1 Pc', image: px('15119269') },
          { id: 'lb-tg4', name: 'Butter Chicken Gravy', description: 'Rich and creamy butter chicken', price: 195, qty: '1 Plate', image: px('7625056') },
          { id: 'lb-tg5', name: 'Kadai Chicken Gravy', description: 'Spiced kadai chicken masala', price: 195, qty: '1 Plate', image: px('25884470') },
          { id: 'lb-tg6', name: 'Paneer Butter Masala Gravy', description: 'Creamy paneer butter masala', price: 195, qty: '1 Plate', image: px('9609838') },
          { id: 'lb-tg7', name: 'Mushroom Masala Gravy', description: 'Spiced mushroom gravy', price: 195, qty: '1 Plate', image: px('35267278') }
        ]
      }
    ]
  },
  {
    id: 'MIST-TEA',
    categoryType: 'restaurant',
    name: 'Mist Tea',
    tagline: 'Advertisement Menu · it will come 15% extra charge ',
    address: 'Anaimalai',
    rating: 4.8,
    coverImage: '/misttea.jpg',
    deliveryNote: 'open time 10:30am to 10:00pm - Fresh items delivered within 30 min',
    categories: [
       
      {
        id: 'fries',
        label: 'Fries',
        items: [
          { id: 'mt-fr1', name: 'French Fries', description: 'Crispy salted potato fries', price: 115, qty: '1 Plate', image: '/ff.jpg' },
          { id: 'mt-fr2', name: 'Peri Peri Fries', description: 'Spicy peri peri seasoned fries', price: 140, qty: '1 Plate', image: '/ppf.jpg' },
          { id: 'mt-fr3', name: 'Schezwan Fries', description: 'Tossed in spicy schezwan sauce', price: 160, qty: '1 Plate', image: '/schezwanfries.jpeg' },
          { id: 'mt-fr4', name: 'Chicken Loaded Fries', description: 'Fries topped with chicken chunks & sauce', price: 210, qty: '1 Plate', image: '/clf.jpg' }
        ]
      },
      {
        id: 'deserts',
        label: 'Deserts & Specials',
        items: [
          { id: 'mt-ds1', name: 'Fruit Custard', description: 'Creamy fruit custard dessert', price: 70, qty: '1 Bowl', image: '/fruitcustard.jpeg' },
          { id: 'mt-ds2', name: 'Classic Brownie', description: 'Rich chocolate brownie', price: 80, qty: '1 Pc', image: '/classicbrownie.jpg' },
          { id: 'mt-ds3', name: 'Nuts Brownie', description: 'Brownie loaded with nuts', price: 105, qty: '1 Pc', image: '/nutsbrownie.jpg' },
          { id: 'mt-ds4', name: 'Brownie with Ice Cream', description: 'Sizzling brownie served with ice cream', price: 140, qty: '1 Plate', image: '/brownieicecream.jpg' },
          { id: 'mt-ds5', name: 'Rose Milk Tres Leches', description: 'Rose flavored three milk cake', price: 175, qty: '1 Pc', image: '/rosemilkcake.jpg' },
          { id: 'mt-ds6', name: 'Ras Malai Tres Leches', description: 'Rasmalai flavored fusion milk cake', price: 200, qty: '1 Pc', image: '/rasmalaicake.jpg' }
        ]
      },
      {
        id: 'fried-chicken',
        label: 'Fried Chicken',
        items: [
          { id: 'mt-fc1', name: 'Crispy Chicken Wings', description: 'Crispy fried chicken wings (6 pcs)', price: 210, qty: '6 Pcs', image: '/cw.jpg' },
          { id: 'mt-fc2', name: 'Crispy Chicken Popcorn', description: 'Bite-sized crispy chicken popcorn (16 pcs)', price: 230, qty: '16 Pcs', image: '/cp.jpg' },
          { id: 'mt-fc3', name: 'Crispy Chicken Strips', description: 'Boneless crunchy chicken strips (6 pcs)', price: 230, qty: '6 Pcs', image: '/cs.jpg' },
          { id: 'mt-fc4', name: 'Crispy Chicken Lolipop', description: 'Juicy chicken lollipops (6 pcs)', price: 255, qty: '6 Pcs', image: '/clp.jpg' }
        ]
      },
      {
        id: 'spicy-chicken',
        label: 'Spicy Chicken',
        items: [
          { id: 'mt-sc1', name: 'Schezwan Chicken Wings', description: 'Wings tossed in schezwan sauce', price: 210, qty: '6 Pcs', image: '/schezwanwings.jpeg' },
          { id: 'mt-sc2', name: 'Schezwan Chicken Lollipop', description: 'Lollipops tossed in schezwan sauce', price: 230, qty: '6 Pcs', image: '/schezwanlolipop.jpeg' }
        ]
      },
      {
        id: 'burger',
        label: 'Burger',
        items: [
          { id: 'mt-bg1', name: 'Veg Burger', description: 'Crispy veg patty burger', price: 95, qty: '1 Pc', image: '/vegburger.jpg' },
          { id: 'mt-bg2', name: 'Veg Cheese Burger', description: 'Veg burger loaded with cheese', price: 115, qty: '1 Pc', image: '/vegcheesburger.jpg' },
          { id: 'mt-bg3', name: 'Double Decker Veg Burger', description: 'Double patty veg burger', price: 150, qty: '1 Pc', image: '/doublevegburger.jpg' },
          { id: 'mt-bg4', name: 'Chicken Burger', description: 'Juicy chicken patty burger', price: 130, qty: '1 Pc', image: '/chickenburger.jpg' },
          { id: 'mt-bg5', name: 'Chicken Cheese Burger', description: 'Chicken burger with extra cheese', price: 150, qty: '1 Pc', image: '/chickencheesburger.jpg' },
          { id: 'mt-bg6', name: 'Chicken Jumbo Burger', description: 'Extra large loaded chicken burger', price: 210, qty: '1 Pc', image: '/chickenjumboburger.jpg' }
        ]
      },
      {
        id: 'sandwich',
        label: 'Sandwich',
        items: [
          { id: 'mt-sw1', name: 'Veg Sandwich', description: 'Fresh vegetable sandwich', price: 95, qty: '1 Pc', image: '/vegsandwich.jpg' },
          { id: 'mt-sw2', name: 'Corn Cheese Sandwich', description: 'Sweet corn and cheese filling', price: 115, qty: '1 Pc', image: '/vegcheessandwich.jpg' },
          { id: 'mt-sw3', name: 'Paneer Tikka Sandwich', description: 'Spiced paneer tikka sandwich', price: 150, qty: '1 Pc', image: '/paneersandwich.jpg' },
          { id: 'mt-sw4', name: 'Chicken Sandwich', description: 'Savory chicken filled sandwich', price: 140, qty: '1 Pc', image: '/chickensandwich.jpg' }
        ]
      },
      {
        id: 'bread-omlette',
        label: 'Bread Omlette',
        items: [
          { id: 'mt-bo1', name: 'Bread Omlette', description: 'Classic street style bread omelette', price: 70, qty: '1 Plate', image: '/breadomlet.jpg' },
          { id: 'mt-bo2', name: 'Special Bread Omlette', description: 'Loaded special bread omelette', price: 105, qty: '1 Plate', image: '/cheesbreadomlet.jpg' },
          { id: 'mt-bo3', name: 'Chicken Bread Omlette', description: 'Bread omelette stuffed with chicken', price: 140, qty: '1 Plate', image: '/chickenbreadomlatte.jpeg' }
        ]
      },
      {
        id: 'pasta',
        label: 'Pasta',
        items: [
          { id: 'mt-ps1', name: 'White Souce Veg Pasta', description: 'Creamy white sauce pasta', price: 175, qty: '1 Plate', image: '/whitepastad.jpeg' },
          { id: 'mt-ps2', name: 'Red Sauce Chicken Pasta', description: 'Tangy red sauce pasta with chicken', price: 210, qty: '1 Plate', image: '/redpasta.jpeg' }
        ]
      },
      {
        id: 'momos',
        label: 'Momos',
        items: [
          { id: 'mt-mm1', name: 'Steamed Momos (Veg)', description: 'Soft steamed veg momos', price: 115, qty: '1 Plate', image: '/steamedvegmomos.jpeg' },
          { id: 'mt-mm2', name: 'Steamed Momos (Panner)', description: 'Soft steamed paneer momos', price: 140, qty: '1 Plate', image: '/steamedpaneermomos.jpeg' },
          { id: 'mt-mm3', name: 'Steamed Momos (Chicken)', description: 'Soft steamed chicken momos', price: 150, qty: '1 Plate', image: '/steamedchickenmomos.jpeg' },
          { id: 'mt-mm4', name: 'Fried Momos (Veg)', description: 'Crispy fried veg momos', price: 130, qty: '1 Plate', image: '/friedvegmomos.jpeg' },
          { id: 'mt-mm5', name: 'Fried Momos (Panner)', description: 'Crispy fried paneer momos', price: 150, qty: '1 Plate', image: '/friedpannermomos.jpeg' },
          { id: 'mt-mm6', name: 'Fried Momos (Chicken)', description: 'Crispy fried chicken momos', price: 160, qty: '1 Plate', image: '/friedchickenmomos.jpeg' },
          { id: 'mt-mm7', name: 'Peri Peri Momos (Veg)', description: 'Tossed in peri peri spice', price: 140, qty: '1 Plate', image: '/periperivegmomos.jpeg' },
          { id: 'mt-mm8', name: 'Peri Peri Momos (Panner)', description: 'Paneer momos with peri peri flavor', price: 160, qty: '1 Plate', image: '/periperipannermomos.jpeg' },
          { id: 'mt-mm9', name: 'Peri Peri Momos (Chicken)', description: 'Chicken momos with peri peri flavor', price: 175, qty: '1 Plate', image: '/periperichickenmomos.jpg' },
          { id: 'mt-mm10', name: 'Sezwan Momos (Veg)', description: 'Schezwan tossed veg momos', price: 140, qty: '1 Plate', image: '/schezwanvegmomos.jpeg' },
          { id: 'mt-mm11', name: 'Sezwan Momos (Panner)', description: 'Schezwan tossed paneer momos', price: 160, qty: '1 Plate', image: '/schezwanpaneermomos.jpeg' },
          { id: 'mt-mm12', name: 'Sezwan Momos (Chicken)', description: 'Schezwan tossed chicken momos', price: 175, qty: '1 Plate', image: '/schezwanchickenmomos.jpeg' },
          { id: 'mt-mm13', name: 'Cheese Gravy Momos (Veg)', description: 'Veg momos dipped in rich cheese gravy', price: 175, qty: '1 Plate', image: '/cheesgravyvegmomos.jpeg' },
          { id: 'mt-mm14', name: 'Cheese Gravy Momos (Panner)', description: 'Paneer momos in cheese gravy', price: 185, qty: '1 Plate', image: '/cheesgravypaneermomos.jpeg' },
          { id: 'mt-mm15', name: 'Cheese Gravy Momos (Chicken)', description: 'Chicken momos in cheese gravy', price: 200, qty: '1 Plate', image: '/cheesgravychickenmomos.jpeg' }
        ]
      },
      {
        id: 'wrap',
        label: 'Wrap',
        items: [
          { id: 'mt-wr1', name: 'Veg Wrap', description: 'Fresh veggie wrap', price: 92, qty: '1 Pc', image: '/vegwrap.jpeg' },
          { id: 'mt-wr2', name: 'Paneer Tikka Wrap', description: 'Spiced paneer wrap', price: 138, qty: '1 Pc', image: '/paneerwrap.jpg' },
          { id: 'mt-wr3', name: 'Chicken Wrap', description: 'Savory chicken wrap', price: 138, qty: '1 Pc', image: '/chickenwrap.jpeg' },
          { id: 'mt-wr4', name: 'Crispy Chicken Wrap', description: 'Crispy fried chicken wrap', price: 173, qty: '1 Pc', image: '/crispychickenwrap.jpeg' }
        ]
      },
      {
        id: 'chinese-noodles',
        label: 'Chinese Noodles',
        items: [
          { id: 'mt-cn1', name: 'Veg Noodles', description: 'Classic stir-fried veg noodles', price: 115, qty: '1 Plate', image: '/vegnoodls.jpg' },
          { id: 'mt-cn2', name: 'Schezwan Veg Noodles', description: 'Spicy schezwan veg noodles', price: 140, qty: '1 Plate', image: '/schezwanvegnoodls.jpg' },
          { id: 'mt-cn3', name: 'Chicken Noodles', description: 'Stir-fried noodles with chicken', price: 175, qty: '1 Plate', image: '/chickennoodls.jpeg' },
          { id: 'mt-cn4', name: 'Schezwan Chicken Noodles', description: 'Spicy schezwan chicken noodles', price: 185, qty: '1 Plate', image: '/schezwanchickennoolds.png' },
          { id: 'mt-cn5', name: 'Paneer Noodles', description: 'Noodles tossed with paneer cubes', price: 200, qty: '1 Plate', image: '/pannernoodls.jpeg' },
          { id: 'mt-cn6', name: 'Schezwan Paneer Noodles', description: 'Spicy schezwan paneer noodles', price: 220, qty: '1 Plate', image: '/schezwanpannernoodls.jpg' }
        ]
      },
      {
        id: 'fried-rice',
        label: 'Fried Rice',
        items: [
          { id: 'mt-frs1', name: 'Veg Fried Rice', description: 'Classic veggie fried rice', price: 115, qty: '1 Plate', image: '/vegfriedrice.jpg' },
          { id: 'mt-frs2', name: 'Schezwan Veg Fried Rice', description: 'Spicy schezwan veg rice', price: 140, qty: '1 Plate', image: '/schezwanvegfriedrice.jpg' },
          { id: 'mt-frs3', name: 'Chicken Fried Rice', description: 'Flavorful chicken fried rice', price: 160, qty: '1 Plate', image: '/chickenfriedrice.jpg' },
          { id: 'mt-frs4', name: 'Schezwan Chicken Fried Rice', description: 'Spicy schezwan chicken rice', price: 185, qty: '1 Plate', image: '/schezwanchickenfriedrice.jpg' },
          { id: 'mt-frs5', name: 'Paneer Fried Rice', description: 'Fried rice with paneer chunks', price: 200, qty: '1 Plate', image: '/paneerfriedrice.jpg' },
          { id: 'mt-frs6', name: 'Schezwan Paneer Fried Rice', description: 'Spicy schezwan paneer rice', price: 220, qty: '1 Plate', image: '/schezwanpaneerfriedrice.jpg' }
        ]
      },
      {
        id: 'milo',
        label: 'Milo & Bournvita',
        items: [
          { id: 'mt-ml1', name: 'Hot Milo', description: 'Hot chocolate malt drink', price: 60, qty: '1 Cup', image: '/hotmilo.jpg' },
          { id: 'mt-ml2', name: 'Cold Milo', description: 'Chilled Milo drink', price: 90, qty: '1 Glass', image: '/coldmilo.jpg' },
          
        ]
      },
      {
        id: 'cold-beverages',
        label: 'Cold Beverages',
        items: [
          { id: 'mt-cb1', name: 'Cold Coffee', description: 'Chilled creamy cold coffee', price: 90, qty: '1 Glass', image: '/coldcoffee.jpg' },
          { id: 'mt-cb2', name: 'Cold Boost', description: 'Chilled boost drink', price: 90, qty: '1 Glass', image: '/coldboost.jpg' }
        ]
      },
      {
        id: 'mojitos',
        label: 'Mojitos',
        items: [
          { id: 'mt-mj1', name: 'Lime & Mint Mojito', description: 'Refreshing lime and mint cooler', price: 90, qty: '1 Glass', image: '/mintlime.png' },
          { id: 'mt-mj2', name: 'Green Apple Mojito', description: 'Crisp green apple mocktail', price: 90, qty: '1 Glass', image: '/greenapplemojito.jpg' },
          { id: 'mt-mj3', name: 'Water Melon Mojito', description: 'Fresh watermelon cooler', price: 90, qty: '1 Glass', image: '/watermelonmojito.png' },
          { id: 'mt-mj4', name: 'Pineapple Mojito', description: 'Tropical pineapple cooler', price: 90, qty: '1 Glass', image: '/pineapplemojito.jpg' },
          { id: 'mt-mj5', name: 'Kiwi Mojito', description: 'Sweet kiwi fruit mocktail', price: 90, qty: '1 Glass', image: '/kiwimojito.jpg' },
          { id: 'mt-mj6', name: 'Lychee Mojito', description: 'Delicate lychee cooler', price: 100, qty: '1 Glass', image: '/lycheemojito.jpg' },
          { id: 'mt-mj7', name: 'Blue Curacao Mojito', description: 'Vibrant blue curacao mocktail', price: 100, qty: '1 Glass', image: '/bluecuracaomojito.jpg' }
        ]
      },
      {
        id: 'milk-shakes',
        label: 'Milk Shakes',
        items: [
          { id: 'mt-ms1', name: 'Vanilla Milkshake', description: 'Classic vanilla shake', price: 140, qty: '1 Glass', image: '/vanillamilkshake.jpg' },
          { id: 'mt-ms2', name: 'Strawberry Milkshake', description: 'Sweet strawberry shake', price: 140, qty: '1 Glass', image: '/strawberryshake.png' },
          { id: 'mt-ms3', name: 'Mango Milkshake', description: 'Rich mango shake', price: 140, qty: '1 Glass', image: '/mangoshake.png' },
          { id: 'mt-ms4', name: 'Butterscotch Milkshake', description: 'Crunchy butterscotch shake', price: 150, qty: '1 Glass', image: '/butterscotchmilkshake.jpg' },
          { id: 'mt-ms5', name: 'Blue Berry Milkshake', description: 'Fruity blueberry shake', price: 150, qty: '1 Glass', image: '/blueberrymilkshake.jpg' },
          { id: 'mt-ms6', name: 'Black Currant Milkshake', description: 'Rich black currant shake', price: 150, qty: '1 Glass', image: '/blackcurrantmilkshake.jpg' },
          { id: 'mt-ms7', name: 'Chocolate Milkshake', description: 'Chocolaty thick shake', price: 160, qty: '1 Glass', image: '/cholateshake.png' },
          { id: 'mt-ms8', name: 'Oreo Shake', description: 'Crushed oreo cookie shake', price: 170, qty: '1 Glass', image: '/oreoshake.png' },
          { id: 'mt-ms9', name: 'KitKat Shake', description: 'Crunchy kitkat chocolate shake', price: 185, qty: '1 Glass', image: '/kitkatshake.jpg' }
        ]
      },
      {
        id: 'fresh-lime',
        label: 'Fresh Lime',
        items: [
          { id: 'mt-fl1', name: 'Mint & Lime', description: 'Fresh lime with mint flavor', price: 60, qty: '1 Glass', image: '/mintlime.png' },
          { id: 'mt-fl2', name: 'Ginger & Lime', description: 'Spiced ginger lime juice', price: 70, qty: '1 Glass', image: '/gingersoda.jpg' },
          { id: 'mt-fl3', name: 'Masala & Lime', description: 'Tangy masala lime juice', price: 80, qty: '1 Glass', image: '/masalasoda.png' }
        ]
      },
      
    ]
  },

  {
    id: 'HOTEL-ANSIYA',
    categoryType: 'restaurant',
    name: 'Hotel Ansiya',
    tagline: 'advertisement menu. It will come 15% extra charge.',
    address: 'Anaimalai',
    rating: 4.7,
    coverImage: '/hotelansiya.png',
    deliveryNote: 'open time 12:30pm to 10:30pm - Fresh items delivered within 30 min',
    categories: [
      {
        id: 'biriyani',
        label: 'Biriyani',
        items: [
          { id: 'ha-b1', name: 'Chicken Biriyani', description: 'Aromatic spiced chicken biriyani', price: 150, qty: '1 Plate', image: '/chickenbriyani.png' },
          { id: 'ha-b2', name: 'Egg Biriyani', description: 'Spiced biriyani served with boiled egg', price: 115, qty: '1 Plate', image: px('35071825') },
          { id: 'ha-b3', name: 'Empty Biriyani', description: 'Kuska biriyani with salna and raita', price: 105, qty: '1 Plate', image: px('3926133') },
          
        ],
      },
      {
        id: 'chicken-items',
        label: 'Chicken Items',
        items: [
          { id: 'ha-c1', name: 'Chicken 65', description: 'Crispy deep-fried spicy chicken', price: 105, qty: '1 Plate', image: px('7353388') },
          { id: 'ha-c2', name: 'Bonless Chicken', description: 'Tender boneless chicken starter', price: 150, qty: '1 Plate', image: px('35071824') },
          { id: 'ha-c3', name: 'Pepper Chicken', description: 'Roasted chicken tossed with crushed black pepper', price: 150, qty: '1 Plate', image: px('8174278') },
          { id: 'ha-c4', name: 'Manchurian', description: 'Indo-Chinese style spicy chicken manchurian', price: 205, qty: '1 Plate', image: px('35071815') },
          
        ],
      },
      {
        id: 'grill-chicken',
        label: 'Grill Chicken',
        items: [
          { id: 'ha-g1', name: 'Grill Full', description: 'Charcoal-grilled whole chicken', price: 570, qty: '1 Full', image: px('25391590') },
          { id: 'ha-g2', name: 'Grill Half', description: 'Charcoal-grilled half chicken', price: 300, qty: '1 Half', image: px('25391590') },
          { id: 'ha-g3', name: 'Grill Quarter', description: 'Charcoal-grilled quarter chicken', price: 150, qty: '1 Quarter', image: px('25391590') },
        ],
      },
      {
        id: 'shawarma',
        label: 'Shawarma',
        items: [
          { id: 'ha-s1', name: 'Shawarma Roll', description: 'Roasted chicken wrapped in soft rumali roti', price: 105, qty: '1 Roll', image: px('29306505') },
          { id: 'ha-s2', name: 'Shawarma Plate', description: 'Platter of sliced shawarma meat with dips and bread', price: 160, qty: '1 Plate', image: px('16022887') },
          
        ],
      },
      {
        id: 'fried-rice',
        label: 'Fried Rice',
        items: [
          { id: 'ha-fr1', name: 'Chicken Fried Rice', description: 'Wok-tossed rice with chicken, egg, and veggies', price: 130, qty: '1 Plate', image: px('7758253') },
          { id: 'ha-fr2', name: 'Egg Fried Rice', description: 'Classic scrambled egg fried rice', price: 115, qty: '1 Plate', image: px('34683318') },
          { id: 'ha-fr3', name: 'Veg Fried Rice', description: 'Mixed vegetable wok fried rice', price: 105, qty: '1 Plate', image: px('3926124') },
        ],
     },

      {
        id: 'noodles',
        label: 'Noodles',
        items: [
          { id: 'ha-n1', name: 'Chicken Noodles', description: 'Stir-fried noodles with tender chicken and veggies', price: 130, qty: '1 Plate', image: px('8983416') },
          { id: 'ha-n2', name: 'Egg Noodles', description: 'Savory egg noodles tossed with spring onions', price: 115, qty: '1 Plate', image: px('8895736') },
          { id: 'ha-n3', name: 'Veg Noodles', description: 'Classic vegetable hakka-style noodles', price: 105, qty: '1 Plate', image: px('37165674') },
        ],
      },
      
    ],
  },
  {
    id: 'HOTEL-NEW-ARUNS',
    categoryType: 'restaurant',
    name: 'Hotel New Aruns',
    tagline: 'Advertisement Menu · it will come 15% extra charge - Pure Vegetarian Restaurant',
    address: 'Anaimalai',
    rating: 4.7,
    coverImage: '/hotel-new-aruns.png',
    deliveryNote: 'Fresh pure vegetarian dishes prepared daily',
    categories: [
      {
        id: 'breakfast-tiffin',
        label: 'Breakfast & Tiffin',
        items: [
          { id: 'hna-bf1', name: 'Idly ', description: '(2 pcs), Soft steamed rice cakes with sambar and chutney', price: 35, qty: '2 Pcs', image: px('36854501') },
          { id: 'hna-bf2', name: 'Vadai', description: 'Crispy golden medu vadai', price: 12, qty: '1 Pc', image: px('20422135') },
          { id: 'hna-bf3', name: 'Poori ', description: '(2 pcs), Puffy golden pooris with masala', price: 70, qty: '2 Pcs', image: px('20422122') },
          { id: 'hna-bf4', name: 'Pongal', description: 'Warm ghee and pepper ven pongal', price: 70, qty: '1 Plate', image: px('20689161') },
          { id: 'hna-bf5', name: 'Kichadi', description: 'Flavorful vegetable rava kichadi', price: 70, qty: '1 Plate', image: px('20408460') },
          { id: 'hna-bf6', name: 'Uppuma', description: 'Classic homestyle uppuma', price: 70, qty: '1 Plate', image: px('20408455') },
          { id: 'hna-bf7', name: 'Uthappam', description: 'Thick soft savory uthappam', price: 70, qty: '1 Pc', image: px('20422126') },
          { id: 'hna-bf8', name: 'Onion Uthappam', description: 'Uthappam topped with finely chopped onions', price: 90, qty: '1 Pc', image: px('36854500') },
          { id: 'hna-bf9', name: 'Podi Uthappam', description: 'Uthappam sprinkled with spicy idly podi', price: 90, qty: '1 Pc', image: px('35539315') },
          { id: 'hna-bf10', name: 'Ghee Uthappam', description: 'Rich uthappam roasted with pure ghee', price: 90, qty: '1 Pc', image: px('36774332') },
          { id: 'hna-bf11', name: 'Ghee Podi Uthappam', description: 'Ghee-roasted uthappam with spicy podi', price: 105, qty: '1 Pc', image: px('20422131') },
          { id: 'hna-bf12', name: 'Roast', description: 'Crispy golden dosa roast', price: 80, qty: '1 Pc', image: px('20422121') },
          { id: 'hna-bf13', name: 'Onion Roast', description: 'Crispy dosa topped with onions', price: 105, qty: '1 Pc', image: px('39051060')  },
          { id: 'hna-bf14', name: 'Podi Roast', description: 'Crispy dosa with spicy podi', price: 105, qty: '1 Pc', image: px('20422129')},
          { id: 'hna-bf15', name: 'Ghee Roast', description: 'Crispy dosa roasted in pure ghee', price: 105, qty: '1 Pc', image: px('20422138') },
          { id: 'hna-bf16', name: 'Rava Roast', description: 'Crispy semolina rava roast', price: 105, qty: '1 Pc', image: px('28107046') },
          { id: 'hna-bf17', name: 'Masal Roast', description: 'Crispy roast filled with spiced potato masala', price: 105, qty: '1 Pc', image: px('12392915') },
          { id: 'hna-bf18', name: 'Onion Rava Roast', description: 'Crispy rava roast topped with onions', price: 115, qty: '1 Pc', image: px('20422130') },
          { id: 'hna-bf19', name: 'Special Roast', description: 'Chef special loaded roast', price: 140, qty: '1 Pc', image: px('5560763') },
          { id: 'hna-bf20', name: 'Santhagai (Lemon, Tomato)', description: 'Traditional idiyappam / santhagai in lemon or tomato flavor', price: 58, qty: '1 Plate', image: px('29962612') },
          { id: 'hna-bf21', name: 'Sambara Vadai', description: 'Soaked vadai in hot flavorful sambar', price: 60, qty: '1 Plate', image: px('20422132') },
          
        ],
      },
      {
        id: 'variety-rice',
        label: 'Variety Rice',
        items: [
          { id: 'hna-vr1', name: 'Lemon Rice', description: 'Tangy turmeric and lemon tempered rice', price: 60, qty: '1 Plate', image: px('36715858') },
          { id: 'hna-vr2', name: 'Tomato Rice', description: 'Flavorful spiced tomato rice', price: 60, qty: '1 Plate', image: px('31109631') },
          { id: 'hna-vr3', name: 'Curd Rice', description: 'Cooling curd rice tempered with mustard and curry leaves', price: 60, qty: '1 Plate', image: px('35175194') },
          { id: 'hna-vr4', name: 'Pudhina Rice', description: 'Fresh mint flavored variety rice', price: 60, qty: '1 Plate', image: px('10204469') },
          { id: 'hna-vr5', name: 'Puli Satham', description: 'Traditional tangy tamarind rice', price: 60, qty: '1 Plate', image: px('4595316') },
          { id: 'hna-vr6', name: 'Sambar Satham', description: 'Homestyle sambar rice', price: 70, qty: '1 Plate', image: px('35287414') },
        ],
      },
      {
        id: 'biriyani-meals',
        label: 'Biriyani & Meals',
        items: [
          { id: 'hna-bm1', name: 'Veg Biriyani', description: 'Aromatic spiced vegetable biriyani', price: 115, qty: '1 Plate', image: px('9738983') },
          { id: 'hna-bm2', name: 'Mushroom Biriyani', description: 'Flavorful mushroom biriyani', price: 140, qty: '1 Plate', image: px('32825913') },
          { id: 'hna-bm3', name: 'Ghee Rice', description: 'Fragrant ghee rice with mild spices', price: 140, qty: '1 Plate', image: px('36885725') },
          { id: 'hna-bm4', name: 'Jeera Rice', description: 'Cumin flavored basmati/steamed rice', price: 130, qty: '1 Plate', image: px('35267286') },
          { id: 'hna-bm5', name: 'Meals', description: 'Full vegetarian meals with rice, sambar, rasam, poriyal, kootu, curd', price: 140, qty: '1 Meal', image: px('13243817') },
          { id: 'hna-bm6', name: 'Meals Parcel', description: 'Parcel packed full vegetarian meals', price: 150, qty: '1 Parcel', image: px('13243817') },
          { id: 'hna-bm7', name: 'Meals Special', description: 'Special vegetarian meals with chappathi, parotta, ghee, podi', price: 170, qty: '1 Special Meal', image: px('5775684') },
        ],
      },
      {
        id: 'parotta-chappathi',
        label: 'Parotta & Chappathi',
        items: [
          { id: 'hna-pc1', name: 'Parotta (2)', description: 'Flaky layered Malabar parottas with kurma/salna', price: 60, qty: '2 Pcs', image: px('39901228') },
          { id: 'hna-pc2', name: 'Chappathi (2)', description: 'Soft whole wheat chappathis', price: 60, qty: '2 Pcs', image: px('37421007') },
          { id: 'hna-pc3', name: 'Chilli Parotta', description: 'Spicy tossed parotta pieces with capsicum and onion', price: 115, qty: '1 Plate', image: px('40262787') },
          { id: 'hna-pc4', name: 'Kothu Parotta', description: 'Shredded parotta stir-fried with veg masala', price: 90, qty: '1 Plate', image: px('7758253') },
          { id: 'hna-pc5', name: 'Kaima Parotta', description: 'Spiced kaima style parotta fry', price: 115, qty: '1 Plate', image: px('35267274') },
          { id: 'hna-pc6', name: 'Pepper Parotta', description: 'Pepper-spiced tossed parotta', price: 115, qty: '1 Plate', image: px('28579050')},
        ],
      },
      {
        id: 'chinese-items',
        label: 'Chinese Items',
        items: [
          { id: 'hna-ch1', name: 'Fried Rice', description: 'Classic wok-tossed vegetable fried rice', price: 115, qty: '1 Plate', image: '/vegfriedrice.jpg' },
          { id: 'hna-ch2', name: 'Fried Rice (Gobi)', description: 'Crispy gobi tossed fried rice', price: 140, qty: '1 Plate', image: px('9148224') },
          { id: 'hna-ch3', name: 'Fried Rice (Mushroom)', description: 'Mushroom tossed wok fried rice', price: 150, qty: '1 Plate', image: px('8992927') },
          { id: 'hna-ch4', name: 'Fried Rice (Paneer)', description: 'Paneer cubes tossed fried rice', price: 160, qty: '1 Plate', image: px('31783383') },
          { id: 'hna-ch5', name: 'Schezwan Mixed Fried Rice', description: 'Spicy Schezwan mixed vegetable fried rice', price: 185, qty: '1 Plate', image: '/schezwanvegfriedrice.jpg' },
          { id: 'hna-ch6', name: 'Fried Noodles', description: 'Classic stir-fried vegetable noodles', price: 115, qty: '1 Plate', image: px('14457500') },
          { id: 'hna-ch7', name: 'Gobi Noodles', description: 'Noodles tossed with crispy gobi', price: 140, qty: '1 Plate', image: px('8983416') },
          { id: 'hna-ch8', name: 'Mushroom Noodles', description: 'Noodles tossed with sautéed mushrooms', price: 150, qty: '1 Plate', image: px('40262812') },
          { id: 'hna-ch9', name: 'Paneer Noodles', description: 'Noodles tossed with soft paneer', price: 160, qty: '1 Plate', image: px('23340109') },
          { id: 'hna-ch10', name: 'Schezwan Mixed Noodles', description: 'Spicy Schezwan mixed vegetable noodles', price: 185, qty: '1 Plate', image: '/schezwanvegnoodls.jpg' },
        ],
      },
      {
        id: 'dry-fry-semi-gravy',
        label: 'Dry, Fry & Semi Gravy',
        items: [
          { id: 'hna-df1', name: 'Gobi 65', description: 'Crispy deep-fried spiced cauliflower', price: 105, qty: '1 Plate', image: px('35071824') },
          { id: 'hna-df2', name: 'Mushroom 65', description: 'Crispy deep-fried spiced mushroom', price: 130, qty: '1 Plate', image: px('35267270') },
          { id: 'hna-df3', name: 'Hot Pepper Gobi Fry', description: 'Cauliflower tossed with crushed pepper and spices', price: 130, qty: '1 Plate', image: px('35696919') },
          { id: 'hna-df4', name: 'Gobi Chilli', description: 'Indo-Chinese style chilli gobi', price: 130, qty: '1 Plate', image: px('28674543') },
          { id: 'hna-df5', name: 'Mushroom Chilli', description: 'Indo-Chinese style chilli mushroom', price: 138, qty: '1 Plate', image: px('25440738') },
          { id: 'hna-df6', name: 'Hot Pepper Paneer Fry', description: 'Paneer fry tossed with hot pepper masala', price: 185, qty: '1 Plate', image: px('29631468') },
          { id: 'hna-df7', name: 'Hot Pepper Mushroom Fry', description: 'Mushroom fry with hot pepper seasoning', price: 175, qty: '1 Plate', image: px('34229386') },
          { id: 'hna-df8', name: 'Paneer 65', description: 'Crispy spiced paneer 65', price: 185, qty: '1 Plate', image: px('28674547') },
          { id: 'hna-df9', name: 'Palak Paneer', description: 'Paneer simmered in smooth spinach gravy', price: 195, qty: '1 Plate', image: px('17200452') },
          { id: 'hna-df10', name: 'Gobi Manchurian', description: 'Semi-gravy gobi manchurian', price: 175, qty: '1 Plate', image: px('35071828') },
          { id: 'hna-df11', name: 'Mushroom Manchurian', description: 'Semi-gravy mushroom manchurian', price: 185, qty: '1 Plate', image: px('29631426') },
          { id: 'hna-df12', name: 'Paneer Manchurian', description: 'Semi-gravy paneer manchurian', price: 220, qty: '1 Plate', image: px('29631461')},
        ],
      },
      {
        id: 'tandoori-items',
        label: 'Tandoori Items',
        items: [
          { id: 'hna-td1', name: 'Roti', description: 'Soft tandoori wheat roti', price: 60, qty: '1 Pc', image: px('12427834') },
          { id: 'hna-td2', name: 'Naan', description: 'Classic tandoori naan', price: 70, qty: '1 Pc', image: px('16851842') },
          { id: 'hna-td3', name: 'Butter Naan', description: 'Tandoori naan brushed with butter', price: 70, qty: '1 Pc', image: px('28125427') },
          { id: 'hna-td4', name: 'Kulcha (Plain)', description: 'Soft plain kulcha', price: 60, qty: '1 Pc', image: px('12737800') },
          { id: 'hna-td5', name: 'Garlic Naan', description: 'Tandoori naan topped with garlic', price: 90, qty: '1 Pc', image: px('30203311') },
        ],
      },
      {
        id: 'idly-roast-varieties',
        label: 'Idly & Roast Varieties',
        items: [
          { id: 'hna-ir1', name: 'Mini Idly (Sambar with Ghee)', description: 'Mini idlys served with sambar and ghee', price: 105, qty: '1 Plate', image: px('4331491') },
          { id: 'hna-ir6', name: 'Uthappam', description: 'Savory uthappam', price: 70, qty: '1 Pc', image: px('20422126') },
          { id: 'hna-ir7', name: 'Onion Uthappam', description: 'Uthappam with onions', price: 90, qty: '1 Pc', image: px('36854500') },
          { id: 'hna-ir8', name: 'Podi Uthappam', description: 'Uthappam with idly podi', price: 90, qty: '1 Pc', image: px('35539315') },
          { id: 'hna-ir9', name: 'Roast', description: 'Crispy roast', price: 80, qty: '1 Pc', image: px('20422121') },
          { id: 'hna-ir10', name: 'Masal Roast', description: 'Masala stuffed roast', price: 105, qty: '1 Pc', image: px('12392915') },
          { id: 'hna-ir11', name: 'Podi Roast', description: 'Podi roast', price: 105, qty: '1 Pc', image: px('20422129') },
          { id: 'hna-ir12', name: 'Onion Roast', description: 'Onion roast', price: 105, qty: '1 Pc', image: px('39051060') },
          { id: 'hna-ir13', name: 'Ghee Roast', description: 'Ghee roast', price: 105, qty: '1 Pc', image: px('20422138') },
          { id: 'hna-ir15', name: 'Mushroom Roast', description: 'Flavorful mushroom roast', price: 150, qty: '1 Pc', image: px('37547474') },
          { id: 'hna-ir16', name: 'Special Roast Mixed', description: 'Special mixed filling roast', price: 205, qty: '1 Pc', image: px('5560763') },
          { id: 'hna-ir17', name: 'Paneer Roast', description: 'Spiced paneer roast', price: 175, qty: '1 Pc', image: px('941869') },
        ],
      },
      {
        id: 'south-indian-beverages',
        label: 'South Indian & Beverages',
        items: [
          { id: 'hna-si1', name: 'Aappam (2 Pcs)', description: 'Soft lacy center appams', price: 70, qty: '2 Pcs', image: px('10810716') },
          { id: 'hna-si2', name: 'Paniyaram Karam (5 Pcs)', description: 'Savory spicy kuzhi paniyarams', price: 45, qty: '5 Pcs', image: px('38684629') },
          { id: 'hna-si3', name: 'Paniyaram Sweet (5 Pcs)', description: 'Sweet jaggery kuzhi paniyarams', price: 45, qty: '5 Pcs', image: px('5410419') },
          { id: 'hna-si4', name: 'Kalukkatatai (3 Pcs)', description: 'Traditional kolukattai dumplings', price: 35, qty: '3 Pcs', image: px('10379166') },
          { id: 'hna-si5', name: 'Rice Puttu (Channamasal)', description: 'Steamed rice puttu served with channa masala', price: 45, qty: '1 Plate', image: px('17104944') },
          { id: 'hna-si6', name: 'Ragi Puttu (Channa Masal)', description: 'Healthy ragi puttu with channa masala', price: 60, qty: '1 Plate', image: px('9148225') },
          
        ],
      },
      {
        id: 'fresh-juice-milkshakes',
        label: 'Fresh Juice & Milk Shakes',
        items: [
          { id: 'hna-fj1', name: 'Apple Juice', description: 'Freshly pressed apple juice', price: 115, qty: '1 Glass', image: px('30900280') },
          { id: 'hna-fj2', name: 'Orange Juice', description: 'Fresh citrus orange juice', price: 105, qty: '1 Glass', image: px('30900665') },
          { id: 'hna-fj3', name: 'Pomegranate Juice', description: 'Fresh pomegranate juice', price: 115, qty: '1 Glass', image: px('8679384') },
          { id: 'hna-fj4', name: 'Mosambi Juice', description: 'Fresh sweet lime mosambi juice', price: 105, qty: '1 Glass', image: px('27626316') },
          { id: 'hna-fj5', name: 'Water Melon Juice', description: 'Chilled fresh watermelon juice', price: 80, qty: '1 Glass', image: px('5668213') },
          { id: 'hna-fj6', name: 'Muskmelon Juice', description: 'Refreshing muskmelon juice', price: 80, qty: '1 Glass', image: px('8146360') },
          { id: 'hna-fj7', name: 'Pineapple Juice', description: 'Fresh tropical pineapple juice', price: 105, qty: '1 Glass', image: px('20356395') },
          { id: 'hna-fj8', name: 'Lemon Juice', description: 'Freshly squeezed lemon juice', price: 60, qty: '1 Glass', image: px('11016603') },
          { id: 'hna-ms1', name: 'Vanilla Milk Shake', description: 'Creamy classic vanilla milkshake', price: 130, qty: '1 Glass', image: px('28525198') },
          { id: 'hna-ms2', name: 'Strawberry Milk Shake', description: 'Sweet strawberry flavored milkshake', price: 130, qty: '1 Glass', image: px('845552') },
          { id: 'hna-ms3', name: 'Butterscotch Milk Shake', description: 'Rich butterscotch milkshake', price: 140, qty: '1 Glass', image: '/butterscotchmilkshake.jpg' },
          { id: 'hna-ms4', name: 'Blackcurrant Milk Shake', description: 'Fruity blackcurrant milkshake', price: 140, qty: '1 Glass', image: '/blackcurrantmilkshake.jpg' },
          { id: 'hna-ms6', name: 'Chocolate Milk Shake', description: 'Rich chocolate milkshake', price: 140, qty: '1 Glass', image: '/cholateshake.png' },
          { id: 'hna-ms7', name: 'Oreo Milk Shake', description: 'Crunchy Oreo cookie milkshake', price: 150, qty: '1 Glass', image: '/oreoshake.png' },
        ],
      },
    ],
  },
   {
    id: 'HOTEL-NOUFAL',
    categoryType: 'restaurant',
    name: 'Hotel Noufal',
    tagline: 'advertisement menu. It will come 15% extra charge.',
    address: 'Anaimalai',
    rating: 4.7,
    coverImage: '/hotel-nawfal.png',
    deliveryNote: 'open time 12:30pm to 10:00pm - Hot & fresh food delivered within 30 min',
    categories: [
      {
        id: 'biriyani',
        label: 'Biriyani',
        items: [
          { id: 'hn-b1', name: 'Chicken Biriyani', description: 'Aromatic spiced chicken biriyani', price: 150, qty: '1 Plate', image: px('12737656') },
          { id: 'hn-b2', name: 'Egg Biriyani', description: 'Spiced biriyani served with boiled egg', price: 115, qty: '1 Plate', image: px('35071825') },
          { id: 'hn-b3', name: 'Empty Biriyani', description: 'Kuska biriyani with salna and raita', price: 105, qty: '1 Plate', image: px('3926133') },
        ],
      },
      {
        id: 'tiffin',
        label: 'Tiffin',
        items: [
          { id: 'hn-t1', name: 'Parotta', description: '(2 pcs),Flaky layered parottas with salna', price: 50, qty: '2 Pcs', image: px('35071820') },
          { id: 'hn-t2', name: 'Chapathi', description: '(2 pcs),Soft wheat chapathis', price: 60, qty: '2 Pcs', image: px('20408462') },
          { id: 'hn-t3', name: 'Dosa', description: '(2 pcs),Crispy South Indian dosas with sambar and chutney', price: 60, qty: '2 Pcs', image: px('20422123') },
          { id: 'hn-t4', name: 'Roast', description: '(1 pc),Crispy golden roast dosa', price: 50, qty: '1 Pc', image: px('20422133') },
          { id: 'hn-t5', name: 'Egg Roast', description: '(1 pc),Crispy roast topped with beaten egg', price: 70, qty: '1 Pc', image: px('12737663') },
          { id: 'hn-t6', name: 'Onion Roast', description: '(1 pc),Crispy roast topped with chopped onions', price: 70, qty: '1 Pc', image: px('20422129') },
          { id: 'hn-t7', name: 'Uthappam ', description: '(1 pc),Thick soft savory uthappam', price: 50, qty: '1 Pc', image: px('20422126') },
          { id: 'hn-t9', name: 'Chilly Parotta', description: 'Spicy tossed parotta pieces with masala', price: 100, qty: '1 Plate', image: px('36870963') },
          { id: 'hn-t10', name: 'Egg Kothu Parotta', description: 'Shredded parotta stir-fried with egg and masala', price: 115, qty: '1 Plate', image: px('35071814') },
          { id: 'hn-t11', name: 'Chicken Kothu Parotta', description: 'Shredded parotta stir-fried with chicken and masala', price: 185, qty: '1 Plate', image:'/chickenkothuparotta.jpg' },
          { id: 'hn-t13', name: 'Elai Parotta', description: 'Banana leaf wrapped parotta roast', price: 160, qty: '1 Plate', image: px('8859972') },
        ],
      },
      {
        id: 'chinese',
        label: 'Chinese',
        items: [
          { id: 'hn-c1', name: 'Chicken Rice', description: 'Wok-tossed chicken fried rice', price: 105, qty: '1 Plate', image: px('7758253') },
          { id: 'hn-c2', name: 'Egg Rice', description: 'Classic scrambled egg fried rice', price: 90, qty: '1 Plate', image: px('39831701') },
          { id: 'hn-c3', name: 'Veg Rice', description: 'Mixed vegetable wok fried rice', price: 80, qty: '1 Plate', image: px('35071826') },
          { id: 'hn-c4', name: 'Chicken Noodles', description: 'Stir-fried chicken noodles', price: 105, qty: '1 Plate', image: px('8983416') },
          { id: 'hn-c5', name: 'Egg Noodles', description: 'Savory egg noodles', price: 90, qty: '1 Plate', image: px('37165674') },
          { id: 'hn-c6', name: 'Veg Noodles', description: 'Classic vegetable stir-fried noodles', price: 80, qty: '1 Plate', image: px('14457500') },
        ],
      },
      {
        id: 'side-dish',
        label: 'Side Dish',
        items: [
          { id: 'hn-s1', name: 'Chicken Chilly', description: 'Spicy fried chicken chilli starter', price: 100, qty: '1 Plate', image: px('7353388') },
          { id: 'hn-s2', name: 'Chicken Boneless Chilly', description: 'Crispy boneless chilli chicken', price: 130, qty: '1 Plate', image: px('7353388') },
          { id: 'hn-s3', name: 'Beef Chilly', description: 'Spicy tossed beef chilli', price: 90, qty: '1 Plate', image: px('8973353') },
          { id: 'hn-s4', name: 'Beef Fry', description: 'Traditional roasted beef fry', price: 105, qty: '1 Plate', image: px('34429575') },
          { id: 'hn-s5', name: 'Chicken Fry', description: 'Crispy spiced chicken fry', price: 105, qty: '1 Plate', image: px('37180957') },
        ],
      },
    ],
  },

  
  // ============ COFFEE SHOPS ============
  
    {
    id: 'MIST-TEA',
    categoryType: 'coffee',
    name: 'Mist Tea',
    tagline: 'Advertisement Menu · it will come 15% extra charge ',
    address: 'Anaimalai',
    rating: 4.8,
    coverImage: '/misttea.jpg',
    deliveryNote: 'open time 10:30am to 10:00pm - Fresh items delivered within 30 min',
    categories: [
       
      {
        id: 'fries',
        label: 'Fries',
        items: [
          { id: 'mt-fr1', name: 'French Fries', description: 'Crispy salted potato fries', price: 115, qty: '1 Plate', image: '/ff.jpg' },
          { id: 'mt-fr2', name: 'Peri Peri Fries', description: 'Spicy peri peri seasoned fries', price: 140, qty: '1 Plate', image: '/ppf.jpg' },
          { id: 'mt-fr3', name: 'Schezwan Fries', description: 'Tossed in spicy schezwan sauce', price: 160, qty: '1 Plate', image: '/schezwanfries.jpeg' },
          { id: 'mt-fr4', name: 'Chicken Loaded Fries', description: 'Fries topped with chicken chunks & sauce', price: 210, qty: '1 Plate', image: '/clf.jpg' }
        ]
      },
      {
        id: 'deserts',
        label: 'Deserts & Specials',
        items: [
          { id: 'mt-ds1', name: 'Fruit Custard', description: 'Creamy fruit custard dessert', price: 70, qty: '1 Bowl', image: '/fruitcustard.jpeg' },
          { id: 'mt-ds2', name: 'Classic Brownie', description: 'Rich chocolate brownie', price: 80, qty: '1 Pc', image: '/classicbrownie.jpg' },
          { id: 'mt-ds3', name: 'Nuts Brownie', description: 'Brownie loaded with nuts', price: 105, qty: '1 Pc', image: '/nutsbrownie.jpg' },
          { id: 'mt-ds4', name: 'Brownie with Ice Cream', description: 'Sizzling brownie served with ice cream', price: 140, qty: '1 Plate', image: '/brownieicecream.jpg' },
          { id: 'mt-ds5', name: 'Rose Milk Tres Leches', description: 'Rose flavored three milk cake', price: 175, qty: '1 Pc', image: '/rosemilkcake.jpg' },
          { id: 'mt-ds6', name: 'Ras Malai Tres Leches', description: 'Rasmalai flavored fusion milk cake', price: 200, qty: '1 Pc', image: '/rasmalaicake.jpg' }
        ]
      },
      {
        id: 'fried-chicken',
        label: 'Fried Chicken',
        items: [
          { id: 'mt-fc1', name: 'Crispy Chicken Wings', description: 'Crispy fried chicken wings (6 pcs)', price: 210, qty: '6 Pcs', image: '/cw.jpg' },
          { id: 'mt-fc2', name: 'Crispy Chicken Popcorn', description: 'Bite-sized crispy chicken popcorn (16 pcs)', price: 230, qty: '16 Pcs', image: '/cp.jpg' },
          { id: 'mt-fc3', name: 'Crispy Chicken Strips', description: 'Boneless crunchy chicken strips (6 pcs)', price: 230, qty: '6 Pcs', image: '/cs.jpg' },
          { id: 'mt-fc4', name: 'Crispy Chicken Lolipop', description: 'Juicy chicken lollipops (6 pcs)', price: 255, qty: '6 Pcs', image: '/clp.jpg' }
        ]
      },
      {
        id: 'spicy-chicken',
        label: 'Spicy Chicken',
        items: [
          { id: 'mt-sc1', name: 'Schezwan Chicken Wings', description: 'Wings tossed in schezwan sauce', price: 210, qty: '6 Pcs', image: '/schezwanwings.jpeg' },
          { id: 'mt-sc2', name: 'Schezwan Chicken Lollipop', description: 'Lollipops tossed in schezwan sauce', price: 230, qty: '6 Pcs', image: '/schezwanlolipop.jpeg' }
        ]
      },
      {
        id: 'burger',
        label: 'Burger',
        items: [
          { id: 'mt-bg1', name: 'Veg Burger', description: 'Crispy veg patty burger', price: 95, qty: '1 Pc', image: '/vegburger.jpg' },
          { id: 'mt-bg2', name: 'Veg Cheese Burger', description: 'Veg burger loaded with cheese', price: 115, qty: '1 Pc', image: '/vegcheesburger.jpg' },
          { id: 'mt-bg3', name: 'Double Decker Veg Burger', description: 'Double patty veg burger', price: 150, qty: '1 Pc', image: '/doublevegburger.jpg' },
          { id: 'mt-bg4', name: 'Chicken Burger', description: 'Juicy chicken patty burger', price: 130, qty: '1 Pc', image: '/chickenburger.jpg' },
          { id: 'mt-bg5', name: 'Chicken Cheese Burger', description: 'Chicken burger with extra cheese', price: 150, qty: '1 Pc', image: '/chickencheesburger.jpg' },
          { id: 'mt-bg6', name: 'Chicken Jumbo Burger', description: 'Extra large loaded chicken burger', price: 210, qty: '1 Pc', image: '/chickenjumboburger.jpg' }
        ]
      },
      {
        id: 'sandwich',
        label: 'Sandwich',
        items: [
          { id: 'mt-sw1', name: 'Veg Sandwich', description: 'Fresh vegetable sandwich', price: 95, qty: '1 Pc', image: '/vegsandwich.jpg' },
          { id: 'mt-sw2', name: 'Corn Cheese Sandwich', description: 'Sweet corn and cheese filling', price: 115, qty: '1 Pc', image: '/vegcheessandwich.jpg' },
          { id: 'mt-sw3', name: 'Paneer Tikka Sandwich', description: 'Spiced paneer tikka sandwich', price: 150, qty: '1 Pc', image: '/paneersandwich.jpg' },
          { id: 'mt-sw4', name: 'Chicken Sandwich', description: 'Savory chicken filled sandwich', price: 140, qty: '1 Pc', image: '/chickensandwich.jpg' }
        ]
      },
      {
        id: 'bread-omlette',
        label: 'Bread Omlette',
        items: [
          { id: 'mt-bo1', name: 'Bread Omlette', description: 'Classic street style bread omelette', price: 70, qty: '1 Plate', image: '/breadomlet.jpg' },
          { id: 'mt-bo2', name: 'Special Bread Omlette', description: 'Loaded special bread omelette', price: 105, qty: '1 Plate', image: '/cheesbreadomlet.jpg' },
          { id: 'mt-bo3', name: 'Chicken Bread Omlette', description: 'Bread omelette stuffed with chicken', price: 140, qty: '1 Plate', image: '/chickenbreadomlatte.jpeg' }
        ]
      },
      {
        id: 'pasta',
        label: 'Pasta',
        items: [
          { id: 'mt-ps1', name: 'White Souce Veg Pasta', description: 'Creamy white sauce pasta', price: 175, qty: '1 Plate', image: '/whitepastad.jpeg' },
          { id: 'mt-ps2', name: 'Red Sauce Chicken Pasta', description: 'Tangy red sauce pasta with chicken', price: 210, qty: '1 Plate', image: '/redpasta.jpeg' }
        ]
      },
      {
        id: 'momos',
        label: 'Momos',
        items: [
          { id: 'mt-mm1', name: 'Steamed Momos (Veg)', description: 'Soft steamed veg momos', price: 115, qty: '1 Plate', image: '/steamedvegmomos.jpeg' },
          { id: 'mt-mm2', name: 'Steamed Momos (Panner)', description: 'Soft steamed paneer momos', price: 140, qty: '1 Plate', image: '/steamedpaneermomos.jpeg' },
          { id: 'mt-mm3', name: 'Steamed Momos (Chicken)', description: 'Soft steamed chicken momos', price: 150, qty: '1 Plate', image: '/steamedchickenmomos.jpeg' },
          { id: 'mt-mm4', name: 'Fried Momos (Veg)', description: 'Crispy fried veg momos', price: 130, qty: '1 Plate', image: '/friedvegmomos.jpeg' },
          { id: 'mt-mm5', name: 'Fried Momos (Panner)', description: 'Crispy fried paneer momos', price: 150, qty: '1 Plate', image: '/friedpannermomos.jpeg' },
          { id: 'mt-mm6', name: 'Fried Momos (Chicken)', description: 'Crispy fried chicken momos', price: 160, qty: '1 Plate', image: '/friedchickenmomos.jpeg' },
          { id: 'mt-mm7', name: 'Peri Peri Momos (Veg)', description: 'Tossed in peri peri spice', price: 140, qty: '1 Plate', image: '/periperivegmomos.jpeg' },
          { id: 'mt-mm8', name: 'Peri Peri Momos (Panner)', description: 'Paneer momos with peri peri flavor', price: 160, qty: '1 Plate', image: '/periperipannermomos.jpeg' },
          { id: 'mt-mm9', name: 'Peri Peri Momos (Chicken)', description: 'Chicken momos with peri peri flavor', price: 175, qty: '1 Plate', image: '/periperichickenmomos.jpg' },
          { id: 'mt-mm10', name: 'Sezwan Momos (Veg)', description: 'Schezwan tossed veg momos', price: 140, qty: '1 Plate', image: '/schezwanvegmomos.jpeg' },
          { id: 'mt-mm11', name: 'Sezwan Momos (Panner)', description: 'Schezwan tossed paneer momos', price: 160, qty: '1 Plate', image: '/schezwanpaneermomos.jpeg' },
          { id: 'mt-mm12', name: 'Sezwan Momos (Chicken)', description: 'Schezwan tossed chicken momos', price: 175, qty: '1 Plate', image: '/schezwanchickenmomos.jpeg' },
          { id: 'mt-mm13', name: 'Cheese Gravy Momos (Veg)', description: 'Veg momos dipped in rich cheese gravy', price: 175, qty: '1 Plate', image: '/cheesgravyvegmomos.jpeg' },
          { id: 'mt-mm14', name: 'Cheese Gravy Momos (Panner)', description: 'Paneer momos in cheese gravy', price: 185, qty: '1 Plate', image: '/cheesgravypaneermomos.jpeg' },
          { id: 'mt-mm15', name: 'Cheese Gravy Momos (Chicken)', description: 'Chicken momos in cheese gravy', price: 200, qty: '1 Plate', image: '/cheesgravychickenmomos.jpeg' }
        ]
      },
      {
        id: 'wrap',
        label: 'Wrap',
        items: [
          { id: 'mt-wr1', name: 'Veg Wrap', description: 'Fresh veggie wrap', price: 92, qty: '1 Pc', image: '/vegwrap.jpeg' },
          { id: 'mt-wr2', name: 'Paneer Tikka Wrap', description: 'Spiced paneer wrap', price: 138, qty: '1 Pc', image: '/paneerwrap.jpg' },
          { id: 'mt-wr3', name: 'Chicken Wrap', description: 'Savory chicken wrap', price: 138, qty: '1 Pc', image: '/chickenwrap.jpeg' },
          { id: 'mt-wr4', name: 'Crispy Chicken Wrap', description: 'Crispy fried chicken wrap', price: 173, qty: '1 Pc', image: '/crispychickenwrap.jpeg' }
        ]
      },
      {
        id: 'chinese-noodles',
        label: 'Chinese Noodles',
        items: [
          { id: 'mt-cn1', name: 'Veg Noodles', description: 'Classic stir-fried veg noodles', price: 115, qty: '1 Plate', image: '/vegnoodls.jpg' },
          { id: 'mt-cn2', name: 'Schezwan Veg Noodles', description: 'Spicy schezwan veg noodles', price: 140, qty: '1 Plate', image: '/schezwanvegnoodls.jpg' },
          { id: 'mt-cn3', name: 'Chicken Noodles', description: 'Stir-fried noodles with chicken', price: 175, qty: '1 Plate', image: '/chickennoodls.jpeg' },
          { id: 'mt-cn4', name: 'Schezwan Chicken Noodles', description: 'Spicy schezwan chicken noodles', price: 185, qty: '1 Plate', image: '/schezwanchickennoolds.png' },
          { id: 'mt-cn5', name: 'Paneer Noodles', description: 'Noodles tossed with paneer cubes', price: 200, qty: '1 Plate', image: '/pannernoodls.jpeg' },
          { id: 'mt-cn6', name: 'Schezwan Paneer Noodles', description: 'Spicy schezwan paneer noodles', price: 220, qty: '1 Plate', image: '/schezwanpannernoodls.jpg' }
        ]
      },
      {
        id: 'fried-rice',
        label: 'Fried Rice',
        items: [
          { id: 'mt-frs1', name: 'Veg Fried Rice', description: 'Classic veggie fried rice', price: 115, qty: '1 Plate', image: '/vegfriedrice.jpg' },
          { id: 'mt-frs2', name: 'Schezwan Veg Fried Rice', description: 'Spicy schezwan veg rice', price: 140, qty: '1 Plate', image: '/schezwanvegfriedrice.jpg' },
          { id: 'mt-frs3', name: 'Chicken Fried Rice', description: 'Flavorful chicken fried rice', price: 160, qty: '1 Plate', image: '/chickenfriedrice.jpg' },
          { id: 'mt-frs4', name: 'Schezwan Chicken Fried Rice', description: 'Spicy schezwan chicken rice', price: 185, qty: '1 Plate', image: '/schezwanchickenfriedrice.jpg' },
          { id: 'mt-frs5', name: 'Paneer Fried Rice', description: 'Fried rice with paneer chunks', price: 200, qty: '1 Plate', image: '/paneerfriedrice.jpg' },
          { id: 'mt-frs6', name: 'Schezwan Paneer Fried Rice', description: 'Spicy schezwan paneer rice', price: 220, qty: '1 Plate', image: '/schezwanpaneerfriedrice.jpg' }
        ]
      },
      {
        id: 'milo',
        label: 'Milo & Bournvita',
        items: [
          { id: 'mt-ml1', name: 'Hot Milo', description: 'Hot chocolate malt drink', price: 60, qty: '1 Cup', image: '/hotmilo.jpg' },
          { id: 'mt-ml2', name: 'Cold Milo', description: 'Chilled Milo drink', price: 90, qty: '1 Glass', image: '/coldmilo.jpg' },
          { id: 'mt-ml3', name: 'Bournvita', description: 'Health malt drink', price: 60, qty: '1 Cup', image: '/bournvita.jpg' }
        ]
      },
      {
        id: 'cold-beverages',
        label: 'Cold Beverages',
        items: [
          { id: 'mt-cb1', name: 'Cold Coffee', description: 'Chilled creamy cold coffee', price: 90, qty: '1 Glass', image: '/coldcoffee.jpg' },
          { id: 'mt-cb2', name: 'Cold Boost', description: 'Chilled boost drink', price: 90, qty: '1 Glass', image: '/coldboost.jpg' }
        ]
      },
      {
        id: 'mojitos',
        label: 'Mojitos',
        items: [
          { id: 'mt-mj1', name: 'Lime & Mint Mojito', description: 'Refreshing lime and mint cooler', price: 90, qty: '1 Glass', image: '/mintlime.png' },
          { id: 'mt-mj2', name: 'Green Apple Mojito', description: 'Crisp green apple mocktail', price: 90, qty: '1 Glass', image: '/greenapplemojito.jpg' },
          { id: 'mt-mj3', name: 'Water Melon Mojito', description: 'Fresh watermelon cooler', price: 90, qty: '1 Glass', image: '/watermelonmojito.png' },
          { id: 'mt-mj4', name: 'Pineapple Mojito', description: 'Tropical pineapple cooler', price: 90, qty: '1 Glass', image: '/pineapplemojito.jpg' },
          { id: 'mt-mj5', name: 'Kiwi Mojito', description: 'Sweet kiwi fruit mocktail', price: 90, qty: '1 Glass', image: '/kiwimojito.jpg' },
          { id: 'mt-mj6', name: 'Lychee Mojito', description: 'Delicate lychee cooler', price: 100, qty: '1 Glass', image: '/lycheemojito.jpg' },
          { id: 'mt-mj7', name: 'Blue Curacao Mojito', description: 'Vibrant blue curacao mocktail', price: 100, qty: '1 Glass', image: '/bluecuracaomojito.jpg' }
        ]
      },
      {
        id: 'milk-shakes',
        label: 'Milk Shakes',
        items: [
          { id: 'mt-ms1', name: 'Vanilla Milkshake', description: 'Classic vanilla shake', price: 140, qty: '1 Glass', image: '/vanillamilkshake.jpg' },
          { id: 'mt-ms2', name: 'Strawberry Milkshake', description: 'Sweet strawberry shake', price: 140, qty: '1 Glass', image: '/strawberryshake.png' },
          { id: 'mt-ms3', name: 'Mango Milkshake', description: 'Rich mango shake', price: 140, qty: '1 Glass', image: '/mangoshake.png' },
          { id: 'mt-ms4', name: 'Butterscotch Milkshake', description: 'Crunchy butterscotch shake', price: 150, qty: '1 Glass', image: '/butterscotchmilkshake.jpg' },
          { id: 'mt-ms5', name: 'Blue Berry Milkshake', description: 'Fruity blueberry shake', price: 150, qty: '1 Glass', image: '/blueberrymilkshake.jpg' },
          { id: 'mt-ms6', name: 'Black Currant Milkshake', description: 'Rich black currant shake', price: 150, qty: '1 Glass', image: '/blackcurrantmilkshake.jpg' },
          { id: 'mt-ms7', name: 'Chocolate Milkshake', description: 'Chocolaty thick shake', price: 160, qty: '1 Glass', image: '/cholateshake.png' },
          { id: 'mt-ms8', name: 'Oreo Shake', description: 'Crushed oreo cookie shake', price: 170, qty: '1 Glass', image: '/oreoshake.png' },
          { id: 'mt-ms9', name: 'KitKat Shake', description: 'Crunchy kitkat chocolate shake', price: 185, qty: '1 Glass', image: '/kitkatshake.jpg' }
        ]
      },
      {
        id: 'fresh-lime',
        label: 'Fresh Lime',
        items: [
          { id: 'mt-fl1', name: 'Mint & Lime', description: 'Fresh lime with mint flavor', price: 60, qty: '1 Glass', image: '/mintlime.png' },
          { id: 'mt-fl2', name: 'Ginger & Lime', description: 'Spiced ginger lime juice', price: 70, qty: '1 Glass', image: '/gingersoda.jpg' },
          { id: 'mt-fl3', name: 'Masala & Lime', description: 'Tangy masala lime juice', price: 80, qty: '1 Glass', image: '/masalasoda.png' }
        ]
      },
      
    ]
  },
  {
    id: 'malva-cafe',
    categoryType: 'coffee',
    name: 'Malva Cafe Shop',
    tagline: 'Advertisement Menu · it will come 15% extra  charge ',
    address: 'Anaimalai',
    rating: 4.6,
    coverImage: '/Malva-Logo.png',
    deliveryNote: 'Freshly prepared delivery in 45 mins',
    categories: [
      
      {
        id: 'fresh-juices',
        label: 'Fresh Juices',
        items: [
          { id: 'mc-j1', name: 'Fresh Lime', description: 'Fresh lime juice', price: 40, qty: '1 Glass', image: '/freshlime.jpg' },
          { id: 'mc-j2', name: 'Mint Lime', description: 'Refreshing mint lime', price: 50, qty: '1 Glass', image: '/mintlime.png' },
          { id: 'mc-j3', name: 'Watermelon', description: 'Fresh watermelon juice', price: 70, qty: '1 Glass', image: '/watermelon.png' },
          { id: 'mc-j4', name: 'Pineapple', description: 'Fresh pineapple juice', price: 70, qty: '1 Glass', image: '/pineapple.png' },
          { id: 'mc-j5', name: 'Grapes', description: 'Fresh grape juice', price: 70, qty: '1 Glass', image: '/grapes.png' },
          { id: 'mc-j6', name: 'Musambi', description: 'Fresh sweet lime juice', price: 80, qty: '1 Glass', image: '/musambi.png' },
          { id: 'mc-j7', name: 'Orange', description: 'Fresh orange juice', price: 80, qty: '1 Glass', image: '/orange.png' },
          { id: 'mc-j8', name: 'Anar', description: 'Fresh pomegranate juice', price: 80, qty: '1 Glass', image: '/anar.png' },
        ],
      },
      {
        id: 'shakes',
        label: 'Shakes',
        items: [
          { id: 'mc-sh1', name: 'Mango Shake', description: 'Creamy mango shake', price: 90, qty: '1 Glass', image: '/mangoshake.png' },
          { id: 'mc-sh2', name: 'Chickoo Shake', description: 'Fresh chikoo shake', price: 90, qty: '1 Glass', image:'/chickoshake.png' },
          { id: 'mc-sh3', name: 'Apple Shake', description: 'Fresh apple shake', price: 90, qty: '1 Glass', image: '/aplleshake.png' },
          { id: 'mc-sh4', name: 'Dragon Fruit Shake', description: 'Dragon fruit shake', price: 90, qty: '1 Glass', image: '/draganfruitshake.png' },
          { id: 'mc-sh5', name: 'Anar Shake', description: 'Pomegranate shake', price: 90, qty: '1 Glass', image: '/anarshake.png' },
          { id: 'mc-sh6', name: 'Tender Coconut Shake', description: 'not available', price: 90, qty: '1 Glass', image: '/coconutshake.png' },
          { id: 'mc-sh7', name: 'Kiwi Shake', description: 'Fresh kiwi shake', price: 100, qty: '1 Glass', image: '/kuwishake.png' },
          { id: 'mc-sh8', name: 'Cold Coffee', description: 'Chilled creamy coffee', price: 100, qty: '1 Glass', image: '/coldcoffee.png' },
          { id: 'mc-sh9', name: 'Cold Chocolate', description: 'Chilled chocolate drink', price: 100, qty: '1 Glass', image: '/coldchoclate.png' },
          { id: 'mc-sh10', name: 'Cold Boost', description: 'Chilled malt drink', price: 100, qty: '1 Glass', image: '/boostshake.png' },
          { id: 'mc-sh11', name: 'Cold Horlicks', description: 'Chilled malt drink', price: 100, qty: '1 Glass', image: '/harlicksshake.png' },
          { id: 'mc-sh12', name: 'Oreo Shake', description: 'Cookies and cream shake', price: 100, qty: '1 Glass', image: '/oreoshake.png' },
          { id: 'mc-sh13', name: 'Chocolate Shake', description: 'Rich chocolate shake', price: 100, qty: '1 Glass', image: '/cholateshake.png' },
          { id: 'mc-sh14', name: 'Strawberry Shake', description: 'Creamy strawberry shake', price: 100, qty: '1 Glass', image: '/strawberryshake.png' },
          { id: 'mc-sh15', name: 'Avocado Shake', description: 'Fresh avocado shake', price: 110, qty: '1 Glass', image: '/awacadoshake.png' },
          { id: 'mc-sh16', name: 'Tender Cashew Shake', description: 'not available', price: 120, qty: '1 Glass', image: '/tendercashewshake.png' },
        ],
      },
      {
        id: 'avil-milk',
        label: 'Avil Milk',
        items: [
          { id: 'mc-am1', name: 'Avil Milk', description: 'Traditional Kerala-style drink', price: 70, qty: '1 Glass', image: '/avilmilk.png' },
          { id: 'mc-am2', name: 'Avil Milk Special', description: 'Special avil milk with toppings', price: 100, qty: '1 Glass', image: '/avilmilkspecial.png' },
        ],
      },
      {
        id: 'soda',
        label: 'Soda',
        items: [
          { id: 'mc-so1', name: 'Lime Soda', description: 'Fresh lime soda', price: 50, qty: '1 Glass', image: '/limesoda.png' },
          { id: 'mc-so2', name: 'Mint Lime Soda', description: 'Mint and lime soda', price: 70, qty: '1 Glass', image: '/mintlime.png' },
          { id: 'mc-so3', name: 'Ginger Soda', description: 'Ginger-flavored soda', price: 70, qty: '1 Glass', image: '/gingersoda.jpg' },
          { id: 'mc-so4', name: 'Blue Lime Soda', description: 'Blue lime soda', price: 70, qty: '1 Glass', image: '/bluelimesoda.png' },
          { id: 'mc-so5', name: 'Chilly Soda', description: 'Spicy chilly soda', price: 70, qty: '1 Glass', image: '/chillysoda.jpeg' },
          { id: 'mc-so6', name: 'Masala Soda', description: 'Spiced soda', price: 70, qty: '1 Glass', image: '/masalasoda.png' },
        ],
      },
      {
        id: 'falooda',
        label: 'Falooda',
        items: [
          { id: 'mc-f1', name: 'Strawberry Falooda', description: 'Strawberry falooda', price: 150, qty: '1 Glass', image: '/strawberryfalooda.jpeg' },
          { id: 'mc-f2', name: 'Chocolate Falooda', description: 'Chocolate falooda', price: 150, qty: '1 Glass', image: '/chocolatefalooda.png' },
          { id: 'mc-f3', name: 'Mango Falooda', description: 'Mango falooda', price: 150, qty: '1 Glass', image: '/mangofalooda.jpeg' },
          { id: 'mc-f4', name: 'Pista Falooda', description: 'Pista falooda', price: 150, qty: '1 Glass', image: '/pistafalooda.jpg' },
          { id: 'mc-f5', name: 'Oreo Falooda', description: 'Oreo falooda', price: 150, qty: '1 Glass', image: '/oreofalooda.png' },
        ],
      },
      {
        id: 'falooda-special',
        label: 'Falooda Special',
        items: [
          { id: 'mc-fs1', name: 'Fruit Salad with Ice Cream', description: 'Fruit salad topped with ice cream', price: 120, qty: '1 Bowl', image: '/fruitsaladwithicecream.png' },
          { id: 'mc-fs2', name: 'Malwa Special Falooda', description: 'Cafe special falooda', price: 170, qty: '1 Glass', image: '/malwaspecialfalooda.png' },
          { id: 'mc-fs3', name: 'Royal Falooda', description: 'Loaded royal falooda', price: 190, qty: '1 Glass', image: '/royalfalooda.png' },
          { id: 'mc-fs4', name: 'Dry Fruit Falooda', description: 'Falooda with dry fruits', price: 200, qty: '1 Glass', image: '/dryfruitfalooda.png' },
          { id: 'mc-fs5', name: 'Kunafa Falooda', description: 'not available', price: 220, qty: '1 Glass', image: '/kunafafalooda.png' },
        ],
      },
      {
        id: 'mojito',
        label: 'Mojito',
        items: [
          { id: 'mc-mj1', name: 'Mint Mojito', description: 'Refreshing mint mojito', price: 90, qty: '1 Glass', image: '/mintmojito.jpg' },
          { id: 'mc-mj2', name: 'Watermelon Mojito', description: 'Watermelon mojito', price: 90, qty: '1 Glass', image: '/watermelonmojito.png' },
          { id: 'mc-mj3', name: 'Green Apple Mojito', description: 'Green apple mojito', price: 100, qty: '1 Glass', image: '/greenapplemojito.jpg' },
          { id: 'mc-mj4', name: 'Blueberry Mojito', description: 'Blueberry mojito', price: 100, qty: '1 Glass', image: '/bluberrymojito.jpg' },
          { id: 'mc-mj5', name: 'Strawberry Mojito', description: 'Strawberry mojito', price: 100, qty: '1 Glass', image: '/straberrymojito.jpg' },
        ],
      },
      
      {
        id: 'ice-cream',
        label: 'Ice Cream Scoops',
        items: [
          { id: 'mc-ic1', name: 'Vanilla', description: 'One ice cream scoop', price: 70, qty: '1 Scoop', image: '/vanilla.jpg' },
          { id: 'mc-ic2', name: 'Strawberry', description: 'One ice cream scoop', price: 70, qty: '1 Scoop', image: '/strawberry.jpg' },
          { id: 'mc-ic3', name: 'Pista', description: 'One ice cream scoop', price: 80, qty: '1 Scoop', image: '/pista.jpg' },
          { id: 'mc-ic4', name: 'Butter Scotch', description: 'One ice cream scoop', price: 80, qty: '1 Scoop', image: '/butterscotch.jpg' },
          { id: 'mc-ic5', name: 'Chocolate', description: 'One ice cream scoop', price: 80, qty: '1 Scoop', image: '/chocolate.jpg' },
        ],
      },
      
      {
        id: 'omelet',
        label: 'Omelet',
        items: [
          { id: 'mc-om1', name: 'Omelet', description: 'Classic omelet', price: 50, qty: '1 Plate', image: '/omlet.jpg' },
          { id: 'mc-om2', name: 'Bread Omelet', description: 'Omelet with bread', price: 70, qty: '1 Plate', image: '/breadomlet.jpg' },
          { id: 'mc-om3', name: 'Cheese Bread Omelet', description: 'Cheese omelet with bread', price: 80, qty: '1 Plate', image: '/cheesbreadomlet.jpg' },
        ],
      },
      {
        id: 'jumbo-sandwich',
        label: 'Jumbo Sandwich',
        items: [
          { id: 'mc-js1', name: 'Veg Sandwich', description: 'Fresh vegetable sandwich', price: 90, qty: '1 Sandwich', image: '/vegsandwich.jpg' },
          { id: 'mc-js2', name: 'Cheese Sandwich', description: 'Cheesy grilled sandwich', price: 100, qty: '1 Sandwich', image: '/vegcheessandwich.jpg' },
          { id: 'mc-js3', name: 'Paneer Sandwich', description: 'Paneer-filled sandwich', price: 110, qty: '1 Sandwich', image: '/paneersandwich.jpg' },
          { id: 'mc-js4', name: 'Chicken Sandwich', description: 'Chicken-filled sandwich', price: 110, qty: '1 Sandwich', image: '/chickensandwich.jpg' },
          { id: 'mc-js5', name: 'Chicken with Cheese Sandwich', description: 'Chicken and cheese sandwich', price: 120, qty: '1 Sandwich', image: '/chickencheessandwich.jpg' },
        ],
      },
      {
        id: 'burgers',
        label: 'Burgers',
        items: [
          { id: 'mc-bg1', name: 'Veg Burger', description: 'Crispy veg burger', price: 90, qty: '1 Burger', image: '/vegburger.jpg' },
          { id: 'mc-bg2', name: 'Veg Cheese Burger', description: 'Veg burger with cheese', price: 110, qty: '1 Burger', image: '/vegcheesburger.jpg' },
          { id: 'mc-bg3', name: 'Chicken Burger', description: 'Crispy chicken burger', price: 110, qty: '1 Burger', image: '/chickenburger.jpg' },
          { id: 'mc-bg4', name: 'Chicken Cheese Burger', description: 'Chicken burger with cheese', price: 120, qty: '1 Burger', image: '/chickencheesburger.jpg' },
        ],
      },
      {
        id: 'porotta-roll',
        label: 'Porotta Roll',
        items: [
          { id: 'mc-pr1', name: 'Veg Roll', description: 'Vegetable porotta roll', price: 80, qty: '1 Roll', image: '/vegroll.jpg' },
          { id: 'mc-pr2', name: 'Egg Roll', description: 'Egg porotta roll', price: 90, qty: '1 Roll', image: '/eggroll.jpg' },
          { id: 'mc-pr3', name: 'Chicken Roll', description: 'Chicken porotta roll', price: 100, qty: '1 Roll', image: '/chickenroll.jpg' },
          { id: 'mc-pr4', name: 'Mushroom Roll', description: 'Mushroom porotta roll', price: 100, qty: '1 Roll', image: '/mushroomroll.jpg' },
          { id: 'mc-pr5', name: 'Paneer Roll', description: 'Paneer porotta roll', price: 100, qty: '1 Roll', image: '/paneerroll.jpg' },
        ],
      },
      {
        id: 'snacks',
        label: 'Snacks',
        items: [
          { id: 'mc-sn1', name: 'French Fries', description: 'Crispy french fries', price: 90, qty: '1 Plate', image: '/ff.jpg' },
          { id: 'mc-sn2', name: 'Peri Peri Fries', description: 'Fries with peri peri seasoning', price: 100, qty: '1 Plate', image: '/ppf.jpg' },
          { id: 'mc-sn3', name: 'Chicken Nuggets', description: 'Crispy chicken nuggets', price: 120, qty: '1 Plate', image: '/cn.jpg' },
          { id: 'mc-sn4', name: 'Chicken Popcorn', description: 'Bite-size crispy chicken', price: 120, qty: '1 Plate', image: '/cp.jpg' },
          { id: 'mc-sn5', name: 'Chicken Wings', description: 'Crispy chicken wings', price: 150, qty: '1 Plate', image: '/cw.jpg' },
          { id: 'mc-sn6', name: 'Chicken Strips', description: 'Crispy chicken strips', price: 150, qty: '1 Plate', image: '/cs.jpg' },
          { id: 'mc-sn7', name: 'Chicken Crispy', description: 'Crispy fried chicken', price: 150, qty: '1 Plate', image: '/cc.jpg' },
          { id: 'mc-sn8', name: 'Chicken Loaded Fries', description: 'Fries loaded with chicken', price: 170, qty: '1 Plate', image: '/clf.jpg' },
        ],
      },
    ],
  },
  {
    id: 'AFC-ANAIMALAI',
    categoryType: 'coffee',
    name: 'AFC Anaimalai',
    tagline: 'advertasment menu:it will come 15% extra charge',
    address: 'Anaimalai',
    rating: 4.6,
    coverImage: '/afc-anaimalai.png',
    deliveryNote: 'Freshly made hot & crispy items',
    categories: [
      {
        id: 'finger-food',
        label: 'Finger Food',
        items: [
          { id: 'afc-ff1', name: 'French Fries', description: 'Crispy golden salted fries', price: 90, qty: '1 Plate', image: '/ff.jpg' },
          { id: 'afc-ff2', name: 'Peri Peri French Fries', description: 'Spicy peri peri seasoned fries', price: 105, qty: '1 Plate', image: '/ppf.jpg' },
          { id: 'afc-ff4', name: 'Cheese Corn Nuggets', description: 'Crispy nuggets filled with melted cheese and corn', price: 150, qty: '1 Plate', image: '/cn.jpg' },
          { id: 'afc-ff5', name: 'Veg Roll ', description: '(3) pcs, Crispy vegetable spring rolls', price: 130, qty: '3 Pcs', image: '/vegroll.jpg' },
          { id: 'afc-ff6', name: 'Paneer Roll ', description: '(3) pcs, Spiced paneer stuffed crispy rolls', price: 185, qty: '3 Pcs', image: '/pannerroll.jpg' },
          { id: 'afc-ff7', name: 'Chicken Popcorn ', description: '(12) pcs, Bite-sized crispy fried chicken', price: 160, qty: '12 Pcs', image: '/cp.jpg' },
          { id: 'afc-ff8', name: 'Chicken Roll ', description: '(3) pcs, Savory minced chicken crispy rolls', price: 160, qty: '3 Pcs', image: '/chickenroll.jpg' },
        ],
      },
      {
        id: 'healthy-soup',
        label: 'Healthy Soup',
        items: [
          { id: 'afc-sp1', name: 'Veg Soup', description: 'Warm mixed vegetable clear soup', price: 60, qty: '1 Bowl', image: px('26582556')},
          { id: 'afc-sp2', name: 'Sweet Corn Soup', description: 'Creamy sweet corn soup', price: 80, qty: '1 Bowl', image: px('29631481') },
          { id: 'afc-sp3', name: 'Mushroom Soup', description: 'Rich and flavorful mushroom soup', price: 80, qty: '1 Bowl', image: px('13312318') },
          { id: 'afc-sp4', name: 'Chicken Soup', description: 'Hearty classic chicken soup', price: 90, qty: '1 Bowl', image: px('32655226') },
          { id: 'afc-sp5', name: 'Chicken Milagu Soup', description: 'Spicy black pepper chicken soup', price: 90, qty: '1 Bowl', image: px('40565116') },
        ],
      },
      {
        id: 'momos',
        label: 'Momos',
        items: [
          { id: 'afc-mm1', name: 'Veg Momos (Half)', description: 'Steamed vegetable dumplings', price: 150, qty: 'Half', image: '/friedvegmomos.jpeg' },
          { id: 'afc-mm2', name: 'Veg Momos (Full)', description: 'Steamed vegetable dumplings', price: 160, qty: 'Full', image: '/friedvegmomos.jpeg' },
          { id: 'afc-mm3', name: 'Paneer Momos (Half)', description: 'Soft dumplings stuffed with spiced paneer', price: 160, qty: 'Half', image: '/friedpannermomos.jpeg' },
          { id: 'afc-mm4', name: 'Paneer Momos (Full)', description: 'Soft dumplings stuffed with spiced paneer', price: 175, qty: 'Full', image: '/friedpannermomos.jpeg' },
          { id: 'afc-mm5', name: 'Corn Cheese Momos (Half)', description: 'Cheesy sweet corn stuffed momos', price: 175, qty: 'Half', image: '/cheesgravyvegmomos.jpeg' },
          { id: 'afc-mm6', name: 'Corn Cheese Momos (Full)', description: 'Cheesy sweet corn stuffed momos', price: 185, qty: 'Full', image: '/cheesgravyvegmomos.jpeg' },
          { id: 'afc-mm7', name: 'Chicken Momos (Half)', description: 'Juicy minced chicken dumplings', price: 160, qty: 'Half', image: '/friedchickenmomos.jpeg' },
          { id: 'afc-mm8', name: 'Chicken Momos (Full)', description: 'Juicy minced chicken dumplings', price: 175, qty: 'Full', image: '/friedchickenmomos.jpeg' },
          { id: 'afc-mm9', name: 'Peri Peri Momos (Half)', description: 'Spicy peri peri seasoned momos', price: 175, qty: 'Half', image: '/periperivegmomos.jpeg' },
          { id: 'afc-mm10', name: 'Peri Peri Momos (Full)', description: 'Spicy peri peri seasoned momos', price: 185, qty: 'Full', image: '/periperivegmomos.jpeg' },
        ],
      },
      {
        id: 'wraps',
        label: 'Wraps',
        items: [
          { id: 'afc-wr1', name: 'Egg Wrap', description: 'Tortilla wrap filled with spiced omelette and veggies', price: 150, qty: '1 Wrap', image: '/vegwrap.jpeg' },
          { id: 'afc-wr2', name: 'BBQ Chicken Wrap', description: 'Smoky BBQ chicken wrapped in soft tortilla', price: 195, qty: '1 Wrap', image: '/chickenwrap.jpeg' },
          { id: 'afc-wr3', name: 'Tandoori Chicken Wrap', description: 'Flavorful tandoori chicken wrap', price: 195, qty: '1 Wrap', image: '/paneerwrap.jpg' },
          { id: 'afc-wr4', name: 'Crispy Chicken Wrap', description: 'Crunchy fried chicken strips wrap with mayo', price: 195, qty: '1 Wrap', image: '/crispychickenwrap.jpeg' },
        ],
      },
      {
        id: 'burgers',
        label: 'Burger Varieties',
        items: [
          { id: 'afc-bg1', name: 'Veg Burger', description: 'Crispy vegetable patty burger with fresh veggies', price: 90, qty: '1 Pc', image: '/vegburger.jpg' },
          { id: 'afc-bg2', name: 'Paneer Burger', description: 'Spiced paneer patty burger', price: 130, qty: '1 Pc', image: px('34407507') },
          { id: 'afc-bg3', name: 'Veg Tower Burger', description: 'Double-layered loaded veg burger', price: 140, qty: '1 Pc', image: px('14709729') },
          { id: 'afc-bg4', name: 'Hot Masala Burger', description: 'Spicy masala chicken burger', price: 175, qty: '1 Pc', image: px('11299744') },
          { id: 'afc-bg5', name: 'Chicken Zinger Burger', description: 'Crunchy zinger chicken fillet burger', price: 150, qty: '1 Pc', image: px('41239966') },
          { id: 'afc-bg6', name: 'Zinger Pro Burger', description: 'Extra-loaded double zinger chicken burger', price: 195, qty: '1 Pc', image: px('41239974') },
          { id: 'afc-bg7', name: 'Chicken Tandoori Burger', description: 'Tandoori spiced chicken burger', price: 175, qty: '1 Pc', image: px('11299742') },
        ],
      },
      {
        id: 'sandwiches',
        label: 'Sandwich Varieties',
        items: [
          { id: 'afc-sw1', name: 'Travel Sandwich', description: 'Simple classic butter and veggie sandwich', price: 60, qty: '1 Pc', image: px('24796900') },
          { id: 'afc-sw2', name: 'Veg Sandwich', description: 'Grilled fresh vegetable sandwich', price: 105, qty: '1 Pc', image: px('35658543') },
          { id: 'afc-sw3', name: 'Mushroom Sandwich', description: 'Savory sautéed mushroom grilled sandwich', price: 130, qty: '1 Pc', image: px('33813612') },
          { id: 'afc-sw4', name: 'Paneer Sandwich', description: 'Spiced paneer tikka grilled sandwich', price: 140, qty: '1 Pc', image: px('29747752') },
          { id: 'afc-sw5', name: 'Corn Sandwich', description: 'Creamy sweet corn and cheese sandwich', price: 140, qty: '1 Pc', image: px('34452166') },
          { id: 'afc-sw6', name: 'Chicken Sandwich', description: 'Shredded chicken mayo grilled sandwich', price: 150, qty: '1 Pc', image: px('40175230') },
          { id: 'afc-sw7', name: 'Crispy Chicken Sandwich', description: 'Crunchy fried chicken sandwich', price: 175, qty: '1 Pc', image: px('8130750') },
          { id: 'afc-sw8', name: 'Club Sandwich', description: 'Triple-decker loaded chicken and egg sandwich', price: 210, qty: '1 Pc', image: px('19202829') },
        ],
      },
      {
        id: 'afc-fried-chicken',
        label: 'AFC Fried Chicken',
        items: [
          { id: 'afc-fc1', name: 'Chicken Fried Strips ', description: '(6) pcs, Crispy boneless chicken strips', price: 185, qty: '6 Pcs', image: px('27497770') },
          { id: 'afc-fc2', name: 'Chicken Fried Wings ', description: '(6) pcs, Crunchy seasoned chicken wings', price: 185, qty: '6 Pcs', image: '/cw.jpg' },
          { id: 'afc-fc3', name: 'Chicken Lollipop ', description: '(6) pcs, Crispy fried chicken lollipops', price: 290, qty: '6 Pcs', image: '/clp.jpg' },
          { id: 'afc-fc4', name: 'Chicken Fried Leg ', description: '(2) pcs, Golden crispy fried chicken drumsticks', price: 205, qty: '2 Pcs', image: px('11502306') },
          { id: 'afc-fc5', name: 'Chicken Fried Leg ', description: '(1) pcs, Golden crispy fried chicken drumstick', price: 105, qty: '1 Pc', image: px('11502306') },
          { id: 'afc-fc6', name: 'Chicken Fried Breast ', description: '(2) pcs, Juicy crispy fried chicken breast pieces', price: 195, qty: '2 Pcs', image: px('9872916') },
          { id: 'afc-fc7', name: 'AFC Special Hot Wings', description: 'Spicy signature hot wings', price: 185, qty: '1 Plate', image: px('27562875') },
          { id: 'afc-fc8', name: 'Crispy Chicken', description: 'Signature AFC crispy fried chicken', price: 210, qty: '1 Plate', image: px('33254639') },
        ],
      },
      {
        id: 'afc-meals',
        label: 'AFC Meals',
        items: [
          { id: 'afc-ml1', name: 'AFC Solo Meal', description: 'Leg - 1, Lollipop - 2, Wings - 3', price: 255, qty: '6 Pcs', image: px('10303259') },
          { id: 'afc-ml2', name: 'AFC Couple Meal', description: 'Leg - 1, Breast - 2, Lollipop - 2, Wings - 4', price: 460, qty: '9 Pcs', image: px('34834582') },
          { id: 'afc-ml3', name: 'AFC Family Meal', description: 'Leg - 2, Breast - 2, Lollipop - 4, Wings - 9', price: 690, qty: '17 Pcs', image: px('34834582') },
        ],
      },
      {
        id: 'pizza',
        label: 'Pizza Varieties',
        items: [
          { id: 'afc-pz1', name: 'Margherita Pizza (Small)', description: 'Classic mozzarella cheese and tomato pizza', price: 150, qty: 'Small', image: px('31596394') },
          { id: 'afc-pz2', name: 'Margherita Pizza (Medium)', description: 'Classic mozzarella cheese and tomato pizza', price: 185, qty: 'Medium', image: px('31596394') },
          { id: 'afc-pz3', name: 'Mushroom / Paneer Pizza (Small)', description: 'Loaded with mushroom, paneer, and cheese', price: 175, qty: 'Small', image: px('17403901') },
          { id: 'afc-pz4', name: 'Mushroom / Paneer Pizza (Medium)', description: 'Loaded with mushroom, paneer, and cheese', price: 230, qty: 'Medium', image: px('17403901') },
          { id: 'afc-pz5', name: 'Peri Peri Chicken Pizza (Small)', description: 'Spicy peri peri chicken chunks with cheese', price: 160, qty: 'Small', image: px('35940570') },
          { id: 'afc-pz6', name: 'Peri Peri Chicken Pizza (Medium)', description: 'Spicy peri peri chicken chunks with cheese', price: 230, qty: 'Medium', image: px('35940570') },
          { id: 'afc-pz7', name: 'White Sauce Chicken Pizza (Small)', description: 'Creamy white sauce chicken pizza', price: 205, qty: 'Small', image: px('38868614') },
          { id: 'afc-pz8', name: 'White Sauce Chicken Pizza (Medium)', description: 'Creamy white sauce chicken pizza', price: 275, qty: 'Medium', image: px('38868614') },
          { id: 'afc-pz9', name: 'Tandoori Chicken Pizza (Small)', description: 'Smoky tandoori chicken toppings with cheese', price: 205, qty: 'Small', image: px('19786235') },
          { id: 'afc-pz10', name: 'Tandoori Chicken Pizza (Medium)', description: 'Smoky tandoori chicken toppings with cheese', price: 265, qty: 'Medium', image: px('19786235') },
          { id: 'afc-pz11', name: 'Crispy Chicken Pizza (Small)', description: 'Crunchy fried chicken pieces on cheesy pizza', price: 205, qty: 'Small', image: px('5639547') },
          { id: 'afc-pz12', name: 'Crispy Chicken Pizza (Medium)', description: 'Crunchy fried chicken pieces on cheesy pizza', price: 275, qty: 'Medium', image: px('5639547') },
        ],
      },
      {
        id: 'maggi-pasta',
        label: 'Maggi & Pasta',
        items: [
          { id: 'afc-mg1', name: 'Plain Maggi', description: 'Classic hot masala Maggi noodles', price: 60, qty: '1 Plate', image: px('31109619') },
          { id: 'afc-mg2', name: 'Veg Maggi', description: 'Maggi cooked with fresh garden vegetables', price: 80, qty: '1 Plate', image: px('4635600') },
          { id: 'afc-mg3', name: 'Special Egg Maggi', description: 'Scrambled egg masala Maggi', price: 90, qty: '1 Plate', image: px('37165674') },
          { id: 'afc-mg4', name: 'Mushroom Maggi', description: 'Flavorful mushroom masala Maggi', price: 105, qty: '1 Plate', image: px('40262812') },
          { id: 'afc-mg5', name: 'Butter Maggi', description: 'Rich creamy butter-tossed Maggi', price: 80, qty: '1 Plate', image: px('33911269') },
          { id: 'afc-mg6', name: 'Fried Chicken Maggi', description: 'Topped with crispy fried chicken chunks', price: 140, qty: '1 Plate', image: px('8983416') },
          { id: 'afc-mg7', name: 'Peri Peri Chicken Maggi', description: 'Spicy peri peri chicken Maggi', price: 115, qty: '1 Plate', image: px('35774531') },
          { id: 'afc-ps1', name: 'White Sauce Pasta', description: 'Creamy cheesy white sauce penne pasta', price: 195, qty: '1 Plate', image: px('1438672') },
          { id: 'afc-ps2', name: 'Red Sauce Pasta', description: 'Tangy spiced tomato arrabbiata penne pasta', price: 205, qty: '1 Plate', image: px('39551172') },
        ],
      },
      {
        id: 'rice-noodles',
        label: 'Rice & Noodles',
        items: [
          { id: 'afc-rn1', name: 'Egg Fried Rice', description: 'Wok-tossed egg fried rice', price: 115, qty: '1 Plate', image: px('28503586') },
          { id: 'afc-rn2', name: 'Chicken Fried Rice', description: 'Classic chicken fried rice', price: 140, qty: '1 Plate', image: 'chickenfriedrice.jpg' },
          { id: 'afc-rn3', name: 'Fried Chicken Rice', description: 'Fried rice topped with crispy fried chicken', price: 160, qty: '1 Plate', image: px('14709739') },
          { id: 'afc-rn4', name: 'Egg Noodles', description: 'Stir-fried egg noodles', price: 115, qty: '1 Plate', image: px('37165674') },
          { id: 'afc-rn5', name: 'Chicken Noodles', description: 'Classic chicken stir-fried noodles', price: 140, qty: '1 Plate', image: px('8983416') },
          { id: 'afc-rn6', name: 'Fried Chicken Noodles', description: 'Noodles topped with crispy fried chicken', price: 160, qty: '1 Plate', image: px('28460868') },
        ],
      },
      {
        id: 'shawarma',
        label: 'Shawarma Roll',
        items: [
          { id: 'afc-sh1', name: 'Peri Peri Chicken Shawarma', description: 'Spicy peri peri chicken shawarma roll', price: 140, qty: '1 Roll', image: px('40262789') },
          { id: 'afc-sh2', name: 'BBQ Chicken Shawarma', description: 'Smoky BBQ flavored chicken shawarma roll', price: 150, qty: '1 Roll', image: px('37322775') },
          { id: 'afc-sh3', name: 'Tandoori Chicken Shawarma', description: 'Tandoori spiced chicken shawarma roll', price: 175, qty: '1 Roll', image: px('9980749') },
        ],
      },
      {
        id: 'waffles-desserts',
        label: 'Waffles & Desserts',
        items: [
          { id: 'afc-wf1', name: 'Belgium Chocolate Waffle', description: 'Crispy waffle drizzled with rich Belgian chocolate', price: 115, qty: '1 Pc', image: px('36999588') },
          { id: 'afc-wf2', name: 'Milk Chocolate Waffle', description: 'Sweet milk chocolate waffle', price: 115, qty: '1 Pc', image: px('20200304') },
          { id: 'afc-wf3', name: 'Butter Scotch Waffle', description: 'Crunchy butterscotch flavored waffle', price: 115, qty: '1 Pc', image: px('34390602')},
          { id: 'afc-ds1', name: 'Fruit Falooda', description: 'Chilled rose milk falooda with fruits and ice cream', price: 195, qty: '1 Glass', image: px('18646641') },
          { id: 'afc-ds2', name: 'Dry Fruit Falooda', description: 'Rich falooda loaded with assorted dry fruits', price: 230, qty: '1 Glass', image: px('13670951')},
          { id: 'afc-ds3', name: 'Brownie Cake', description: 'Warm fudgy chocolate brownie', price: 60, qty: '1 Pc', image: px('13072133') },
          { id: 'afc-ds4', name: 'Brownie with Icecream', description: 'Warm chocolate brownie topped with vanilla ice cream', price: 115, qty: '1 Plate', image: px('7491900') },
          { id: 'afc-ds5', name: 'One Scoop Icecreams', description: 'Choice of chilled ice cream scoop', price: 60, qty: '1 Scoop', image: px('28735384') },
        ],
      },
      {
        id: 'juice-shakes',
        label: 'Juice & Shakes',
        items: [
          { id: 'afc-js1', name: 'Lime Juice', description: 'Refreshing fresh lime juice', price: 35, qty: '1 Glass', image: '/freshlime.jpg' },
          { id: 'afc-js2', name: 'Lime Soda', description: 'Chilled fizzy lime soda', price: 45, qty: '1 Glass', image: '/limesoda.png' },
          { id: 'afc-js3', name: 'Lime Mint Cooler', description: 'Cool mint and fresh lime refresher', price: 60, qty: '1 Glass', image: '/mintlime.png' },
          { id: 'afc-js4', name: 'Lime Mojito', description: 'Classic virgin lime mint mojito', price: 115, qty: '1 Glass', image: '/mintmojito.jpg' },
          { id: 'afc-js5', name: 'Blue Mojito', description: 'Refreshing blue curacao mocktail', price: 140, qty: '1 Glass', image: '/bluberrymojito.jpg' },
          { id: 'afc-js6', name: 'Nannari Sarbath', description: 'Traditional cooling nannari herbal drink', price: 60, qty: '1 Glass', image: px('32334432') },
          { id: 'afc-js7', name: 'Milk Shake', description: 'Thick creamy chilled milkshake', price: 140, qty: '1 Glass', image: px('34711204') },
        ],
      },
      {
        id: 'combo-offers',
        label: 'Combo Offers',
        items: [
          { id: 'afc-cb1', name: 'Veg Pizza Combo', description: 'Veg pizza served with fries and drink', price: 195, qty: '1 Combo', image: px('5280971') },
          { id: 'afc-cb2', name: 'Chicken Pizza Combo', description: 'Chicken pizza served with fries and drink', price: 275, qty: '1 Combo', image: px('29418865') },
          { id: 'afc-cb3', name: 'Veg Burger Combo', description: 'Veg burger served with fries and drink', price: 210, qty: '1 Combo', image: px('14773001') },
          { id: 'afc-cb4', name: 'Chick Burger Combo', description: 'Chicken burger served with fries and drink', price: 255, qty: '1 Combo', image: px('20003199') },
        ],
      },
    ],
  },

  
  // ============ MEAT SHOPS ============
  {
    id: 'BISMILLAH CHICKEN ANAIMALAI-SHOP',
    categoryType: 'meat',
    name: 'Bismillah Chicken Shop',
    tagline: 'Premium Meat Shop',
    address: 'Pollachi Main Road ,Oxford School opposite ,Anaimalai',
    rating: 4.6,
    coverImage: '/Bismillah-Logo.png',
    deliveryNote: 'Fresh meat delivered within 30 min ',
    categories: [
      {
        id: 'chicken',
        label: 'Chicken',
        items: [
          { id: 'fm-c1', name: 'Chicken With Bone', description: 'With bone, Any Time Order, qty:1kg', price: 270, qty: '1 kg / 1/2 kg (150)', image: '/chickenwithbone.png' },
          { id: 'fm-c2', name: 'Chicken Boneless', description: 'Any Time Order, qty:1kg', price: 420, qty: '1 Kg', image: '/boneless.png' },
          { id: 'fm-c3', name: 'Chicken legpices', description: 'Must order One Day Before, qty:1kg', price: 300, qty: '1 Kg', image: '/legpcs.png' },
          { id: 'fm-c4', name: 'Chicken Lolipap', description: 'Must order one Day Before, qty:1kg', price: 300, qty: '1 Kg', image: '/lolipap.png' },
          { id: 'fm-c5', name: 'Chicken Wings', description: 'Must order one Day Before, qty:1kg', price: 300, qty: '1 Kg', image: '/wings.png' },
          { id: 'fm-c6', name: 'Chicken Liver', description: 'Any Time Order, qty:1kg', price: 150, qty: '1 Kg', image: '/liver.png' },
          { id: 'fm-c7', name: 'Naattukkoali Chicken', description: 'Live, Any Time Order, qty:1kg', price: 420, qty: '1 Kg', image: '/nadukkoli.png'},
        ],
      },
      
      {
        id: 'seafood',
        label: 'Seafood',
        items: [
          { id: 'fm-s1', name: 'Cutla Fish', description: 'Any Time Order, cleaned and packed, qty:1kg', price: 240, qty: '1 Kg', image: '/katla.jpg' },
          { id: 'fm-s2', name: 'Roku Fish', description: 'Any Time Order, cleaned and Packed, qty:1kg', price: 240, qty: '1 Kg', image: '/rogu.jpeg' },
          { id: 'fm-s3', name: 'Paarai Fish', description: 'Any Time Order, cleaned and Packed, qty:1kg', price: 220, qty: '1 Kg', image: '/para.jpg' },
        ],
      },
    ],
  },
  {
    id: 'BISMI MUTTON STALL ANAIMALAI-SHOP',
    categoryType: 'meat',
    name: 'Bismi Mutton Stall Shop',
    tagline: 'Premium Meat Shop',
    address: 'Pollachi Main Road ,Nellukutthiparai ,Anaimalai',
    rating: 4.6,
    coverImage: '/Bismi Mutton Stall-Logo.png',
    deliveryNote: 'Fresh meat delivered within 30 min ',
    categories: [
      {
        id: 'Mutton',
        label: 'Mutton',
        items: [
          { id: 'fm-c1', name: 'Mutton With Bone', description: 'With bone, Any Time Order, qty:1kg', price: 900, qty: '1 kg', image: '/muttonwithbone.png' },
          { id: 'fm-c2', name: 'Mutton With Bone', description: 'With bone, Any Time Order, qty:1/2 kg', price: 450, qty: '1/2 kg', image: '/muttonwithbone.png' },
          { id: 'fm-c3', name: 'Mutton Boneless', description: 'Any Time Order, qty:1kg', price: 1300, qty: '1 Kg', image: '/Muttonboneless.png' },
          { id: 'fm-c4', name: 'Mutton Boneless', description: 'Any Time Order, qty:1/2 kg', price: 650, qty: '1/2 Kg', image: '/Muttonboneless.png' },
          { id: 'fm-c5', name: 'Mutton Intestine', description: 'Any Time Order, qty:1kg', price: 700, qty: '1 Kg', image: '/muttonintestine.png' },
          { id: 'fm-c6', name: 'Mutton Intestine', description: 'Any Time Order, qty:1/2 kg', price: 350, qty: '1/2 Kg', image: '/muttonintestine.png' },
          { id: 'fm-c7', name: 'Mutton Liver', description: 'Any Time Order, qty:1kg', price: 1300, qty: '1 Kg', image: '/muttonliver.png' },
          { id: 'fm-c8', name: 'Mutton Liver', description: 'Any Time Order, qty:1/2 kg', price: 650, qty: '1/2 Kg', image: '/muttonliver.png' },
        ],
      },
      
    ],
  }, 
  
];

export function getShopsByCategory(type: ShopCategoryType): Shop[] {
  return SHOPS.filter((s) => s.categoryType === type);
}

export function getShopById(id: string): Shop | undefined {
  return SHOPS.find((s) => s.id === id);
}

export function getShopName(id: string): string {
  const shop = SHOPS.find((s) => s.id === id);
  return shop?.name ?? id;
}
