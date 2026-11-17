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
    title: 'Daily Energy & Nourishment',
    icon: 'energy',
    summary:
      'Nutritious and satisfying meals to help you stay energised throughout your confinement.',
    ingredients: [
      ingredient('Chicken', 'Raw Chicken Breast Fillets on White'),
      ingredient('Walnut', 'Golden Walnut Kernels on White'),
      ingredient('Black beans', 'Glossy Black Bean Mound'),
    ],
    dishes: [
      {
        name: 'Mind Boosting Walnut Black Bean Pork Ribs Soup',
        description: 'A hearty soup simmered with walnuts, black beans and pork ribs.',
        image: `${DISH_DIR}/Mind Boosting Walnut Black Bean Pork Ribs Soup.jpg`,
      },
      {
        name: 'Noodles',
        description: 'Wok-fried noodles with vegetables, a filling meal for busy days.',
        image: `${DISH_DIR}/Noodles.jpg`,
      },
    ],
    articles: [
      article('5-tasty-chinese-confinement-meals-to-boost-your-energy', '5 Tasty Chinese Confinement Meals to Boost Your Energy'),
      article('five-tips-for-a-smooth-confinement', 'Five Tips for a Smooth Confinement'),
    ],
  },
  {
    id: 'digestive-wellbeing',
    title: 'Digestive Wellbeing',
    icon: 'digestive',
    summary: 'Gentle, easy-to-digest dishes to support a happy and comfortable tummy.',
    ingredients: [
      ingredient('Ginger', 'Fresh Ginger Root with Sliced Pieces'),
      ingredient('Lemongrass', 'Fresh Lemongrass Bundle and Slices'),
      ingredient('Vegetables', 'Fresh Vegetable Still Life'),
    ],
    dishes: [
      {
        name: 'Lemongrass Chicken Soup',
        description: 'A light, fragrant soup that is gentle on the stomach.',
        image: `${DISH_DIR}/Lemongrass Chicken Soup.jpg`,
      },
      {
        name: 'Seasonal Vegetables',
        description: 'Lightly cooked greens with ginger, served alongside your main meal.',
        image: '/dishes/OneDrive_2_9-24-2026/Veggie.jpg',
      },
    ],
    articles: [
      article('why-we-add-alchmey-fibre-for-rice-to-our-fragrant-white-rice', 'Why do we add Alchemy Fibre™ for Rice to our Fragrant White Rice?'),
      article('food-to-avoid-during-confinement', 'Food to Avoid During Confinement'),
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
