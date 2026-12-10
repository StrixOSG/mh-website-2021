export interface ShowcaseImage {
  id: string;
  src: string;
  alt: string;
  title: string;
  role: string;
  caption: string;
  width: number;
  height: number;
  frame: 'desktop' | 'mobile' | 'canvas';
  project: 'memoryKPR' | 'MyLifeCatcher';
  browserUrl?: string;
}

export interface ColorFamily {
  name: string;
  role: string;
  pastel: { label: string; hex: string; key: string };
  brand: { label: string; hex: string; key: string };
  deep: { label: string; hex: string; key: string };
  contrastDeepOnPastel: string;
  sampleHeading: string;
  sampleBody: string;
  sampleBadge: string;
}

export const MEMORYKPR_IMAGES: Record<string, ShowcaseImage> = {
  ownerDesktop: {
    id: 'mkpr-owner-desktop',
    src: '/work/memoryKPR-Story-Album-Wedding-Owner-View.webp',
    alt: 'memoryKPR Juniper & Ferris wedding story album desktop creator view with sidebar navigation, memory counts, and chapter links',
    title: 'Story Album: Desktop View',
    role: 'Desktop Creator View',
    caption:
      'Organized sidebar navigation (Story Memories count, Add to Album, Slideshow, and Chapters) paired with a clean cover card for managing large event collections.',
    width: 2850,
    height: 1536,
    frame: 'desktop',
    project: 'memoryKPR',
    browserUrl: 'app.memorykpr.com/story/juniper-and-ferris',
  },
  guestMobile: {
    id: 'mkpr-guest-mobile',
    src: '/work/memoryKPR-Story-Album-Wedding-Guest-View-Mobile.webp',
    alt: 'memoryKPR Juniper & Ferris wedding story album mobile guest view with full-bleed hero photography and one-tap Add to Album button',
    title: 'Story Album: Mobile Guest View',
    role: 'Mobile Guest View',
    caption:
      'The same Juniper & Ferris album tailored for guests scanning a QR code on their phone, keeping the cover photo front and center with a one-tap Add to Album button.',
    width: 1320,
    height: 2868,
    frame: 'mobile',
    project: 'memoryKPR',
  },
  reels: {
    id: 'mkpr-reels',
    src: '/work/memoryKPR-Reels.webp',
    alt: 'memoryKPR Reel Builder workspace with live 9:16 preview, drag-to-reorder filmstrip, duration slider, aspect ratio and resolution controls',
    title: 'Reel Builder',
    role: 'Interactive Editor',
    caption:
      'A drag-to-reorder photo timeline with live preview, per-slide duration sliders, portrait/landscape/square framing, resolution options (1080p or 720p), and transition and crop controls.',
    width: 2850,
    height: 1536,
    frame: 'desktop',
    project: 'memoryKPR',
    browserUrl: 'app.memorykpr.com/library/reels',
  },
  designSettings: {
    id: 'mkpr-design-settings',
    src: '/work/memoryKPR-Create-Story-Album-Design-Settings.webp',
    alt: 'memoryKPR Story Design step showing cover photo upload and live HEX color picker popover',
    title: 'Album Design Settings (Step 5 of 7)',
    role: 'Setup Flow',
    caption:
      'A focused customization step for uploading a cover photo and picking a background color from curated presets or a custom HEX code (#F3F4F6).',
    width: 2850,
    height: 1536,
    frame: 'desktop',
    project: 'memoryKPR',
    browserUrl: 'app.memorykpr.com/story/create/design',
  },
  photoContestMarketing: {
    id: 'mkpr-contest-marketing',
    src: '/work/memorykpr-landing-page-section-3.webp',
    alt: 'memoryKPR Photo Contest software landing page section with QR code scan preview, entry notification cards, and email export callout',
    title: 'Photo Contest Landing Page',
    role: 'Product Marketing',
    caption:
      'A recent marketing page explaining how photo contests work in memoryKPR, pairing clear steps with QR code, live entry, and email list previews.',
    width: 2048,
    height: 1442,
    frame: 'desktop',
    project: 'memoryKPR',
    browserUrl: 'memorykpr.com/photo-contest-software',
  },
};

export const MLC_IMAGES: Record<string, ShowcaseImage> = {
  dashboard: {
    id: 'mlc-dashboard',
    src: '/work/01-dashboard.webp',
    alt: 'MyLifeCatcher mobile home dashboard showing greeting, Ask Margot assistant input, weekly calendar strip, and recipe cards',
    title: 'Home Dashboard & Ask Margot',
    role: 'Mobile Home',
    caption:
      'Brings together the "Ask Margot" assistant input, a horizontal weekly schedule strip, and saved recipe cards on one clean mobile screen.',
    width: 1320,
    height: 2868,
    frame: 'mobile',
    project: 'MyLifeCatcher',
  },
  recipeDetail: {
    id: 'mlc-recipe-detail',
    src: '/work/03-save-from-anywhere.webp',
    alt: 'MyLifeCatcher Street Corn Chicken Tacos recipe detail screen with TikTok source badge, cost per serving savings pill, Chef Margot mode, and 1x ingredient scaler',
    title: 'Recipe Detail Screen',
    role: 'Recipe View',
    caption:
      'Strips away ad-heavy recipe blogs while keeping useful details handy: source link (@mlc.kitchen on TikTok), estimated cost per serving, Chef Margot mode, and a 1x ingredient scaler.',
    width: 1320,
    height: 2868,
    frame: 'mobile',
    project: 'MyLifeCatcher',
  },
  mealPlanning: {
    id: 'mlc-meal-planning',
    src: '/work/04-meal-planning.webp',
    alt: 'MyLifeCatcher Meal Plan mobile calendar with Mon-Sun week selector, Breakfast/Lunch/Dinner/Snacks filter pills, and recipe cards',
    title: 'Weekly Meal Plan',
    role: 'Calendar & Meals',
    caption:
      'A Mon-Sun week picker with daily indicators, meal category filters (Breakfast, Lunch, Dinner, Snacks), and clear photo cards.',
    width: 1320,
    height: 2868,
    frame: 'mobile',
    project: 'MyLifeCatcher',
  },
  webRecipes: {
    id: 'mlc-web-recipes',
    src: '/work/mlc-landing-page-section-2.webp',
    alt: 'MyLifeCatcher desktop web recipe gallery showing recipe cards, mood tags, prep and cook times, and save actions',
    title: 'Web Recipe Discovery',
    role: 'Desktop Web',
    caption:
      'Extending the mobile visual style to desktop with clean recipe cards, prep and cook times, mood tags, and quick save buttons.',
    width: 2870,
    height: 1550,
    frame: 'desktop',
    project: 'MyLifeCatcher',
    browserUrl: 'mylifecatcher.com',
  },
  statesMatrix: {
    id: 'mlc-states-matrix',
    src: '/work/mlc-states-matrix.webp',
    alt: 'MyLifeCatcher returning user dashboard exploration showing seven everyday states side by side',
    title: 'Returning User Dashboard States',
    role: 'Layout Exploration',
    caption:
      'Testing seven everyday moments inside the same dashboard layout ("Almost dinner", "Off to Trader Joe\'s", "Thinking of Mom", "Quiet evening", "Trip to Lisbon") so the home screen adapts naturally.',
    width: 2216,
    height: 909,
    frame: 'canvas',
    project: 'MyLifeCatcher',
  },
  colorSystem: {
    id: 'mlc-color-system',
    src: '/work/mlc-colors-system.webp',
    alt: 'MyLifeCatcher pastel palette sheet organizing Coral, Sunset, Turquoise, and Teal across Background, Accent, and Readable Text shades',
    title: 'Pastel Color Palette & Typography',
    role: 'Visual System',
    caption:
      'Organizing colors by how they are used (soft pastels for backgrounds, brighter shades for buttons, and deep shades for readable text) alongside neutrals and Instrument Serif + Geist typography.',
    width: 2224,
    height: 1324,
    frame: 'canvas',
    project: 'MyLifeCatcher',
  },
};

export const ALL_SHOWCASE_IMAGES: ShowcaseImage[] = [
  MEMORYKPR_IMAGES.ownerDesktop,
  MEMORYKPR_IMAGES.guestMobile,
  MEMORYKPR_IMAGES.reels,
  MEMORYKPR_IMAGES.designSettings,
  MEMORYKPR_IMAGES.photoContestMarketing,
  MLC_IMAGES.dashboard,
  MLC_IMAGES.recipeDetail,
  MLC_IMAGES.mealPlanning,
  MLC_IMAGES.webRecipes,
  MLC_IMAGES.statesMatrix,
  MLC_IMAGES.colorSystem,
];

export const MLC_COLOR_FAMILIES: ColorFamily[] = [
  {
    name: 'Coral',
    role: 'Primary',
    pastel: { label: 'Coral pastel', hex: '#FFE1E1', key: 'coral-pastel' },
    brand: { label: 'Coral', hex: '#FF6363', key: 'coral-brand' },
    deep: { label: 'Coral deep', hex: '#C11414', key: 'coral-deep' },
    contrastDeepOnPastel: '5.3:1 AA',
    sampleHeading: 'Tonight: Sheet-pan miso salmon',
    sampleBody: 'Pre-heat to 425°F · 28 min total · 4 servings ready in Meal Plan.',
    sampleBadge: 'Almost dinner',
  },
  {
    name: 'Sunset',
    role: 'Warm accent',
    pastel: { label: 'Sunset pastel', hex: '#FFEBC6', key: 'sunset-pastel' },
    brand: { label: 'Sunset', hex: '#FFB74A', key: 'sunset-brand' },
    deep: { label: 'Sunset deep', hex: '#8A4A0A', key: 'sunset-deep' },
    contrastDeepOnPastel: '6.1:1 AA',
    sampleHeading: 'Blueberry Lemon Pancakes',
    sampleBody: 'Saved from @mlc.kitchen · 2 ingredients already checked off your list.',
    sampleBadge: 'Breakfast · 2',
  },
  {
    name: 'Turquoise',
    role: 'Fresh accent',
    pastel: { label: 'Turquoise pastel', hex: '#CEF9EF', key: 'turquoise-pastel' },
    brand: { label: 'Turquoise', hex: '#1CB09D', key: 'turquoise-brand' },
    deep: { label: 'Turquoise deep', hex: '#147169', key: 'turquoise-deep' },
    contrastDeepOnPastel: '5.2:1 AA',
    sampleHeading: "Trader Joe's run · 8 items",
    sampleBody: 'Persian cucumbers, miso paste, sushi rice, and 5 more grouped by aisle.',
    sampleBadge: 'Active list',
  },
  {
    name: 'Teal',
    role: 'Calm accent',
    pastel: { label: 'Teal pastel', hex: '#DDF0EF', key: 'teal-pastel' },
    brand: { label: 'Teal', hex: '#459594', key: 'teal-brand' },
    deep: { label: 'Teal deep', hex: '#2E484B', key: 'teal-deep' },
    contrastDeepOnPastel: '8.7:1 AAA',
    sampleHeading: 'Trip to Lisbon · 4 notes',
    sampleBody: 'Pastel de nata spots, Alfama tram route, and linked dinner saves.',
    sampleBadge: 'Pinned note',
  },
];
