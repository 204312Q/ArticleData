import type { BenefitIconName } from './benefits-icons';

import { paths } from 'src/routes/paths';

// ----------------------------------------------------------------------

export type BenefitDish = {
  name: string;
  description: string;
  image: string;
};

export type BenefitIngredient = {
  name: string;
  image?: string;
  description?: string;
};

export type BenefitArticle = {
  label: string;
  href: string;
};

export type BenefitCategory = {
  id: string;
  title: string;
  icon: BenefitIconName;
  summary: string;
  ingredients: BenefitIngredient[];
  dishes: BenefitDish[];
  articles: BenefitArticle[];
};

const article = (slug: string, label: string): BenefitArticle => ({
  label,
  href: paths.post.details(slug),
});

const ingredient = (name: string, file: string, description?: string): BenefitIngredient => ({
  name,
  image: `/dishes/Benefits/${file}.png`,
  ...(description ? { description } : {}),
});

const DISH_DIR = '/dishes/OneDrive_3_9-24-2026';

export const benefitCategories: BenefitCategory[] = [
  {
    id: 'supporting-digestion',
    title: 'Supporting Digestion',
    icon: 'digestive',
    summary: 'A traditional approach to supporting digestion and the processing of nourishment.',
    ingredients: [
      ingredient('Chinese yam (山药)', 'Chinese Yam'),
      ingredient('Lotus seeds (莲子)', 'Lotus seeds'),
      ingredient('Dried tangerine peel (陈皮)', 'Dried tangerine peel'),
    ],
    dishes: [
      {
        name: 'Chinese Yam Carrot Chicken Soup (山药红萝卜鸡汤)',
        description: 'A chicken soup prepared with Chinese yam and carrot.',
        image: '/dishes/OneDrive_1_9-24-2026/IMG_0170_Chicken Soup.jpg',
      },
      {
        name: 'Double Boiled Lotus Root, Peanut & Dried Tangerine Peel Pork Rib Soup (莲藕花生排骨汤)',
        description: 'A double-boiled pork rib soup with lotus root, peanuts and dried tangerine peel.',
        image: `${DISH_DIR}/He Shou Wu Pork Rib Soup.jpg`,
      },
    ],
    articles: [
      article('why-we-add-alchmey-fibre-for-rice-to-our-fragrant-white-rice', 'Why do we add Alchemy Fibre™ for Rice to our Fragrant White Rice?'),
      article('revitalise-your-body-with-28-days-of-confinement-soup', 'Revitalise Your Body with 28 Days of Confinement Soup'),
    ],
  },
  {
    id: 'traditional-warming-nourishment',
    title: 'Traditional Warming Nourishment',
    icon: 'warming',
    summary: 'A traditional approach to warming the digestive centre and addressing TCM Cold patterns.',
    ingredients: [
      ingredient('Ginger (姜)', 'Fresh Ginger Root with Sliced Pieces'),
      ingredient('Peppercorn (胡椒)', 'peppercorn'),
      ingredient('Garlic (蒜)', 'garlic'),
    ],
    dishes: [
      {
        name: 'Steamed Royal Chicken with Ginger Garlic Sauce (姜蒜蒸豪宫鸡腿)',
        description: 'Steamed chicken served with ginger and garlic sauce.',
        image: `${DISH_DIR}/Baked Herbal Chicken.jpg`,
      },
      {
        name: 'Pig’s Trotter with Ginger, Vinegar and Egg (猪脚醋)',
        description: 'Pig’s trotter prepared with ginger, vinegar and egg; peppercorn is associated with traditional warming nourishment.',
        image: '/dishes/OneDrive_4_9-24-2026/Pigs_Trotter_with_Fish_Soup.jpg',
      },
    ],
    articles: [
      article('benefits-of-red-dates-tea-for-confinement-mothers', 'What Are The Benefits of Red Dates Tea for Confinement Mothers'),
      article('what-is-the-benefit-of-pig-trotter', 'What is the Benefit of Pig Trotter'),
    ],
  },
  {
    id: 'moving-blood-and-resolving-stasis',
    title: 'Moving Blood and Resolving Stasis',
    icon: 'circulation',
    summary: 'A traditional approach to moving Blood and addressing what TCM describes as stasis.',
    ingredients: [
      ingredient('Chuan Xiong (川芎)', 'Chuan Xiong', 'Traditionally moves Qi and Blood.'),
      ingredient('Turmeric (姜黄)', 'turmeric', 'Traditionally associated with moving Blood and Qi.'),
      ingredient('Dang Gui (当归)', 'Dang Gui', 'Traditionally nourishes and moves Blood; confirm its presence in your herbal blends.'),
    ],
    dishes: [
      {
        name: 'Sheng Yu Fillet with Herbal Chuan Xiong Sauce (川芎药材炒生鱼片)',
        description: 'Day 22, lunch. Explicitly names Chuan Xiong.',
        image: '/dishes/OneDrive_2_9-24-2026/Sheng Yu Fillet with Spring Onion and Giner.png',
      },
      {
        name: 'Stir Fried Lady Finger with Turmeric and Egg (黄姜炒秋葵与蛋)',
        description: 'Day 23, dinner. Explicitly contains turmeric.',
        image: '/dishes/OneDrive_2_9-24-2026/Veggie.jpg',
      },
    ],
    articles: [
      article('exploring-the-role-of-tcm-in-confinement', 'Exploring the Role of TCM (Traditional Chinese Medicine) in Confinement'),
    ],
  },
  {
    id: 'replenishing-qi',
    title: 'Replenishing Qi',
    icon: 'qi',
    summary: 'A traditional approach to replenishing vitality after childbirth.',
    ingredients: [
      ingredient('Huang Qi (黄芪)', 'Huang Qi'),
      ingredient('Dang Shen (党参)', 'Dang Shen'),
      ingredient('Ginseng (人参)', 'Ginseng Roots and Sliced Discs'),
    ],
    dishes: [
      {
        name: 'Huang Qi Dang Shen Chicken Soup (黄芪党参鸡汤)',
        description: 'A chicken soup featuring Huang Qi and Dang Shen, inspired by traditional TCM food practices.',
        image: '/dishes/OneDrive_4_9-24-2026/Golden Huang Qi Dang Shen Chicken Soup.png',
      },
      {
        name: 'Ginseng Barramundi Fillet Soup (人参鱼片汤)',
        description: 'A fish soup pairing barramundi with ginseng in a traditional nourishing dish.',
        image: '/dishes/OneDrive_4_9-24-2026/Fish Soup.jpg',
      },
    ],
    articles: [
      article('exploring-the-role-of-tcm-in-confinement', 'Exploring the Role of TCM (Traditional Chinese Medicine) in Confinement'),
      article('5-tasty-chinese-confinement-meals-to-boost-your-energy', '5 Tasty Chinese Confinement Meals to Boost Your Energy'),
    ],
  },
  {
    id: 'nourishing-blood',
    title: 'Nourishing Blood',
    icon: 'blood',
    summary: 'A traditional approach to nourishing Blood after childbirth.',
    ingredients: [
      ingredient('Dang Gui (当归)', 'Dang Gui'),
      ingredient('Shu Di Huang (熟地黄)', 'Shu Di Huang'),
      ingredient('Bai Shao (白芍)', 'Bai Shao'),
    ],
    dishes: [
      {
        name: 'Four Herbs Snow Fungus Chicken Soup (四物银耳鸡汤)',
        description: 'The Chinese name identifies Si Wu. The recipe’s classical formula has not been verified.',
        image: '/dishes/OneDrive_1_9-24-2026/Snow Fungus.png',
      },
      {
        name: 'Double Strength Ba Zhen Black Chicken Soup (双倍上品八珍黑鸡汤)',
        description: 'Classical Ba Zhen traditionally includes all three herbs; the kitchen recipe has not been verified.',
        image: '/dishes/OneDrive_4_9-24-2026/double_strength_ba_zhen_black_chicken_soup.jpg',
      },
    ],
    articles: [
      article('5-tasty-chinese-confinement-meals-to-boost-your-energy', '5 Tasty Chinese Confinement Meals to Boost Your Energy'),
      article('benefits-of-red-dates-tea-for-confinement-mothers', 'What Are The Benefits of Red Dates Tea for Confinement Mothers'),
    ],
  },
  {
    id: 'breastfeeding-nourishment',
    title: 'Breastfeeding Nourishment',
    icon: 'breastfeeding',
    summary: 'Traditional dietary nourishment during breastfeeding, without a guaranteed effect on milk supply.',
    ingredients: [
      ingredient('Papaya (木瓜)', 'Vibrant Papaya with Glossy Seeds'),
      ingredient('Fish (鱼)', 'Raw Fish Fillets on White', 'Appears with papaya in traditional breastfeeding soups.'),
      ingredient('Peanuts (花生)', 'peanuts', 'Appears in traditional breastfeeding soups, including peanut and pork trotter preparations.'),
    ],
    dishes: [
      {
        name: 'Milk Boosting Fish and Papaya Soup (木瓜鱼汤)',
        description: 'Day 2, lunch; also appears on other days. Explicitly contains fish and papaya; the dish title is reproduced from the menu.',
        image: '/dishes/OneDrive_4_9-24-2026/Papaya Fish Soup.jpg',
      },
      {
        name: 'Double Boiled Lotus Root, Peanut & Dried Tangerine Peel Pork Rib Soup (莲藕花生排骨汤)',
        description: 'Day 17, dinner. Explicitly contains peanuts.',
        image: `${DISH_DIR}/He Shou Wu Pork Rib Soup.jpg`,
      },
    ],
    articles: [
      article('why-papaya-fish-soup-is-good-for-confinement-mothers', 'Why Papaya Fish Soup Is Good For Confinement Mothers'),
      article('how-to-produce-more-breastmilk', 'How to Produce More Breastmilk'),
    ],
  },
];


