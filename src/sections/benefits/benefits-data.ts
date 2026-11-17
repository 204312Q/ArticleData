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

const ingredient = (name: string, file: string): BenefitIngredient => ({
  name,
  image: `/dishes/Benefits/${file}.png`,
});

const DISH_DIR = '/dishes/OneDrive_3_9-24-2026';

export const benefitCategories: BenefitCategory[] = [
  {
    id: 'daily-energy',
    title: 'Supporting Digestion',
    icon: 'digestive',
    summary: 'A traditional approach to supporting digestion and the processing of nourishment.',
    ingredients: [
      { name: 'Chinese yam (山药)' },
      { name: 'Lotus seeds (莲子)' },
      { name: 'Dried tangerine peel (陈皮)' },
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
    id: 'digestive-wellbeing',
    title: 'Traditional Warming Nourishment',
    icon: 'warming',
    summary: 'A traditional approach to warming the digestive centre and addressing TCM Cold patterns.',
    ingredients: [
      ingredient('Ginger (姜)', 'Fresh Ginger Root with Sliced Pieces'),
      { name: 'Peppercorn (胡椒)' },
      { name: 'Garlic (蒜)' },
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
        image: `${DISH_DIR}/Pigs_Trotter_with_Ginger_Vinegar_and_Egg.jpg`,
      },
    ],
    articles: [
      article('benefits-of-red-dates-tea-for-confinement-mothers', 'What Are The Benefits of Red Dates Tea for Confinement Mothers'),
      article('what-is-the-benefit-of-pig-trotter', 'What is the Benefit of Pig Trotter'),
    ],
  },
  {
    id: 'soups-hydration',
    title: 'Soups & Hydration',
    icon: 'soups',
    summary: 'Nourishing soups and hydrating drinks to keep you well-nourished.',
    ingredients: [
      ingredient('Red dates', 'Glossy Red Jujubes with Cut Half'),
      ingredient('Cordyceps', 'Golden Cordyceps Fungi Pile'),
      ingredient('Black chicken', 'Raw Black Silkie Chicken Close-Up'),
    ],
    dishes: [
      {
        name: 'Nourishing & Beautifying Black Chicken Soup',
        description: 'A slow-simmered black chicken soup with traditional ingredients.',
        image: `${DISH_DIR}/Nourishing_and_Beautifying_Black_Chicken_Soup.jpg`,
      },
      {
        name: 'Red Date Tea',
        description: 'A warm, lightly sweet tea to sip throughout the day.',
        image: `${DISH_DIR}/Red Date Tea.jpg`,
      },
    ],
    articles: [
      article('revitalise-your-body-with-28-days-of-confinement-soup', 'Revitalise Your Body with 28 Days of Confinement Soup'),
      article('benefits-of-red-dates-tea-for-confinement-mothers', 'What Are The Benefits of Red Dates Tea for Confinement Mothers'),
      article('how-much-dom-to-drink-during-confinement', 'How Much DOM to Drink During Confinement'),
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
        image: '/dishes/OneDrive_2_9-24-2026/GinsengChicken.jpg',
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
      { name: 'Dang Gui (当归)' },
      { name: 'Shu Di Huang (熟地黄)' },
      { name: 'Bai Shao (白芍)' },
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
        image: `${DISH_DIR}/Nourishing_and_Beautifying_Black_Chicken_Soup.jpg`,
      },
    ],
    articles: [
      article('5-tasty-chinese-confinement-meals-to-boost-your-energy', '5 Tasty Chinese Confinement Meals to Boost Your Energy'),
      article('benefits-of-red-dates-tea-for-confinement-mothers', 'What Are The Benefits of Red Dates Tea for Confinement Mothers'),
    ],
  },
  {
    id: 'traditional',
    title: 'Traditional Confinement Nourishment',
    icon: 'traditional',
    summary: 'Time-honoured ingredients and dishes inspired by traditional confinement practices.',
    ingredients: [
      ingredient('Ginseng', 'Ginseng Roots and Sliced Discs'),
      ingredient('He shou wu', 'He Shou Wu Root Slices'),
      ingredient('Sesame oil', 'Sesame Oil and Seeds Still Life'),
    ],
    dishes: [
      {
        name: 'He Shou Wu Pork Rib Soup',
        description: 'A traditional herbal soup prepared the classic way.',
        image: `${DISH_DIR}/He Shou Wu Pork Rib Soup.jpg`,
      },
      {
        name: 'Immunity Boosting Cordyceps Militaris Chicken Soup',
        description: 'Chicken soup simmered with cordyceps militaris.',
        image: `${DISH_DIR}/Immunity Boosting Cordyceps Militaris Chicken Soup.jpg`,
      },
    ],
    articles: [
      article('traditional-chinese-confinement-practices', 'Traditional Chinese Confinement Practices'),
      article('exploring-the-role-of-tcm-in-confinement', 'Exploring the Role of TCM (Traditional Chinese Medicine) in Confinement'),
      article('what-is-the-benefit-of-pig-trotter', 'What is the Benefit of Pig Trotter'),
    ],
  },
];
