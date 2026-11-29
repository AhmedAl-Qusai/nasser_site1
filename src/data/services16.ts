export type Service = { id: string; title: string; desc: string; icon: string; link?: string; studio?: string; gallery?: string };

export const services16: Service[] = [
  { id: 'closets', studio: 'closets', title: 'حلول الخزائن', desc: 'خزائن ملابس بأبواب سحاب ومفصلية وزجاجية بتقسيمات ذكية.', icon: 'DoorClosed', link: '/products/closets/', gallery: '/portfolio/?cat=closets' },
  { id: 'bedrooms', studio: 'bedroom', title: 'غرف النوم', desc: 'تصميم وتصنيع غرف النوم الرئيسية والأطفال بهوية متناغمة.', icon: 'BedDouble', link: '/products/bedrooms/', gallery: '/portfolio/?cat=bedrooms' },
  { id: 'walkin', studio: 'walkin', title: 'غرف الملابس (Walk-in Closets)', desc: 'توزيع مدروس للرفوف والإكسسوارات مع إضاءة LED مدمجة.', icon: 'Shirt', link: '/products/walk-in-closets/', gallery: '/portfolio/?cat=walkin' },
  { id: 'tv', studio: 'tv', title: 'وحدات التلفزيون', desc: 'وحدات جدارية ومكتبات عصرية مع إخفاء تام للأسلاك.', icon: 'Tv', link: '/products/furniture/', gallery: '/portfolio/?cat=tv' },
  { id: 'display', studio: 'display', title: 'وحدات العرض والمكتبات', desc: 'تصميم عملي وأنيق للمكتبات ورفوف العرض.', icon: 'Library', link: '/products/furniture/', gallery: '/portfolio/?cat=display' },
  { id: 'coffee', studio: 'coffee', title: 'ركن القهوة (Coffee Corner)', desc: 'وحدات منظمة لاستغلال الزوايا ومنح الصالة لمسة ضيافة فاخرة.', icon: 'Coffee', link: '/blog/coffee-corner-design/', gallery: '/portfolio/?cat=coffee' },
  { id: 'entry', studio: 'entry', title: 'خزائن المداخل', desc: 'وحدات تنظيم للأحذية والمعاطف مع مقاعد جلوس مريحة.', icon: 'DoorOpen', link: '/blog/entryway-shoe-cabinets/', gallery: '/portfolio/?cat=entry' },
  { id: 'laundry', studio: 'laundry', title: 'قسم وحدات وخزائن الغسيل', desc: 'تفصيل وحدات وخزائن الغسيل والمغاسل بخامات متينة مقاومة للماء والرطوبة وتنظيم ذكي للمساحات.', icon: 'WashingMachine', link: '/blog/laundry-room-cabinets/', gallery: '/portfolio/?cat=laundry' },
  { id: 'cladding', studio: 'cladding', title: 'التكسيات الخشبية والديكور الجداري', desc: 'خيارات متنوعة من بديل الخشب والتكسيات الطبيعية والرخامية.', icon: 'Layers', link: '/blog/wood-cladding-wall-decor/', gallery: '/portfolio/?cat=cladding' },
  { id: 'furniture', studio: 'furniture', title: 'الأثاث المخصص', desc: 'تفصيل الطاولات والستائر والكنب والكراسي بتناغم كامل مع هوية منزلك.', icon: 'Armchair', link: '/products/furniture/', gallery: '/portfolio/?cat=furniture' },
  { id: 'renovation', studio: 'renovation', title: 'أعمال الترميم والتطوير الداخلي', desc: 'حلول تجديد شاملة للمساحات السكنية والتجارية.', icon: 'Hammer', link: '/blog/interior-renovation-development/' },
  { id: 'kitchens', studio: 'kitchens', title: 'حلول المطابخ', desc: 'مطابخ عصرية تجمع بين الجمال العملي ومتانة الاستخدام اليومي.', icon: 'CookingPot', link: '/blog/modern-kitchens-eastern-province/' },
  { id: 'commercial', studio: 'commercial', title: 'القطاع التجاري والضيافة', desc: 'تأثيث وتجهيز المحلات والمكاتب والفنادق والمقاهي.', icon: 'Store', link: '/blog/commercial-hospitality-fitout/' },
  { id: 'pocket', studio: 'pocket', title: 'أبواب السحب المخفي', desc: 'أبواب منزلقة مخفية بتصميم أنيق توفّر مساحة الفتح وتتناسق مع الجدار.', icon: 'MoveHorizontal', link: '/blog/concealed-pocket-doors/' },
];
