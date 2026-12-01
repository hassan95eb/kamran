export type Category = 'Film' | 'Theatre' | 'Acting' | 'Television'
export interface Still { src: string; alt: string }
export interface Project {
  slug: string; title: string; titleFa: string; year: number; role: string; category: Category
  format: string; duration?: string; logline: string; synopsis: string[]; cover?: Still; stills: Still[]
  credits: { role: string; name: string }[]; featured?: boolean; source?: string
  fa: { role: string; format: string; duration?: string; logline: string; synopsis: string[]; coverAlt: string; stillsAlt: string[]; credits: { role: string; name: string }[] }
}
const profile = 'https://fa.everybodywiki.com/کامران_حسین_زاده'
const person = 'Kamran Hosseinzadeh'
const personFa = 'کامران حسین‌زاده'
function credit(slug: string, title: string, titleFa: string, year: number, role: string, roleFa: string, category: Category, format: string, formatFa: string, description: string, descriptionFa: string, source = profile): Project {
  return { slug, title, titleFa, year, role, category, format, logline: description, synopsis: [], stills: [], source, credits: [{ role, name: person }], fa: { role: roleFa, format: formatFa, logline: descriptionFa, synopsis: [], coverAlt: '', stillsAlt: [], credits: [{ role: roleFa, name: personFa }] } }
}
// Documented credits only; production imagery will be added when approved.
export const projects: Project[] = [
  credit('good-bad-love', 'Good, Bad, Love', 'خوب، بد، عشق', 2024, 'Producer', 'تهیه‌کننده', 'Theatre', 'Stage production', 'نمایش صحنه‌ای', 'A theatrical comedy directed by Ali Kokhjam and staged at Shahrzad Theatre.', 'کمدی نمایشی به کارگردانی علی کخجام در پردیس تئاتر شهرزاد.', 'https://www.tasnimnews.ir/fa/news/1403/10/04/3225203'),
  credit('cat-on-a-hot-tin-roof', 'Cat on a Hot Tin Roof', 'گربه روی شیروانی داغ', 2024, 'Producer', 'تهیه‌کننده', 'Theatre', 'Stage production', 'نمایش صحنه‌ای', 'A production of Tennessee Williams’s play directed by Mehdi Asgharian at the Entezami Theatre.', 'اجرای نمایشنامهٔ تنسی ویلیامز به کارگردانی مهدی اصغریان در تالار استاد انتظامی.', 'https://khabarfarsi.com/u/186839019'),
  {
    slug: 'latent-for-her', title: 'Latent (for her)', titleFa: 'مکنون', year: 2023,
    role: 'Director / Producer', category: 'Film', format: 'Short film', featured: true,
    logline: 'A short film exploring the social and cultural forces that can conceal a woman’s individuality.',
    synopsis: ['Through the metaphor of a pearl enclosed in a shell, Latent (for her) reflects on the ways nature, society, politics and religion can shape women’s lives.'],
    stills: [], source: 'https://nournews.ir/fa/news/205216',
    credits: [{ role: 'Director', name: person }, { role: 'Screenplay', name: 'Ahmad Kia' }, { role: 'Cinematography', name: 'Asad Atashbeigi' }, { role: 'Editing', name: 'Soheil Touran' }, { role: 'Sound', name: 'Ali Nouri' }, { role: 'Producer', name: person }],
    fa: { role: 'کارگردان / تهیه‌کننده', format: 'فیلم کوتاه', logline: 'فیلمی کوتاه دربارهٔ نیروهای اجتماعی و فرهنگی که می‌توانند هویت فردی زنان را پنهان کنند.', synopsis: ['مکنون با استعارهٔ مرواریدی درون صدف، به تأثیر طبیعت، جامعه، سیاست و مذهب بر زندگی زنان می‌پردازد.'], coverAlt: '', stillsAlt: [], credits: [{ role: 'کارگردان', name: personFa }, { role: 'فیلم‌نامه', name: 'احمد کیا' }, { role: 'مدیر فیلم‌برداری', name: 'اسد آتش‌بیگی' }, { role: 'تدوین', name: 'سهیل توران' }, { role: 'صدا', name: 'علی نوری' }, { role: 'تهیه‌کننده', name: personFa }] },
  },
  credit('mah-cheragh', 'Mah Cheragh', 'ماهچراغ', 2023, 'Actor', 'بازیگر', 'Television', 'Television series', 'مجموعهٔ تلویزیونی', 'Acting credit in season three of the Iranian television series.', 'بازیگری در فصل سوم مجموعهٔ تلویزیونی ماهچراغ.'),
  credit('24-frames', '24 Frames', '۲۴ فریم', 2017, 'Second Assistant Director', 'دستیار دوم کارگردان', 'Film', 'Feature film', 'فیلم بلند', 'A collaboration on Abbas Kiarostami’s film in the directing department.', 'همکاری در گروه کارگردانی فیلم عباس کیارستمی.'),
  credit('hussein-who-said-no', 'Hussein, Who Said No', 'رستاخیز', 2014, 'Actor', 'بازیگر', 'Acting', 'Feature film', 'فیلم بلند', 'Acting credit in the historical film directed by Ahmad Reza Darvish.', 'بازیگری در فیلم تاریخی به کارگردانی احمدرضا درویش.'),
  credit('like-someone-in-love', 'Like Someone in Love', 'مثل یک عاشق', 2012, 'Trainee Assistant Director', 'کارآموز دستیار کارگردان', 'Film', 'Feature film', 'فیلم بلند', 'A collaboration with Abbas Kiarostami as a trainee assistant director.', 'همکاری با عباس کیارستمی در مقام کارآموز دستیار کارگردان.'),
]
export const getProject = (slug: string) => projects.find(p => p.slug === slug)
export const featuredProject = projects.find(p => p.featured)!
export const categories: Category[] = ['Film', 'Theatre', 'Acting', 'Television']
export const categoryFa: Record<Category | 'All', string> = { All: 'همه', Film: 'فیلم', Theatre: 'تئاتر', Acting: 'بازیگری', Television: 'تلویزیون' }
export interface CreditEntry { title: string; titleFa: string; year: number; role: string; roleFa: string; note?: string; noteFa?: string }
export const filmographyGroupsFa: Record<string, string> = { Film: 'سینما', Theatre: 'تئاتر', Television: 'تلویزیون' }
const toCredit = (p: Project): CreditEntry => ({ title: p.title, titleFa: p.titleFa, year: p.year, role: p.role, roleFa: p.fa.role })
export const filmography: Record<string, CreditEntry[]> = {
  Film: projects.filter(p => p.category === 'Film' || p.category === 'Acting').map(toCredit),
  Theatre: projects.filter(p => p.category === 'Theatre').map(toCredit),
  Television: projects.filter(p => p.category === 'Television').map(toCredit),
}
