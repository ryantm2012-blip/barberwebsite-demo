import { Service, GalleryItem, Testimonial, Feature } from './types';

// Import our generated assets
import heroBarberShop from './assets/images/hero_barber_shop_1782038544446.jpg';
import haircutSkinFade from './assets/images/haircut_skin_fade_1782038558701.jpg';
import hotTowelShave from './assets/images/hot_towel_shave_1782038574320.jpg';
import barberInterior from './assets/images/barber_interior_1782038586065.jpg';

// New specialized premium assets
import classicHaircutImg from './assets/images/classic_haircut_1782039461863.jpg';
import taperFadeImg from './assets/images/taper_fade_1782039478969.jpg';
import buzzCutImg from './assets/images/buzz_cut_1782039494611.jpg';
import crewCutImg from './assets/images/crew_cut_1782039510679.jpg';
import scissorCutImg from './assets/images/scissor_cut_1782039527725.jpg';
import kidsHaircutImg from './assets/images/kids_haircut_1782039544410.jpg';
import seniorHaircutImg from './assets/images/senior_haircut_1782039559948.jpg';
import beardShapingImg from './assets/images/beard_shaping_1782039577572.jpg';
import hairWashImg from './assets/images/hair_wash_1782039596593.jpg';
import beardTrimImg from './assets/images/beard_trim_1782039618306.jpg';
import haircutBeardPackageImg from './assets/images/haircut_beard_package_1782039634921.jpg';

export const IMAGES = {
  hero: heroBarberShop,
  fade: haircutSkinFade,
  shave: hotTowelShave,
  interior: barberInterior,
  classic: classicHaircutImg,
  taper: taperFadeImg,
  buzz: buzzCutImg,
  crew: crewCutImg,
  scissor: scissorCutImg,
  kids: kidsHaircutImg,
  senior: seniorHaircutImg,
  beardShaping: beardShapingImg,
  hairWash: hairWashImg,
  beardTrim: beardTrimImg,
  packageCombo: haircutBeardPackageImg,
};

export const SERVICES: Service[] = [
  {
    id: 'classic-haircut',
    name: 'Classic Haircut',
    price: 180,
    duration: '30 min',
    category: 'hair',
    description: 'Precision scissor and clipper cut tailored to your head shape. Includes premium styling, hot lather neck shave, and hot towel finish.',
    image: classicHaircutImg
  },
  {
    id: 'skin-fade',
    name: 'Skin Fade',
    price: 220,
    duration: '45 min',
    category: 'hair',
    description: 'An ultra-sharp modern fade blended meticulously down to the skin. Hand-crafted with precision outline and dynamic styling.',
    image: haircutSkinFade
  },
  {
    id: 'taper-fade',
    name: 'Taper Fade',
    price: 200,
    duration: '40 min',
    category: 'hair',
    description: 'A clean and subtle sideburn and neckline fade. Blends flawlessly, maintaining a full profile while delivering crisp edges.',
    image: taperFadeImg
  },
  {
    id: 'buzz-cut',
    name: 'Buzz Cut',
    price: 120,
    duration: '20 min',
    category: 'hair',
    description: 'Uniform, clean clipper cut matching your head outline. Finished with precise razor line work and a hot lather neck refresh.',
    image: buzzCutImg
  },
  {
    id: 'crew-cut',
    name: 'Crew Cut',
    price: 160,
    duration: '30 min',
    category: 'hair',
    description: 'Traditional athletic finish, short neat top with perfectly faded sides. Framed by symmetrical trimmer styling.',
    image: crewCutImg
  },
  {
    id: 'scissor-cut',
    name: 'Scissor Cut',
    price: 200,
    duration: '45 min',
    category: 'hair',
    description: '100% custom scissor-sculpted haircut for distinguished texture, natural movement, and custom layers.',
    image: scissorCutImg
  },
  {
    id: 'kids-haircut',
    name: 'Kids Haircut',
    price: 130,
    duration: '25 min',
    category: 'hair',
    description: 'Premium kids haircut (under 12 years) by highly patient senior stylists. Gentle styling, clean edges, and absolute comfort.',
    image: kidsHaircutImg
  },
  {
    id: 'senior-haircut',
    name: 'Senior Haircut',
    price: 120,
    duration: '35 min',
    category: 'hair',
    description: 'Tailored classic grooming for distinguished gentlemen over 60. Attentive cut, ear/eyebrow trim, and soft scalp massage.',
    image: seniorHaircutImg
  },
  {
    id: 'beard-trim',
    name: 'Beard Trim',
    price: 90,
    duration: '20 min',
    category: 'beard',
    description: 'Symmetry restoration. Custom clipper length debulking, styled with professional nourishing scent-infused beard balm.',
    image: beardTrimImg
  },
  {
    id: 'beard-shaping',
    name: 'Beard Shaping',
    price: 120,
    duration: '30 min',
    category: 'beard',
    description: 'Symmetrical contour lining. Includes hot-towel steam prep, straight-razor cheek line sculpting, and organic cedarwood hydration.',
    image: beardShapingImg
  },
  {
    id: 'hot-towel-shave',
    name: 'Hot Towel Shave',
    price: 150,
    duration: '40 min',
    category: 'beard',
    description: 'The ultimate masculine ritual. Double hot-towel steam, rich lather massage, flawless straight-razor cut, and icy cold-stone finish.',
    image: hotTowelShave
  },
  {
    id: 'hair-wash-style',
    name: 'Hair Wash & Style',
    price: 80,
    duration: '15 min',
    category: 'hair',
    description: 'Invigorating organic tea tree oil shampoo, stimulating crown massage, conditioning rinse, and high-volume blow-dry finish.',
    image: hairWashImg
  },
  {
    id: 'haircut-beard-package',
    name: 'Haircut + Beard Package',
    price: 280,
    duration: '60 min',
    category: 'package',
    description: 'Our most-requested combination. Precision haircut of your choice merged with custom beard shaping, completed with luxury conditioning.',
    image: haircutBeardPackageImg
  },
  {
    id: 'premium-grooming-package',
    name: 'Premium Grooming Package',
    price: 380,
    duration: '90 min',
    category: 'package',
    description: 'The definitive UrbanTrim experience. Custom cut, sharp fade or classic style, full straight-razor hot-towel beard shave, and tea tree wash.',
    image: barberInterior
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Skin Fade Sharp Finish',
    category: 'fades',
    imageUrl: haircutSkinFade,
    photographer: 'UrbanTrim Studio'
  },
  {
    id: 'gal-2',
    title: 'Precision Taper & Beard Lining',
    category: 'fades',
    imageUrl: taperFadeImg,
    photographer: 'UrbanTrim Studio'
  },
  {
    id: 'gal-3',
    title: 'Straight-Razor Beard Sculpting',
    category: 'beard',
    imageUrl: beardShapingImg,
    photographer: 'UrbanTrim Studio'
  },
  {
    id: 'gal-4',
    title: 'Classic Pommer Comb Side-Part',
    category: 'styles',
    imageUrl: classicHaircutImg,
    photographer: 'UrbanTrim Studio'
  },
  {
    id: 'gal-5',
    title: 'Warm Leather Styling Bay',
    category: 'interior',
    imageUrl: barberInterior,
    photographer: 'UrbanTrim Studio'
  },
  {
    id: 'gal-6',
    title: 'Traditional Hot Towel Infusion',
    category: 'interior',
    imageUrl: hotTowelShave,
    photographer: 'UrbanTrim Studio'
  },
  {
    id: 'gal-7',
    title: 'Modern Buzz Cut Fade',
    category: 'styles',
    imageUrl: buzzCutImg,
    photographer: 'UrbanTrim Studio'
  },
  {
    id: 'gal-8',
    title: 'Dapper Crew Cut Symmetry',
    category: 'styles',
    imageUrl: crewCutImg,
    photographer: 'UrbanTrim Studio'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Michael D.',
    rating: 5,
    comment: "Best fade I've ever had in Cape Town. Professional service, amazing atmosphere, and great attention to detail. UrbanTrim is my new permanent spot.",
    role: 'Loyal Client since 2024',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150'
  },
  {
    id: 't-2',
    name: 'Jason M.',
    rating: 5,
    comment: "Excellent atmosphere and master craftsmanship. The hot towel shave was an absolute spiritual experience. Perfect attention to the outline.",
    role: 'Frequent Patron',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150'
  },
  {
    id: 't-3',
    name: 'Daniel K.',
    rating: 5,
    comment: "Highly recommend the Premium Grooming package. It is pure affordable luxury. They take their work seriously and make you feel like royalty.",
    role: 'Weekly Regular',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150'
  }
];

export const FEATURES: Feature[] = [
  {
    id: 'f-1',
    title: 'Experienced Barbers',
    description: 'Our award-winning stylists specialize in classical trims and modern skin fades tailored exactly to you.',
    iconName: 'Award'
  },
  {
    id: 'f-2',
    title: 'Premium Products',
    description: 'We use premium imported waxes, pomades, beard oils, and organic hot shaving cream formulations.',
    iconName: 'Crown'
  },
  {
    id: 'f-3',
    title: 'Modern Techniques',
    description: 'Merging vintage blade mastery with cutting-edge line art, point cutting, and texture blending.',
    iconName: 'Scissors'
  },
  {
    id: 'f-4',
    title: 'Relaxing Atmosphere',
    description: 'Enjoy craft beer, double-distilled Cape brandy, or rich espresso in our dark-leather social lounge.',
    iconName: 'Coffee'
  },
  {
    id: 'f-5',
    title: 'Online Booking',
    description: 'Instant service reservations with real-time slot synchronization. Zero phone tag, maximum comfort.',
    iconName: 'CalendarRange'
  },
  {
    id: 'f-6',
    title: 'Affordable Luxury',
    description: 'Uncompromising high-end quality paired with Cape Town’s most competitive professional pricing tiers.',
    iconName: 'Sparkles'
  }
];
