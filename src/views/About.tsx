import { Reveal } from '../components/Reveal'
import { useLang } from '../i18n'

const timeline = [
  { year: 2009, text: 'Begins professional work in film and television.', fa: 'آغاز فعالیت حرفه‌ای در سینما و تلویزیون.' },
  { year: 2012, text: 'Works on Like Someone in Love with Abbas Kiarostami as trainee assistant director.', fa: 'همکاری با عباس کیارستمی در فیلم «مثل یک عاشق» در مقام کارآموز دستیار کارگردان.' },
  { year: 2014, text: 'Acts in Hussein, Who Said No, directed by Ahmad Reza Darvish.', fa: 'بازیگری در «رستاخیز» به کارگردانی احمدرضا درویش.' },
  { year: 2017, text: 'Second assistant director on 24 Frames.', fa: 'دستیار دوم کارگردان در «۲۴ فریم».' },
  { year: 2023, text: 'Directs and produces the short film Latent (for her).', fa: 'کارگردانی و تهیه‌کنندگی فیلم کوتاه «مکنون».' },
  { year: 2024, text: 'Produces the stage works Good, Bad, Love and Cat on a Hot Tin Roof.', fa: 'تهیه‌کنندگی نمایش‌های «خوب، بد، عشق» و «گربه روی شیروانی داغ».' },
]

export function About() {
  const { t, n } = useLang()
  return (
    <section className="mx-auto max-w-[1400px] px-6 pb-32 pt-36 md:px-12 md:pt-48">
      <header className="border-b hairline pb-12">
        <p className="eyebrow flex items-center gap-3 text-mist"><span className="h-px w-8 bg-signal" />{t('Portrait', 'چهره')}</p>
        <h1 className="mt-6 font-display text-6xl leading-[0.95] text-bone md:text-8xl">{t('About', 'درباره')}</h1>
      </header>
      <div className="grid gap-12 py-16 md:grid-cols-12 md:py-24">
        <Reveal className="md:col-span-5">
          <div className="relative flex aspect-[4/5] flex-col justify-end overflow-hidden bg-graphite p-8">
            <span className="absolute start-8 top-8 h-2 w-2 bg-signal" />
            <span className="font-display text-[clamp(4rem,9vw,8rem)] leading-none text-bone/80 rtl:self-center rtl:text-[clamp(3rem,7vw,6rem)]" aria-hidden>{t('K—H', 'ک—ح')}</span>
            <span className="mt-6 border-t hairline pt-4 font-mono text-xs text-mist">{t('Kamran Hosseinzadeh', 'کامران حسین‌زاده')}</span>
          </div>
        </Reveal>
        <Reveal className="md:col-span-7" delay={120}>
          <p className="font-display text-3xl leading-[1.4] text-bone md:text-[2.5rem]">
            {t('Kamran Hosseinzadeh is an Iranian director, writer, actor and producer working across cinema, theatre and television.', 'کامران حسین‌زاده کارگردان، نویسنده، بازیگر و تهیه‌کنندهٔ ایرانی در حوزه‌های سینما، تئاتر و تلویزیون است.')}
          </p>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-mist rtl:leading-[1.95]">
            <p>{t('He holds a master’s degree in cinema and studied under Abbas Kiarostami. His professional work began in 2009, and his directing-department credits include Like Someone in Love and 24 Frames.', 'او دارای مدرک کارشناسی ارشد سینما و از شاگردان عباس کیارستمی است. فعالیت حرفه‌ای‌اش از سال ۲۰۰۹ آغاز شده و در گروه کارگردانی فیلم‌های «مثل یک عاشق» و «۲۴ فریم» همکاری داشته است.')}</p>
            <p>{t('His work also includes acting in Hussein, Who Said No, directing and producing the short film Latent (for her), and producing theatre in Tehran.', 'در کارنامهٔ او بازیگری در «رستاخیز»، کارگردانی و تهیه‌کنندگی فیلم کوتاه «مکنون» و تهیه‌کنندگی آثار نمایشی در تهران دیده می‌شود.')}</p>
            <a className="text-sm underline underline-offset-4" href="https://about.me/kamran.hosseinzadeh" target="_blank" rel="noreferrer">{t('Professional profile', 'پروفایل حرفه‌ای')}</a>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-12 gap-y-6 border-t hairline pt-8">
            <Stat k={t('Working since', 'فعالیت از')} v={n(2009)} />
            <Stat k={t('Disciplines', 'حوزه‌ها')} v={t('Film · Theatre · Television', 'سینما · تئاتر · تلویزیون')} />
          </div>
        </Reveal>
      </div>
      <div className="grid gap-12 border-t hairline py-16 md:grid-cols-12 md:py-24">
        <Reveal className="md:col-span-3"><p className="eyebrow text-steel">{t('Trajectory', 'مسیر')}</p><h2 className="mt-4 font-display text-4xl text-bone">{t('Milestones', 'نقطه‌های عطف')}</h2></Reveal>
        <div className="md:col-span-9">{timeline.map((m, i) => <Reveal key={m.year} delay={i * 80}><div className="group flex gap-8 border-t hairline py-6"><span className="w-16 shrink-0 font-mono text-sm text-signal">{n(m.year)}</span><p className="text-lg leading-relaxed text-mist">{t(m.text, m.fa)}</p></div></Reveal>)}</div>
      </div>
    </section>
  )
}
function Stat({ k, v }: { k: string; v: string }) {
  return <div><p className="eyebrow text-steel">{k}</p><p className="mt-2 text-lg text-bone">{v}</p></div>
}
