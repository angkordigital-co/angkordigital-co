export interface BlogPost {
  slug: string;
  title: string;
  titleKh: string;
  excerpt: string;
  excerptKh: string;
  content: string;
  contentKh: string;
  author: string;
  authorRole: string;
  authorRoleKh: string;
  authorImage: string;
  date: string;
  readTime: string;
  readTimeKh: string;
  category: string;
  categoryKh: string;
  image: string;
  imageAlt: string;
  imageAltKh: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "ai-transforming-web-development-2026",
    title: "How AI is Transforming Web Development in 2026",
    titleKh: "របៀបដែល AI កំពុងផ្លាស់ប្តូរការអភិវឌ្ឍន៍គេហទំព័រក្នុងឆ្នាំ 2026",
    excerpt: "Discover how artificial intelligence is revolutionizing the way we build websites and applications, making development faster and more efficient than ever.",
    excerptKh: "ស្វែងយល់ពីរបៀបដែលបញ្ញាសិប្បនិម្មិតកំពុងធ្វើបដិវត្តន៍របៀបដែលយើងបង្កើតគេហទំព័រ និងកម្មវិធី ធ្វើឱ្យការអភិវឌ្ឍន៍លឿន និងមានប្រសិទ្ធភាពជាងពេលមុន។",
    content: `
## The AI Revolution in Web Development

Artificial intelligence has fundamentally changed how we approach web development. At Angkor Digital, we've embraced AI-first development practices that allow us to deliver premium quality at 60-70% lower costs.

### Key AI Tools We Use

1. **AI Code Assistants** - Help write, review, and optimize code
2. **Automated Testing** - AI-powered test generation and bug detection
3. **Design-to-Code** - Converting designs into production-ready code
4. **Content Generation** - AI-assisted copywriting and translations

### Benefits for Our Clients

- **Faster Delivery**: What used to take 6-8 weeks now takes 3-4 weeks
- **Lower Costs**: AI acceleration passes savings directly to you
- **Higher Quality**: Automated code review catches issues early
- **Modern Stack**: Always using the latest technologies

### The Future is AI-First

As we move through 2026, AI integration in web development will only accelerate. Companies that embrace these tools now will have a significant competitive advantage.

Contact us to learn how AI-first development can benefit your next project.
    `,
    contentKh: `
## បដិវត្តន៍ AI ក្នុងការអភិវឌ្ឍន៍គេហទំព័រ

បញ្ញាសិប្បនិម្មិតបានផ្លាស់ប្តូរជាមូលដ្ឋាននូវរបៀបដែលយើងចូលទៅកាន់ការអភិវឌ្ឍន៍គេហទំព័រ។ នៅ Angkor Digital យើងបានទទួលយកការអនុវត្តការអភិវឌ្ឍន៍ AI-first ដែលអនុញ្ញាតឱ្យយើងផ្តល់គុណភាពពិសេសក្នុងតម្លៃទាប 60-70%។

### ឧបករណ៍ AI សំខាន់ៗដែលយើងប្រើ

1. **ជំនួយការកូដ AI** - ជួយសរសេរ ពិនិត្យ និងធ្វើឱ្យកូដប្រសើរឡើង
2. **ការធ្វើតេស្តស្វ័យប្រវត្តិ** - ការបង្កើតតេស្ត និងការរកកំហុសដោយ AI
3. **ការរចនាទៅកូដ** - បំលែងការរចនាទៅជាកូដត្រៀមផលិតកម្ម
4. **ការបង្កើតមាតិកា** - ការសរសេរ និងការបកប្រែដោយជំនួយ AI

### អត្ថប្រយោជន៍សម្រាប់អតិថិជនរបស់យើង

- **ការផ្តល់លឿនជាងមុន**: អ្វីដែលធ្លាប់ចំណាយ 6-8 សប្តាហ៍ ឥឡូវចំណាយត្រឹម 3-4 សប្តាហ៍
- **តម្លៃទាបជាង**: ការបង្កើនល្បឿន AI បញ្ជូនការសន្សំដោយផ្ទាល់ទៅអ្នក
- **គុណភាពខ្ពស់ជាង**: ការពិនិត្យកូដស្វ័យប្រវត្តិចាប់បញ្ហាមុន
- **បច្ចេកវិទ្យាទំនើប**: តែងតែប្រើបច្ចេកវិទ្យាចុងក្រោយបំផុត

ទាក់ទងយើងដើម្បីស្វែងយល់ពីរបៀបដែលការអភិវឌ្ឍន៍ AI-first អាចផ្តល់អត្ថប្រយោជន៍ដល់គម្រោងបន្ទាប់របស់អ្នក។
    `,
    author: "Angkor Digital Team",
    authorRole: "Development Team",
    authorRoleKh: "ក្រុមអភិវឌ្ឍន៍",
    authorImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=96&h=96&fit=crop&crop=faces",
    date: "2026-01-28",
    readTime: "5 min read",
    readTimeKh: "អាន 5 នាទី",
    category: "Technology",
    categoryKh: "បច្ចេកវិទ្យា",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=630&fit=crop",
    imageAlt: "AI and web development visualization",
    imageAltKh: "រូបភាពនៃ AI និងការអភិវឌ្ឍន៍គេហទំព័រ",
  },
  {
    slug: "building-brand-identity-cambodia",
    title: "Building a Strong Brand Identity in Cambodia",
    titleKh: "ការកសាងអត្តសញ្ញាណម៉ាកយីហោរឹងមាំនៅកម្ពុជា",
    excerpt: "Learn the essential elements of creating a memorable brand that resonates with Cambodian audiences while maintaining international appeal.",
    excerptKh: "រៀនពីធាតុសំខាន់ៗនៃការបង្កើតម៉ាកយីហោដែលគួរចងចាំដែលឆ្លើយតបជាមួយទស្សនិកជនកម្ពុជា ខណៈពេលដែលរក្សាការទាក់ទាញអន្តរជាតិ។",
    content: `
## Why Brand Identity Matters

In Cambodia's rapidly growing digital economy, a strong brand identity is essential for standing out from the competition.

### Key Elements of Brand Identity

1. **Logo Design** - Your visual cornerstone
2. **Color Palette** - Colors that evoke the right emotions
3. **Typography** - Fonts that speak your brand's voice
4. **Brand Voice** - Consistent messaging across all channels

### Cambodia-Specific Considerations

- **Bilingual Design**: Ensure your brand works in both Khmer and English
- **Cultural Sensitivity**: Respect local traditions and values
- **Mobile-First**: Most Cambodians access the internet via mobile
- **Social Media**: Facebook and Telegram are dominant platforms

### Our Approach

At Angkor Digital, we blend international design standards with local cultural understanding to create brands that truly connect with your audience.
    `,
    contentKh: `
## ហេតុអ្វីបានជាអត្តសញ្ញាណម៉ាកយីហោមានសារៈសំខាន់

នៅក្នុងសេដ្ឋកិច្ចឌីជីថលដែលកំពុងរីកចម្រើនយ៉ាងឆាប់រហ័សរបស់កម្ពុជា អត្តសញ្ញាណម៉ាកយីហោរឹងមាំគឺចាំបាច់សម្រាប់ការលេចធ្លោពីការប្រកួតប្រជែង។

### ធាតុសំខាន់ៗនៃអត្តសញ្ញាណម៉ាកយីហោ

1. **ការរចនាឡូហ្គោ** - មូលដ្ឋានគ្រឹះដែលមើលឃើញរបស់អ្នក
2. **ក្ដារពណ៌** - ពណ៌ដែលបង្កើតអារម្មណ៍ត្រឹមត្រូវ
3. **អក្សរវិទ្យា** - ពុម្ពអក្សរដែលនិយាយសំឡេងម៉ាកយីហោរបស់អ្នក
4. **សំឡេងម៉ាកយីហោ** - សារជាប់លាប់នៅគ្រប់បណ្តាញទាំងអស់

### ការពិចារណាជាក់លាក់សម្រាប់កម្ពុជា

- **ការរចនាពីរភាសា**: ធានាថាម៉ាកយីហោរបស់អ្នកដំណើរការទាំងភាសាខ្មែរ និងអង់គ្លេស
- **ភាពរសើបវប្បធម៌**: គោរពប្រពៃណី និងតម្លៃក្នុងស្រុក
- **ចល័តជាមុន**: ជនជាតិកម្ពុជាភាគច្រើនចូលប្រើអ៊ីនធឺណិតតាមទូរស័ព្ទចល័ត
- **បណ្តាញសង្គម**: Facebook និង Telegram គឺជាវេទិកាលេចធ្លោ

នៅ Angkor Digital យើងលាយបញ្ចូលស្តង់ដាររចនាអន្តរជាតិជាមួយការយល់ដឹងវប្បធម៌ក្នុងស្រុកដើម្បីបង្កើតម៉ាកយីហោដែលភ្ជាប់យ៉ាងពិតប្រាកដជាមួយទស្សនិកជនរបស់អ្នក។
    `,
    author: "Angkor Digital Team",
    authorRole: "Branding Team",
    authorRoleKh: "ក្រុមម៉ាកយីហោ",
    authorImage: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=96&h=96&fit=crop&crop=faces",
    date: "2026-01-20",
    readTime: "4 min read",
    readTimeKh: "អាន 4 នាទី",
    category: "Branding",
    categoryKh: "ម៉ាកយីហោ",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&h=630&fit=crop",
    imageAlt: "Brand identity design process",
    imageAltKh: "ដំណើរការរចនាអត្តសញ្ញាណម៉ាកយីហោ",
  },
  {
    slug: "mobile-app-development-guide",
    title: "Complete Guide to Mobile App Development",
    titleKh: "មគ្គុទ្ទេសក៍ពេញលេញសម្រាប់ការអភិវឌ្ឍន៍កម្មវិធីទូរស័ព្ទ",
    excerpt: "Everything you need to know about developing mobile applications, from planning to launch, for businesses in Cambodia and Southeast Asia.",
    excerptKh: "អ្វីគ្រប់យ៉ាងដែលអ្នកត្រូវដឹងអំពីការអភិវឌ្ឍន៍កម្មវិធីទូរស័ព្ទ ចាប់ពីការរៀបចំផែនការដល់ការបើកដំណើរការ សម្រាប់អាជីវកម្មនៅកម្ពុជា និងអាស៊ីអាគ្នេយ៍។",
    content: `
## Planning Your Mobile App

Before writing any code, proper planning is essential for success.

### Native vs Cross-Platform

- **Native (iOS/Android)**: Best performance, higher cost
- **Cross-Platform (React Native/Flutter)**: Single codebase, faster development
- **Progressive Web Apps**: Web-based, works on all devices

### Our Recommendation

For most businesses in Cambodia, we recommend React Native or Flutter. This approach allows you to launch on both iOS and Android with a single codebase, significantly reducing development time and costs.

### Development Process

1. **Discovery**: Understanding your needs and goals
2. **Design**: UI/UX design with user testing
3. **Development**: Agile sprints with regular updates
4. **Testing**: Comprehensive QA across devices
5. **Launch**: App store submission and optimization
6. **Maintenance**: Ongoing updates and support
    `,
    contentKh: `
## ការរៀបចំផែនការកម្មវិធីទូរស័ព្ទរបស់អ្នក

មុនពេលសរសេរកូដណាមួយ ការរៀបចំផែនការត្រឹមត្រូវគឺចាំបាច់សម្រាប់ភាពជោគជ័យ។

### Native ទល់នឹង Cross-Platform

- **Native (iOS/Android)**: ដំណើរការល្អបំផុត តម្លៃខ្ពស់ជាង
- **Cross-Platform (React Native/Flutter)**: មូលដ្ឋានកូដតែមួយ ការអភិវឌ្ឍន៍លឿនជាង
- **Progressive Web Apps**: ផ្អែកលើគេហទំព័រ ដំណើរការលើឧបករណ៍ទាំងអស់

### អនុសាសន៍របស់យើង

សម្រាប់អាជីវកម្មភាគច្រើនក្នុងប្រទេសកម្ពុជា យើងណែនាំ React Native ឬ Flutter។ វិធីសាស្រ្តនេះអនុញ្ញាតឱ្យអ្នកបើកដំណើរការទាំង iOS និង Android ជាមួយមូលដ្ឋានកូដតែមួយ កាត់បន្ថយពេលវេលា និងតម្លៃអភិវឌ្ឍន៍យ៉ាងខ្លាំង។

### ដំណើរការអភិវឌ្ឍន៍

1. **ការស្វែងយល់**: ការយល់ដឹងពីតម្រូវការ និងគោលដៅរបស់អ្នក
2. **ការរចនា**: ការរចនា UI/UX ជាមួយការធ្វើតេស្តអ្នកប្រើប្រាស់
3. **ការអភិវឌ្ឍន៍**: Agile sprints ជាមួយការធ្វើបច្ចុប្បន្នភាពទៀងទាត់
4. **ការធ្វើតេស្ត**: QA ទូលំទូលាយនៅលើឧបករណ៍ទាំងអស់
5. **ការបើកដំណើរការ**: ការដាក់ស្នើ និងការធ្វើឱ្យប្រសើរឡើង App Store
6. **ការថែទាំ**: ការធ្វើបច្ចុប្បន្នភាព និងការគាំទ្រជាបន្តបន្ទាប់
    `,
    author: "Angkor Digital Team",
    authorRole: "Mobile Team",
    authorRoleKh: "ក្រុមកម្មវិធីទូរស័ព្ទ",
    authorImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&fit=crop&crop=faces",
    date: "2026-01-15",
    readTime: "6 min read",
    readTimeKh: "អាន 6 នាទី",
    category: "Development",
    categoryKh: "ការអភិវឌ្ឍន៍",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&h=630&fit=crop",
    imageAlt: "Mobile app development process",
    imageAltKh: "ដំណើរការអភិវឌ្ឍន៍កម្មវិធីទូរស័ព្ទ",
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getAllBlogSlugs(): string[] {
  return blogPosts.map((post) => post.slug);
}
