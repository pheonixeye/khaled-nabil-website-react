const fs = require('fs');
const path = require('path');
const PocketBase = require('pocketbase/cjs');

// Read .env file manually
const envPath = path.resolve(__dirname, '../.env');
const envContent = fs.readFileSync(envPath, 'utf8');
const env = {};
for (const line of envContent.split('\n')) {
  const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
  if (match) {
    let value = match[2] || '';
    if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
    if (value.startsWith("'") && value.endsWith("'")) value = value.slice(1, -1);
    env[match[1]] = value;
  }
}

const pbUrl = env.VITE_POCKETBASE_URL || 'https://kn-pb.kareemzaher.com';
const adminEmail = env.VITE_POCKETBASE_ADMIN_EMAIL;
const adminPassword = env.VITE_POCKETBASE_ADMIN_PASSWORD;

const servicesData = [
  {
    key: 'hair_transplant',
    title_en: 'Hair Transplant',
    title_ar: 'زراعة الشعر',
    description_en: 'Advanced hair restoration surgery using the latest techniques for natural-looking results.',
    description_ar: 'جراحة متقدمة لاستعادة الشعر باستخدام أحدث التقنيات للحصول على نتائج طبيعية.',
    icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z',
    order: 1,
    active: true,
  },
  {
    key: 'fue',
    title_en: 'FUE (Follicular Unit Extraction)',
    title_ar: 'FUE (استخراج الوحدات البصيلية)',
    description_en: 'Minimally invasive hair transplant method with no linear scarring and faster recovery.',
    description_ar: 'طريقة زراعة شعر طفيفة التوغل بدون ندبات خطية وتعافٍ أسرع.',
    icon: 'M22 12h-4l-3 9L9 3l-3 9H2',
    order: 2,
    active: true,
  },
  {
    key: 'fut',
    title_en: 'FUT (Follicular Unit Transplant)',
    title_ar: 'FUT (زراعة الوحدات البصيلية)',
    description_en: 'Strip harvesting technique ideal for large-area coverage in a single session.',
    description_ar: 'تقنية الشريحة مثالية لتغطية المناطق الكبيرة في جلسة واحدة.',
    icon: 'M22 12h-4l-3 9L9 3l-3 9H2',
    order: 3,
    active: true,
  },
  {
    key: 'prp',
    title_en: 'PRP Therapy',
    title_ar: 'العلاج بالبلازما الغنية بالصفائح',
    description_en: 'Platelet-rich plasma injections to stimulate hair growth and enhance healing.',
    description_ar: 'حقن بلازما غنية بالصفائح لتحفيز نمو الشعر وتعزيز الشفاء.',
    icon: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z',
    order: 4,
    active: true,
  },
  {
    key: 'rhinoplasty',
    title_en: 'Rhinoplasty',
    title_ar: 'تجميل الأنف',
    description_en: 'Expert nose reshaping surgery for improved aesthetics and balanced facial harmony.',
    description_ar: 'جراحة إعادة تشكيل الأنف بخبرة لتحسين المظهر الجمالي والتناسق الوجهي.',
    icon: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z',
    order: 5,
    active: true,
  },
  {
    key: 'facelift',
    title_en: 'Facelift',
    title_ar: 'شد الوجه',
    description_en: 'Surgical facial rejuvenation to restore youthful contours and reduce signs of aging.',
    description_ar: 'تجديد جراحي للوجه لاستعادة ملامح الشباب وتقليل علامات التقدم في السن.',
    icon: 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z',
    order: 6,
    active: true,
  },
  {
    key: 'botox',
    title_en: 'Botox',
    title_ar: 'البوتوكس',
    description_en: 'Non-surgical wrinkle reduction for a smoother, refreshed appearance.',
    description_ar: 'تقليل التجاعيد بدون جراحة للحصول على مظهر أكثر نعومة وانتعاشاً.',
    icon: 'M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2',
    order: 7,
    active: true,
  },
];

async function seed() {
  const pb = new PocketBase(pbUrl);
  try {
    console.log('Connecting to PocketBase:', pbUrl);
    await pb.admins.authWithPassword(adminEmail, adminPassword);
    console.log('Admin authenticated successfully');

    const existing = await pb.collection('services').getFullList();
    console.log(`Found ${existing.length} existing service items.`);

    for (const item of servicesData) {
      const found = existing.find(e => e.key === item.key);
      if (found) {
        console.log(`Updating service: ${item.key} (${found.id})`);
        await pb.collection('services').update(found.id, item);
      } else {
        console.log(`Creating service: ${item.key}`);
        const res = await pb.collection('services').create(item);
        console.log(`Created service: ${item.key} -> id: ${res.id}`);
      }
    }

    const allServices = await pb.collection('services').getFullList({ sort: 'order' });
    console.log(`Successfully verified ${allServices.length} services in PocketBase:`);
    allServices.forEach(s => console.log(` - [${s.order}] ${s.key}: ${s.title_en} / ${s.title_ar}`));
  } catch (err) {
    console.error('Error running seed script:', err);
    process.exit(1);
  }
}

seed();
