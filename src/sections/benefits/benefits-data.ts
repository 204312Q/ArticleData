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

export const benefitCategories: BenefitCategory[] = [
  {
    id: 'supporting-digestion',
    title: 'Supporting Digestion',
    icon: 'digestive',
    summary: 'Comforting meals featuring ingredients traditionally used in Chinese dietary therapy to support digestion and appetite, helping mothers enjoy nourishing food during confinement.',
    ingredients: [
      ingredient('Chinese yam (山药)', 'Chinese Yam'),
      ingredient('Lotus seeds (莲子)', 'Lotus seeds'),
      ingredient('Dried tangerine peel (陈皮)', 'Dried tangerine peel'),
    ],
    dishes: [
      {
        name: 'Chinese Yam Carrot Chicken Soup (山药红萝卜鸡汤)',
        description: 'A comforting chicken soup with Chinese yam and naturally sweet carrots. Chinese yam is traditionally used in TCM to nourish the Spleen and support digestion, giving this soup its place in a menu focused on digestive nourishment.',
        image: '/dishes/OneDrive_2_9-24-2026/Chinese Yam Carrot Chicken Soup .png',
      },
      {
        name: 'Double Boiled Lotus Root, Peanut & Dried Tangerine Peel Pork Rib Soup (莲藕花生排骨汤)',
        description: 'Double-boiled pork ribs with lotus root, peanuts and aromatic dried tangerine peel. Known as Chen Pi in TCM, the peel is traditionally used to regulate digestive Qi and harmonise the stomach, linking this savoury soup to digestive comfort.',
        image: '/dishes/OneDrive_2_9-24-2026/Double Boiled Lotus Root, Peanut & Dried Tangerine Peel Pork Rib Soup.png',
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
    summary: 'Comforting dishes with ginger and aromatic seasonings, drawing on the TCM tradition of warming the digestive centre and balancing Cold patterns during confinement.',
    ingredients: [
      ingredient('Ginger (姜)', 'Fresh Ginger Root with Sliced Pieces'),
      ingredient('Peppercorn (胡椒)', 'peppercorn'),
      ingredient('Garlic (蒜)', 'garlic'),
    ],
    dishes: [
      {
        name: 'Steamed Royal Chicken with Ginger Garlic Sauce (姜蒜蒸豪宫鸡腿)',
        description: 'Steamed chicken topped with fragrant ginger and garlic sauce. Ginger is traditionally used in TCM to warm the stomach and disperse Cold, making it the key ingredient behind this dish’s warming character and comforting place in a confinement meal.',
        image: '/dishes/OneDrive_2_9-24-2026/Steamed Chicken with Ginger Garlic Sauce.png',
      },
      {
        name: 'Pig’s Trotter with Ginger, Vinegar and Egg (猪脚醋)',
        description: 'A traditional confinement favourite simmered with ginger, vinegar and egg. Ginger provides the link to warming nourishment through its traditional TCM role in warming the stomach and dispersing Cold, while pork and egg contribute protein to the meal.',
        image: '/dishes/OneDrive_2_9-24-2026/Pigs_Trotter_with_Fish_Soup.jpg',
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
    summary: 'Dishes featuring Chuan Xiong and turmeric, ingredients traditionally associated with moving Qi and Blood in TCM.',
    ingredients: [
      ingredient('Chuan Xiong (川芎)', 'Chuan Xiong', 'Traditionally moves Qi and Blood.'),
      ingredient('Turmeric (姜黄)', 'turmeric', 'Traditionally associated with moving Blood and Qi.'),
      ingredient('Dang Gui (当归)', 'Dang Gui', 'Traditionally nourishes and moves Blood; confirm its presence in your herbal blends.'),
    ],
    dishes: [
      {
        name: 'Sheng Yu Fillet with Herbal Chuan Xiong Sauce (川芎药材炒生鱼片)',
        description: 'Tender fish fillets paired with an aromatic Chuan Xiong sauce. Chuan Xiong is traditionally used in TCM to move Qi and Blood and address stasis.',
        image: '/dishes/OneDrive_2_9-24-2026/Sheng Yu Fillet with Herbal Chuan Xiong Sauce.png',
      },
      {
        name: 'Stir Fried Lady Finger with Turmeric and Egg (黄姜炒秋葵与蛋)',
        description: 'Lady’s finger and egg stir-fried with golden turmeric. In TCM, turmeric is traditionally associated with moving Qi and Blood. Egg adds protein, while lady’s finger brings vegetable variety to the meal.',
        image: '/dishes/OneDrive_2_9-24-2026/Stir Fried Lady Finger with Turmeric and Egg.png',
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
    summary: 'Nourishing dishes with herbs traditionally used in TCM to replenish Qi, the concept associated with vitality and daily function, alongside protein-containing foods to support nourishment after childbirth.',
    ingredients: [
      ingredient('Huang Qi (黄芪)', 'Huang Qi'),
      ingredient('Dang Shen (党参)', 'Dang Shen'),
      ingredient('Ginseng (人参)', 'Ginseng Roots and Sliced Discs'),
    ],
    dishes: [
      {
        name: 'Huang Qi Dang Shen Chicken Soup (黄芪党参鸡汤)',
        description: 'A comforting chicken soup featuring Huang Qi and Dang Shen, herbs traditionally used in TCM to replenish Qi. Dang Shen is also associated with supporting the Spleen’s digestive function, linking the soup to traditional nourishment for vitality after childbirth.',
        image: '/dishes/OneDrive_2_9-24-2026/Golden Huang Qi Dang Shen Chicken Soup.png',
      },
      {
        name: 'Ginseng Barramundi Fillet Soup (人参鱼片汤)',
        description: 'Barramundi fillets served in a warming broth with ginseng. Ginseng is traditionally used in TCM to replenish original Qi, linking this soup to nourishment for vitality. The fish contributes protein, while the broth adds fluids to the meal.',
        image: '/dishes/OneDrive_2_9-24-2026/Golden ginseng fish soup.png',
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
    summary: 'Comforting herbal soups inspired by the TCM tradition of nourishing Blood, paired with chicken for everyday nourishment during confinement.',
    ingredients: [
      ingredient('Dang Gui (当归)', 'Dang Gui'),
      ingredient('Shu Di Huang (熟地黄)', 'Shu Di Huang'),
      ingredient('Bai Shao (白芍)', 'Bai Shao'),
    ],
    dishes: [
      {
        name: 'Four Herbs Snow Fungus Chicken Soup (四物银耳鸡汤)',
        description: 'This chicken soup with snow fungus takes its name from Si Wu, a traditional herbal combination associated with nourishing Blood in TCM. It brings that tradition into a comforting meal, with chicken contributing protein to support everyday nourishment during confinement.',
        image: '/dishes/OneDrive_2_9-24-2026/Four Herbs Snow Fungus Chicken Soup.png',
      },
      {
        name: 'Double Strength Ba Zhen Black Chicken Soup (双倍上品八珍黑鸡汤)',
        description: 'Ba Zhen, a traditional TCM combination associated with nourishing both Qi and Blood. Its connection to this category comes from that herbal tradition, complemented by protein from chicken and fluids from the broth.',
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
    summary: 'Nourishing meals that contribute protein, energy and fluids as part of a varied diet during breastfeeding, helping mothers meet their own nutritional needs while caring for their baby.',
    ingredients: [
      ingredient('Papaya (木瓜)', 'Vibrant Papaya with Glossy Seeds'),
      ingredient('Fish (鱼)', 'Raw Fish Fillets on White', 'Appears with papaya in traditional breastfeeding soups.'),
      ingredient('Peanuts (花生)', 'peanuts', 'Appears in traditional breastfeeding soups, including peanut and pork trotter preparations.'),
    ],  
    dishes: [
      {
        name: 'Milk Boosting Fish and Papaya Soup (木瓜鱼汤)',
        description: 'Fish and papaya come together in a comforting soup that contributes protein and fluids to a breastfeeding mother’s diet. Its role is to nourish the mother and add variety to her meals; papaya fish soup has not been established as a way to increase milk supply.',
        image: '/dishes/OneDrive_2_9-24-2026/Papaya Fish Soup.jpg',
      },
      {
        name: 'Double Boiled Lotus Root, Peanut & Dried Tangerine Peel Pork Rib Soup (莲藕花生排骨汤)',
        description: 'Pork ribs and peanuts contribute protein and energy, while lotus root adds vegetable variety and the broth contributes fluids. Together, these ingredients make a nourishing addition to meals during breastfeeding, supporting the mother’s dietary needs without promising an increase in milk supply.',
        image: '/dishes/OneDrive_2_9-24-2026/Double Boiled Lotus Root, Peanut & Dried Tangerine Peel Pork Rib Soup.png',
      },
    ],
    articles: [
      article('why-papaya-fish-soup-is-good-for-confinement-mothers', 'Why Papaya Fish Soup Is Good For Confinement Mothers'),
      article('how-to-produce-more-breastmilk', 'How to Produce More Breastmilk'),
    ],
  },
];


