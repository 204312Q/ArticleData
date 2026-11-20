import { paths } from 'src/routes/paths';

// ----------------------------------------------------------------------

export const CHECKLIST_HERO_IMAGE = '/banners/Confinement-Checklist/Pastel Pink Braised Meal Scene.png';

export const CHECKLIST_SECTIONS: { title: string; items: string[] }[] = [
  {
    title: 'Birth & hospital arrangements',
    items: [
      'Confirm hospital admission instructions',
      'Save hospital and doctor contacts',
      'Plan transport and a backup arrangement',
    ],
  },
  {
    title: 'Pack your hospital bag',
    items: [
      "Follow your hospital's packing list",
      'Pack ID, documents and maternity essentials',
      "Prepare baby's going-home clothes and transport",
    ],
  },
  {
    title: 'Plan your Chilli Padi Confinement meals',
    items: [
      'Choose your meal package and delivery address',
      'Share allergies, preferences and doctor advice',
      'Confirm how to activate or change your start date',
    ],
  },
  {
    title: 'Arrange help at home',
    items: [
      'Agree on household tasks and support',
      'Arrange childcare for older children, if needed',
      'Confirm your nanny or helper arrangements',
    ],
  },
  {
    title: "Set up baby's essentials",
    items: [
      'Prepare a safe sleep space',
      'Get feeding and changing essentials ready',
      "Wash and organise baby's clothes and bedding",
    ],
  },
  {
    title: 'Keep important details together',
    items: [
      'Note postnatal and baby follow-up arrangements',
      'Save feeding-support and meal-delivery contacts',
      'Share your plans with those helping you',
    ],
  },
];

export const USEFUL_DETAIL_FIELDS = ['Hospital contact', 'Support person', 'Meal delivery contact'];

export const CHECKLIST_DOWNLOAD_PATH = `${paths.confinementChecklist}/download`;

export const CHECKLIST_ITEM_COUNT = CHECKLIST_SECTIONS.reduce(
  (sum, section) => sum + section.items.length,
  0
);
