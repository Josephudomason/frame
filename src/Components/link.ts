export type GalleryImage = {
  title: string
  category: string
  image: string
}
const formatImage = (url: string) =>
  `${url}?q=80&w=1200&auto=format&fit=crop`

export const weddingPhotos: GalleryImage[] = [
  {
    title: 'Golden Vows',
    category: 'Wedding Photo',
    image: formatImage('https://images.unsplash.com/photo-1511285560929-80b456fea0bc')
  },
  {
    title: 'Aisle Promise',
    category: 'Wedding Photo',
    image: formatImage('https://images.unsplash.com/photo-1520854221256-17451cc331bf')
  },
  {
    title: 'Forever Begins',
    category: 'Wedding Photo',
    image: formatImage('https://images.unsplash.com/photo-1519741497674-611481863552')
  },
  {
    title: 'Bride and Bloom',
    category: 'Wedding Photo',
    image: formatImage('https://images.unsplash.com/photo-1519225421980-715cb0215aed')
  },
  {
    title: 'First Dance Glow',
    category: 'Wedding Photo',
    image: formatImage('https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8')
  },
  {
    title: 'American Ceremony',
    category: 'Wedding Photo',
    image: formatImage('https://images.unsplash.com/photo-1507504031003-b417219a0fde')
  },
  {
    title: 'Black Love Story',
    category: 'Wedding Photo',
    image: formatImage('https://images.unsplash.com/photo-1522673607200-164d1b6ce486')
  },
  {
    title: 'African Royalty',
    category: 'Wedding Photo',
    image: formatImage('https://images.unsplash.com/photo-1516589091380-5d8e87df6999')
  },
  {
    title: 'Garden Wedding',
    category: 'Wedding Photo',
    image: formatImage('https://images.unsplash.com/photo-1525258946800-98cfd641d0de')
  },
  {
    title: 'Sunset Union',
    category: 'Wedding Photo',
    image: formatImage('https://images.unsplash.com/photo-1537633552985-df8429e8048b')
  },
]

export const portraitPhotos: GalleryImage[] = [
  {
    title: 'Portrait Mood',
    category: 'Portrait',
    image: formatImage('https://images.unsplash.com/photo-1494790108377-be9c29b29330')
  },
  {
    title: 'Quiet Confidence',
    category: 'Portrait',
    image: formatImage('https://images.unsplash.com/photo-1500648767791-00dcc994a43e')
  },
  {
    title: 'Soft Light',
    category: 'Portrait',
    image: formatImage('https://images.unsplash.com/photo-1488426862026-3ee34a7d66df')
  },
  {
    title: 'Studio Calm',
    category: 'Portrait',
    image: formatImage('https://images.unsplash.com/photo-1506794778202-cad84cf45f1d')
  },
  {
    title: 'Natural Frame',
    category: 'Portrait',
    image: formatImage('https://images.unsplash.com/photo-1517841905240-472988babdf9')
  },
  {
    title: 'Bold Gaze',
    category: 'Portrait',
    image: formatImage('https://images.unsplash.com/photo-1487412720507-e7ab37603c6f')
  },
  {
    title: 'Outdoor Story',
    category: 'Portrait',
    image: formatImage('https://images.unsplash.com/photo-1524504388940-b1c1722653e1')
  },
  {
    title: 'Editorial Light',
    category: 'Portrait',
    image: formatImage('https://images.unsplash.com/photo-1521119989659-a83eee488004')
  },
  {
    title: 'Classic Profile',
    category: 'Portrait',
    image: formatImage('https://images.unsplash.com/photo-1504593811423-6dd665756598')
  },
  {
    title: 'Human Texture',
    category: 'Portrait',
    image: formatImage('https://images.unsplash.com/photo-1515886657613-9f3515b0c78f')
  },
]

export const travelShoots: GalleryImage[] = [
  {
    title: 'Ocean Breeze',
    category: 'Travel Shoots',
    image: formatImage('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')
  },
  {
    title: 'Roadside Wonder',
    category: 'Travel Shoots',
    image: formatImage('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee')
  },
  {
    title: 'Desert Miles',
    category: 'Travel Shoots',
    image: formatImage('https://images.unsplash.com/photo-1501785888041-af3ef285b470')
  },
  {
    title: 'City Escape',
    category: 'Travel Shoots',
    image: formatImage('https://images.unsplash.com/photo-1494526585095-c41746248156')
  },
  {
    title: 'Island Drift',
    category: 'Travel Shoots',
    image: formatImage('https://images.unsplash.com/photo-1506929562872-bb421503ef21')
  },
  {
    title: 'Passport Days',
    category: 'Travel Shoots',
    image: formatImage('https://images.unsplash.com/photo-1488646953014-85cb44e25828')
  },
  {
    title: 'Mountain Route',
    category: 'Travel Shoots',
    image: formatImage('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b')
  },
  {
    title: 'Wanderlight',
    category: 'Travel Shoots',
    image: formatImage('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1')
  },
  {
    title: 'Harbor Morning',
    category: 'Travel Shoots',
    image: formatImage('https://images.unsplash.com/photo-1468413253725-0d5181091126')
  },
  {
    title: 'Flight Window',
    category: 'Travel Shoots',
    image: formatImage('https://images.unsplash.com/photo-1436491865332-7a61a109cc05')
  },
]

export const fashionPhotos: GalleryImage[] = [
  {
    title: 'Runway Whisper',
    category: 'Fashion Photos',
    image: formatImage('https://images.unsplash.com/photo-1496747611176-843222e1e57c')
  },
  {
    title: 'City Couture',
    category: 'Fashion Photos',
    image: formatImage('https://images.unsplash.com/photo-1483985988355-763728e1935b')
  },
  {
    title: 'Editorial Edge',
    category: 'Fashion Photos',
    image: formatImage('https://images.unsplash.com/photo-1495385794356-15371f348c31')
  },
  {
    title: 'Modern Muse',
    category: 'Fashion Photos',
    image: formatImage('https://images.unsplash.com/photo-1529139574466-a303027c1d8b')
  },
  {
    title: 'Styled Motion',
    category: 'Fashion Photos',
    image: formatImage('https://images.unsplash.com/photo-1496217590455-aa63a8350eea')
  },
  {
    title: 'Luxury Line',
    category: 'Fashion Photos',
    image: formatImage('https://images.unsplash.com/photo-1515886657613-9f3515b0c78f')
  },
  {
    title: 'Street Editorial',
    category: 'Fashion Photos',
    image: formatImage('https://images.unsplash.com/photo-1503342217505-b0a15ec3261c')
  },
  {
    title: 'Silhouette Chic',
    category: 'Fashion Photos',
    image: formatImage('https://images.unsplash.com/photo-1521572267360-ee0c2909d518')
  },
  {
    title: 'Muted Glamour',
    category: 'Fashion Photos',
    image: formatImage('https://images.unsplash.com/photo-1483985988355-763728e1935b')
  },
  {
    title: 'Statement Look',
    category: 'Fashion Photos',
    image: formatImage('https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93')
  },
]

export const eventCoveragePhotos: GalleryImage[] = [
  {
    title: 'Stage Energy',
    category: 'Event Coverage',
    image: formatImage('https://images.unsplash.com/photo-1501386761578-eac5c94b800a')
  },
  {
    title: 'Crowd Pulse',
    category: 'Event Coverage',
    image: formatImage('https://images.unsplash.com/photo-1492684223066-81342ee5ff30')
  },
  {
    title: 'Conference Focus',
    category: 'Event Coverage',
    image: formatImage('https://images.unsplash.com/photo-1511578314322-379afb476865')
  },
  {
    title: 'Live Performance',
    category: 'Event Coverage',
    image: formatImage('https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2')
  },
  {
    title: 'Audience Moments',
    category: 'Event Coverage',
    image: formatImage('https://images.unsplash.com/photo-1515169067868-5387ec356754')
  },
  {
    title: 'Celebration Lights',
    category: 'Event Coverage',
    image: formatImage('https://images.unsplash.com/photo-1464366400600-7168b8af9bc3')
  },
  {
    title: 'Red Carpet',
    category: 'Event Coverage',
    image: formatImage('https://images.unsplash.com/photo-1517457373958-b7bdd4587205')
  },
  {
    title: 'Night Gathering',
    category: 'Event Coverage',
    image: formatImage('https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f')
  },
  {
    title: 'Corporate Connect',
    category: 'Event Coverage',
    image: formatImage('https://images.unsplash.com/photo-1511795409834-ef04bbd61622')
  },
  {
    title: 'Festival Vibe',
    category: 'Event Coverage',
    image: formatImage('https://images.unsplash.com/photo-1459749411175-04bf5292ceea')
  },
]

export const commercialBrandingPhotos: GalleryImage[] = [
  {
    title: 'Brand Identity',
    category: 'Commercial Branding',
    image: formatImage('https://images.unsplash.com/photo-1497366754035-f200968a6e72')
  },
  {
    title: 'Workspace Story',
    category: 'Commercial Branding',
    image: formatImage('https://images.unsplash.com/photo-1497366811353-6870744d04b2')
  },
  {
    title: 'Product Presence',
    category: 'Commercial Branding',
    image: formatImage('https://images.unsplash.com/photo-1517048676732-d65bc937f952')
  },
  {
    title: 'Creative Brief',
    category: 'Commercial Branding',
    image: formatImage('https://images.unsplash.com/photo-1450101499163-c8848c66ca85')
  },
  {
    title: 'Founders Frame',
    category: 'Commercial Branding',
    image: formatImage('https://images.unsplash.com/photo-1520607162513-77705c0f0d4a')
  },
  {
    title: 'Studio Product',
    category: 'Commercial Branding',
    image: formatImage('https://images.unsplash.com/photo-1523275335684-37898b6baf30')
  },
  {
    title: 'Retail Story',
    category: 'Commercial Branding',
    image: formatImage('https://images.unsplash.com/photo-1441986300917-64674bd600d8')
  },
  {
    title: 'Team Culture',
    category: 'Commercial Branding',
    image: formatImage('https://images.unsplash.com/photo-1522202176988-66273c2fd55f')
  },
  {
    title: 'Campaign Board',
    category: 'Commercial Branding',
    image: formatImage('https://images.unsplash.com/photo-1516321318423-f06f85e504b3')
  },
  {
    title: 'Desk Detail',
    category: 'Commercial Branding',
    image: formatImage('https://images.unsplash.com/photo-1519389950473-47ba0277781c')
  },
]

export const naturePhotos: GalleryImage[] = [
  {
    title: 'Golden Hour',
    category: 'Nature',
    image: formatImage('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee')
  },
  {
    title: 'River Echo',
    category: 'Nature',
    image: formatImage('https://images.unsplash.com/photo-1441974231531-c6227db76b6e')
  },
  {
    title: 'Forest Breath',
    category: 'Nature',
    image: formatImage('https://images.unsplash.com/photo-1448375240586-882707db888b')
  },
  {
    title: 'Open Meadow',
    category: 'Nature',
    image: formatImage('https://images.unsplash.com/photo-1470770841072-f978cf4d019e')
  },
  {
    title: 'Waterfall Veil',
    category: 'Nature',
    image: formatImage('https://images.unsplash.com/photo-1432405972618-c60b0225b8f9')
  },
  {
    title: 'Green Silence',
    category: 'Nature',
    image: formatImage('https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07')
  },
  {
    title: 'Sunlit Leaves',
    category: 'Nature',
    image: formatImage('https://images.unsplash.com/photo-1500534314209-a25ddb2bd429')
  },
  {
    title: 'Lake Mirror',
    category: 'Nature',
    image: formatImage('https://images.unsplash.com/photo-1501785888041-af3ef285b470')
  },
  {
    title: 'Wild Bloom',
    category: 'Nature',
    image: formatImage('https://images.unsplash.com/photo-1462275646964-a0e3386b89fa')
  },
  {
    title: 'After Rain',
    category: 'Nature',
    image: formatImage('https://images.unsplash.com/photo-1502082553048-f009c37129b9')
  },
]

export const urbanPhotos: GalleryImage[] = [
  {
    title: 'Urban Shadows',
    category: 'Urban',
    image: formatImage('https://images.unsplash.com/photo-1494526585095-c41746248156')
  },
  {
    title: 'Skyline Rush',
    category: 'Urban',
    image: formatImage('https://images.unsplash.com/photo-1477959858617-67f85cf4f1df')
  },
  {
    title: 'Glass and Steel',
    category: 'Urban',
    image: formatImage('https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b')
  },
  {
    title: 'Night Crossing',
    category: 'Urban',
    image: formatImage('https://images.unsplash.com/photo-1514565131-fce0801e5785')
  },
  {
    title: 'Metro Mood',
    category: 'Urban',
    image: formatImage('https://images.unsplash.com/photo-1465447142348-e9952c393450')
  },
  {
    title: 'Concrete Geometry',
    category: 'Urban',
    image: formatImage('https://images.unsplash.com/photo-1511818966892-d7d671e672a2')
  },
  {
    title: 'Neon Window',
    category: 'Urban',
    image: formatImage('https://images.unsplash.com/photo-1519501025264-65ba15a82390')
  },
  {
    title: 'Rooftop Lines',
    category: 'Urban',
    image: formatImage('https://images.unsplash.com/photo-1493246507139-91e8fad9978e')
  },
  {
    title: 'Downtown Drift',
    category: 'Urban',
    image: formatImage('https://images.unsplash.com/photo-1449824913935-59a10b8d2000')
  },
  {
    title: 'Rain City',
    category: 'Urban',
    image: formatImage('https://images.unsplash.com/photo-1519501025264-65ba15a82390')
  },
]

export const silentMountainPhotos: GalleryImage[] = [
  {
    title: 'Silent Mountains',
    category: 'Silent Mountains',
    image: formatImage('https://images.unsplash.com/photo-1506744038136-46273834b3fb')
  },
  {
    title: 'Misty Ridge',
    category: 'Silent Mountains',
    image: formatImage('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b')
  },
  {
    title: 'Snow Hush',
    category: 'Silent Mountains',
    image: formatImage('https://images.unsplash.com/photo-1464823063530-08f10ed1a2dd')
  },
  {
    title: 'Still Summit',
    category: 'Silent Mountains',
    image: formatImage('https://images.unsplash.com/photo-1454496522488-7a8e488e8606')
  },
  {
    title: 'Valley Fog',
    category: 'Silent Mountains',
    image: formatImage('https://images.unsplash.com/photo-1469474968028-56623f02e42e')
  },
  {
    title: 'Blue Range',
    category: 'Silent Mountains',
    image: formatImage('https://images.unsplash.com/photo-1439853949127-fa647821eba0')
  },
  {
    title: 'Remote Cabin',
    category: 'Silent Mountains',
    image: formatImage('https://images.unsplash.com/photo-1441974231531-c6227db76b6e')
  },
  {
    title: 'Alpine Reflection',
    category: 'Silent Mountains',
    image: formatImage('https://images.unsplash.com/photo-1500534314209-a25ddb2bd429')
  },
  {
    title: 'First Light Peak',
    category: 'Silent Mountains',
    image: formatImage('https://images.unsplash.com/photo-1511497584788-876760111969')
  },
  {
    title: 'Quiet Horizon',
    category: 'Silent Mountains',
    image: formatImage('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b')
  },
]

export const wildlifePhotos: GalleryImage[] = [
  {
    title: 'Wild Spirit',
    category: 'Wild Life',
    image: formatImage('https://images.unsplash.com/photo-1517849845537-4d257902454a')
  },
  {
    title: 'Lion Watch',
    category: 'Wild Life',
    image: formatImage('https://images.unsplash.com/photo-1546182990-dffeafbe841d')
  },
  {
    title: 'Elephant Walk',
    category: 'Wild Life',
    image: formatImage('https://images.unsplash.com/photo-1557050543-4d5f4e07ef46')
  },
  {
    title: 'Zebra Lines',
    category: 'Wild Life',
    image: formatImage('https://images.unsplash.com/photo-1516426122078-c23e76319801')
  },
  {
    title: 'Tiger Gaze',
    category: 'Wild Life',
    image: formatImage('https://images.unsplash.com/photo-1549366021-9f761d450615')
  },
  {
    title: 'Jungle Quiet',
    category: 'Wild Life',
    image: formatImage('https://images.unsplash.com/photo-1474511320723-9a56873867b5')
  },
  {
    title: 'Savannah Light',
    category: 'Wild Life',
    image: formatImage('https://images.unsplash.com/photo-1534177616072-ef7dc120449d')
  },
  {
    title: 'Bird Flight',
    category: 'Wild Life',
    image: formatImage('https://images.unsplash.com/photo-1444464666168-49d633b86797')
  },
  {
    title: 'Forest Deer',
    category: 'Wild Life',
    image: formatImage('https://images.unsplash.com/photo-1474511016488-006730c4ad1e')
  },
  {
    title: 'Monkey Pause',
    category: 'Wild Life',
    image: formatImage('https://images.unsplash.com/photo-1501706362039-c6e80948f11f')
  },
]

export const streetPhotos: GalleryImage[] = [
  {
    title: 'Broadway Motion',
    category: 'Street Photo',
    image: formatImage('https://images.unsplash.com/photo-1477959858617-67f85cf4f1df')
  },
  {
    title: 'Brooklyn Corner',
    category: 'Street Photo',
    image: formatImage('https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b')
  },
  {
    title: 'LA Heat',
    category: 'Street Photo',
    image: formatImage('https://images.unsplash.com/photo-1500534314209-a25ddb2bd429')
  },
  {
    title: 'Shanghai Crossing',
    category: 'Street Photo',
    image: formatImage('https://images.unsplash.com/photo-1549692520-acc6669e2f0c')
  },
  {
    title: 'Beijing Rhythm',
    category: 'Street Photo',
    image: formatImage('https://images.unsplash.com/photo-1508804185872-d7badad00f7d')
  },
  {
    title: 'City Lanterns',
    category: 'Street Photo',
    image: formatImage('https://images.unsplash.com/photo-1519501025264-65ba15a82390')
  },
  {
    title: 'Lagos Flow',
    category: 'Street Photo',
    image: formatImage('https://images.unsplash.com/photo-1519996529931-28324d5a630e')
  },
  {
    title: 'Nairobi Stories',
    category: 'Street Photo',
    image: formatImage('https://images.unsplash.com/photo-1516026672322-bc52d61a55d5')
  },
  {
    title: 'African Market',
    category: 'Street Photo',
    image: formatImage('https://images.unsplash.com/photo-1528127269322-539801943592')
  },
  {
    title: 'Candid Crossing',
    category: 'Street Photo',
    image: formatImage('https://images.unsplash.com/photo-1500534623283-312aade485b7')
  },
]

export const photoGroups = {
  weddingPhotos,
  portraitPhotos,
  travelShoots,
  fashionPhotos,
  eventCoveragePhotos,
  commercialBrandingPhotos,
  naturePhotos,
  urbanPhotos,
  silentMountainPhotos,
  wildlifePhotos,
  streetPhotos,
}

export type PhotoCategoryKey = keyof typeof photoGroups

export type PhotoCategory = {
  slug: string
  title: string
  description: string
  coverImage: string
  photos: GalleryImage[]
}

const categoryDefinitions: Array<{
  key: PhotoCategoryKey
  slug: string
  title: string
  description: string
  coverImage?: string
}> = [
    {
      key: 'naturePhotos',
      slug: 'nature',
      title: 'Nature',
      description: 'Landscapes, rivers, forests, and calm outdoor moments.',
    },
    {
      key: 'streetPhotos',
      slug: 'street-photo',
      title: 'Street Photo',
      description: 'Fast city motion, candid scenes, and everyday stories.',
    },
    {
      key: 'silentMountainPhotos',
      slug: 'silent-mountains',
      title: 'Silent Mountains',
      description: 'Misty ridges, alpine light, and wide scenic frames.',
    },
    {
      key: 'wildlifePhotos',
      slug: 'wild-life',
      title: 'Wild Life',
      description: 'Untamed movement and close encounters with nature.',
    },
    {
      key: 'fashionPhotos',
      slug: 'fashion-photos',
      title: 'Fashion Photos',
      description: 'Editorial styling, modern poses, and bold visual direction.',
    },
    {
      key: 'eventCoveragePhotos',
      slug: 'event-coverage',
      title: 'Event Coverage',
      description: 'Live energy, celebrations, stages, and crowd moments.',
    },
    {
      key: 'travelShoots',
      slug: 'travel-shoots',
      title: 'Travel Shoots',
      description: 'Destinations, movement, and visual stories from the road.',
    },
    {
      key: 'portraitPhotos',
      slug: 'portrait',
      title: 'Portrait',
      description: 'Expressive people-focused frames with mood and character.',
    },
    {
      key: 'commercialBrandingPhotos',
      slug: 'commercial-branding',
      title: 'Commercial Branding',
      description: 'Brand visuals, products, teams, and polished business imagery.',
    },
    {
      key: 'weddingPhotos',
      slug: 'wedding-photo',
      title: 'Wedding Photo',
      description: 'Ceremony highlights, romance, and timeless celebration moments.',
    },
  ]

export const galleryCategories: PhotoCategory[] = categoryDefinitions.map(
  ({ key, slug, title, description, coverImage }) => ({
    slug,
    title,
    description,
    coverImage: coverImage ?? photoGroups[key][0].image,
    photos: photoGroups[key],
  })
)

export const getPhotoCategoryBySlug = (slug: string) =>
  galleryCategories.find((category) => category.slug === slug)

export default photoGroups
