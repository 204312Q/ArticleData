import type { RecoveryIconName } from './recovery-icons';

// ----------------------------------------------------------------------
// NOTE: copy below follows the mockup. Wording is a draft and needs the
// team's review before launch (recovery / dietary statements especially).

const WHATSAPP_NUMBER = '6587257099';
const WHATSAPP_MESSAGE = "Hi, I'd like to ask about your post-surgery recovery meals.";

export const RECOVERY_WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export const RECOVERY_NOTICE =
  'Your care team’s dietary instructions come first. Speak with us to check what we can accommodate.';

export const RECOVERY_BENEFITS: { icon: RecoveryIconName; title: string; description: string }[] = [
  {
    icon: 'cooking',
    title: 'Less planning and cooking',
    description: 'Let us take care of your meals so you can focus on resting and recovering at home.',
  },
  {
    icon: 'delivery',
    title: 'Meals delivered to your door',
    description: 'Nutritious, home-style meals delivered fresh to your home at your convenience.',
  },
  {
    icon: 'family',
    title: 'Support for family caregivers',
    description: 'Save time and ease mealtime arrangements for your loved ones.',
  },
];

export const RECOVERY_MEALS_NOTE = 'Illustrative dishes. Please confirm your dietary requirements with your healthcare team.';

export const RECOVERY_MEALS: {
  name: string;
  description: string;
  chineseName: string;
  chineseDescription: string;
  image: string;
}[] = [
  {
    name: 'Sheng Yu Fillet with Spring Onion and Ginger',
    description: 'Fish fillets prepared with spring onion and ginger, providing protein as part of a balanced diet during recovery.',
    chineseName: '葱姜炒生鱼片',
    chineseDescription: '生鱼片搭配青葱与姜丝，提供蛋白质，为术后恢复期间的均衡饮食增添营养。',
    image: '/dishes/OneDrive_2_9-24-2026/Steamed Fish with Ginger and Scallions.png',
  },
  {
    name: 'Braised Pork Rib with Tofu & Shimeji Mushroom',
    description: 'Braised pork ribs and tofu bring together animal and plant protein for nourishment during recovery.',
    chineseName: '豆腐焖排骨与日本菇',
    chineseDescription: '排骨搭配豆腐与日本菇，结合动物与植物蛋白质，为恢复期间提供日常营养。',
    image: '/dishes/OneDrive_2_9-24-2026/Braised Ribs with Tofu and Mushrooms.png',
  },
  {
    name: 'Salmon Tofu Patty',
    description: 'A salmon and tofu patty that adds protein and variety to everyday meals during recovery.',
    chineseName: '香煎三文鱼豆腐饼',
    chineseDescription: '三文鱼与豆腐制成香煎饼，为恢复期间的日常膳食增添蛋白质与变化。',
    image: '/dishes/OneDrive_2_9-24-2026/Golden_Salmon_Tofu.png',
  },
];

export const RECOVERY_CHECKLIST_TITLE = 'Preparation checklist';
export const RECOVERY_CHECKLIST: string[] = [
  'Note down the diet instructions from your doctor or dietitian',
  'List any allergies, food restrictions or textures to avoid',
  'Decide who will receive the meals and their delivery address',
  'Choose a start date for your meals',
  'Speak with our team to confirm suitable meal options',
];

export const RECOVERY_FAQS: { question: string; answer: string[] }[] = [
  {
    question: 'What is the difference between post-surgery recovery meals and postpartum recovery meals?',
    answer: [
        'Post-surgery recovery meals provide nourishment and convenience while you recover from an operation. Postpartum recovery meals are planned for mothers recovering after childbirth and may also reflect confinement traditions and breastfeeding needs.',
        'Your dietary requirements may differ depending on your procedure and your healthcare team’s advice. We offer menu customisation options, including no chicken and eggs, no alcohol, and no papaya fish soup. Let our team know your requirements before ordering so we can confirm the available arrangements.',
      ],
  },
  {
    question: 'Who are these recovery meals suitable for?',
    answer: [
        'Our recovery meals are intended for adults recovering at home who have been cleared by their healthcare team to eat a regular diet. They can also be arranged by family members or caregivers who would like help with daily meal preparation.',
        'If you have been prescribed a special diet, please contact us before ordering. '
      ],
  },
  {
    question: 'How can these meals support my recovery?',
    answer: ['Eating enough and having a varied diet are important during recovery. Our meals offer a convenient way to have food prepared and delivered while you rest.',
             'Protein-containing dishes can contribute to your nutritional needs, but the meals are not a medical treatment or a guarantee of faster healing. ',
      ],  
  },
  { 
    question: 'Can I customise my meals?',
    answer: ['Yes. We offer options without chicken and eggs, without alcohol, and without papaya fish soup. ',
             'Please share your requirements before placing an order. Our team will confirm the available substitutions and any limitations. Other ingredient requests are subject to confirmation.  ',
    ]
  },
  {
    question: 'Are the meals suitable after every type of surgery?',
    answer: [
      'Dietary needs vary by procedure and stage of recovery. Some patients may need liquids, puréed food, soft meals or a low-fibre diet before returning to regular meals.',
      'Please follow your surgeon’s or dietitian’s instructions and check with our team whether we can accommodate your requirements.',
    ],
  },
  {
    question: 'Do the meals contain Chinese herbs or cooking alcohol?',
    answer: [
      'Some dishes in our wider confinement menu contain Chinese herbs or cooking alcohol. Please select the no-alcohol option if required and tell us about any restrictions on herbal ingredients.',
      'Our team will check the relevant dishes before confirming your order. Herbal ingredients should be reviewed with your healthcare team if you are taking medication or have been advised to avoid them.',
    ],
  },
  {
    question: 'Can you accommodate food allergies or medical dietary requirements?',
    answer: [
      'Please tell us about any allergies, ingredient restrictions or prescribed dietary requirements before ordering.',
      'Our team will confirm whether we can fulfil your request. Removing an ingredient does not guarantee that a meal is free from cross-contact, and we may be unable to accommodate certain requirements.',
    ],
  },
  {
    question: 'When can I start having recovery meals?',
    answer: [
      'You can consider meal delivery once your healthcare team has confirmed that you can eat the type of food provided.',
      'Contact us before your planned discharge where possible, so we can check availability and coordinate your preferred delivery start date.',
    ],
  },
  {
    question: 'How long should I order recovery meals for?',
    answer: [
      'The length of recovery differs from person to person. You may want meals while you need help with cooking or until you feel ready to manage your usual routine.',
      'Our team can explain the available package durations. Your healthcare team should advise you on any ongoing nutritional needs.',
    ],
  },
  {
    question: 'Can I order meals for a family member or friend?',
    answer: [
      'Yes. Please provide the recipient’s delivery details and confirm their dietary requirements with them before ordering. If they have a prescribed diet, ask them or their caregiver to check the meal options with their healthcare team first.',
    ],
  },
  {
    question: 'Can I view the menu before ordering?',
    answer: [
      'Yes. You can browse our menu to see the types of dishes we prepare.',
      'Contact our team to confirm which dishes and substitutions are available for your recovery-meal arrangement, particularly if you require no chicken and eggs, no alcohol, or no papaya fish soup.',
    ],
  },
  {
    question: 'How do I place an order?',
    answer: [
      'Speak to our team about your preferred start date, delivery address, package duration and dietary requirements.',
      'We will confirm availability, menu arrangements, pricing and delivery details before you proceed with your order.',
    ],
  },
];
