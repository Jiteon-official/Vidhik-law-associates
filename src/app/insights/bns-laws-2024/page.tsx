import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import OptimizedImage from '@/components/OptimizedImage';

const title = 'Understanding the New BNS (Bharatiya Nyaya Sanhita): Key Changes';
const description =
  'Learn about the Bharatiya Nyaya Sanhita, 2023, its major changes from the IPC, and what the transition means for citizens and legal professionals.';
const articleUrl = 'https://vidhiklaw.jiteon.in/insights/bns-laws-2024';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: articleUrl },
  openGraph: {
    title,
    description,
    url: articleUrl,
    type: 'article',
    images: [{ url: '/images/insights/bns-article.webp', width: 1200, height: 675, alt: title }],
  },
};

const sectionClass = 'space-y-5';
const paragraphClass = 'text-[15px] leading-8 text-foreground/80';
const listClass = 'list-disc space-y-2 pl-6 text-[15px] leading-8 text-foreground/80 marker:text-secondary';
const subheadingClass = 'font-serif text-xl text-primary md:text-2xl';

export default function BnsArticlePage() {
  return (
    <main className="min-h-screen bg-background px-6 pb-24 pt-32 md:px-[5vw]">
      <article className="mx-auto max-w-4xl">
        <Link
          href="/insights"
          className="mb-10 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary transition-colors hover:text-secondary"
        >
          <ArrowLeft size={16} /> Back to Legal Insights
        </Link>

        <header className="mb-10">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-secondary">
            Criminal Defense
          </p>
          <h1 className="mb-6 font-serif text-[clamp(36px,5vw,60px)] font-light leading-tight text-primary">
            {title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-foreground/60">
            <span className="inline-flex items-center gap-2">
              <Calendar size={15} /> In force since July 1, 2024
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock size={15} /> 7 min read
            </span>
          </div>
        </header>

        <OptimizedImage
          src="/images/insights/bns-article.webp"
          alt="Understanding the New BNS (Bharatiya Nyaya Sanhita)"
          width={1200}
          height={675}
          sizes="(max-width: 896px) 100vw, 896px"
          fallback="article"
          preload
          className="mb-12 h-auto w-full"
        />

        <div className="space-y-12">
          <section className={sectionClass}>
            <h2 className={subheadingClass}>Introduction</h2>
            <p className={paragraphClass}>
              India&apos;s criminal justice system has undergone a significant transformation with the
              introduction of the Bharatiya Nyaya Sanhita, 2023 (BNS). Replacing the Indian Penal Code,
              1860 (IPC), the BNS represents an important step towards modernising India&apos;s
              substantive criminal law framework.
            </p>
            <p className={paragraphClass}>
              The new legislation came into effect on <strong>1 July 2024</strong>, introducing several
              changes to the way criminal offences are defined, categorised and punished in India.
            </p>
            <p className={paragraphClass}>
              For citizens, legal professionals and law enforcement agencies, understanding these
              changes is essential to navigating the evolving criminal justice system.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>1. What Is the Bharatiya Nyaya Sanhita (BNS)?</h2>
            <p className={paragraphClass}>
              The Bharatiya Nyaya Sanhita, 2023 is India&apos;s new principal legislation dealing with
              criminal offences and their punishments.
            </p>
            <p className={paragraphClass}>
              It replaces the Indian Penal Code, 1860, which had governed substantive criminal law in
              India for more than 160 years.
            </p>
            <p className={paragraphClass}>The BNS aims to:</p>
            <ul className={listClass}>
              <li>Modernise criminal laws to address contemporary challenges.</li>
              <li>Introduce provisions dealing with organised crime and terrorism.</li>
              <li>Strengthen provisions relating to crimes against women and children.</li>
              <li>Recognise emerging forms of criminal activity.</li>
              <li>Reform the structure and classification of criminal offences.</li>
            </ul>
            <p className={paragraphClass}>
              The legislation is part of three new criminal laws introduced alongside the Bharatiya
              Nagarik Suraksha Sanhita (BNSS) and the Bharatiya Sakshya Adhiniyam (BSA).
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>2. Major Changes Introduced Under BNS</h2>

            <div className="space-y-3">
              <h3 className="font-serif text-lg text-primary">A. Introduction of Community Service as a Punishment</h3>
              <p className={paragraphClass}>
                One of the notable changes under the BNS is the formal introduction of community
                service as a punishment for certain offences.
              </p>
              <p className={paragraphClass}>
                Under Section 4, community service is recognised as one of the available forms of
                punishment. It applies to specified offences, including certain cases of:
              </p>
              <ul className={listClass}>
                <li>Petty theft under prescribed circumstances.</li>
                <li>Public misconduct by an intoxicated person.</li>
                <li>Defamation.</li>
                <li>Non-appearance after a proclamation in certain circumstances.</li>
              </ul>
              <p className={paragraphClass}>
                This introduces an alternative form of punishment for certain less serious offences.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-lg text-primary">B. Specific Provisions for Organised Crime</h3>
              <p className={paragraphClass}>
                The BNS introduces a dedicated provision addressing organised crime under Section 111.
              </p>
              <p className={paragraphClass}>
                It covers activities such as kidnapping, robbery, vehicle theft, extortion, land
                grabbing, contract killing, economic offences and other unlawful activities carried
                out as part of organised criminal activity, subject to the statutory requirements.
              </p>
              <p className={paragraphClass}>
                This provision aims to strengthen the legal framework for addressing organised
                criminal networks.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-lg text-primary">C. Terrorist Acts</h3>
              <p className={paragraphClass}>
                Section 113 introduces a specific provision dealing with terrorist acts.
              </p>
              <p className={paragraphClass}>
                It defines terrorist acts and provides punishments for activities that threaten
                India&apos;s unity, integrity, sovereignty, security or economic security, or are
                intended to strike terror among people.
              </p>
              <p className={paragraphClass}>
                The provision brings terrorism-related offences within the framework of the BNS.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-lg text-primary">D. Changes Relating to Crimes Against Women and Children</h3>
              <p className={paragraphClass}>
                The BNS retains and reorganises several provisions relating to offences against women
                and children. Important areas include:
              </p>
              <ul className={listClass}>
                <li>Sexual offences.</li>
                <li>Assault and criminal force against women.</li>
                <li>Kidnapping and abduction.</li>
                <li>Trafficking and exploitation.</li>
                <li>Offences relating to marriage.</li>
                <li>Crimes against children.</li>
              </ul>
              <p className={paragraphClass}>
                The legislation also introduces specific provisions addressing sexual intercourse
                obtained through deceitful means or false promises, under Section 69, subject to its
                statutory conditions.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-lg text-primary">E. Mob Lynching</h3>
              <p className={paragraphClass}>
                Section 103(2) introduces a specific provision dealing with murder committed by a
                group of five or more persons acting in concert on specified grounds, including race,
                caste or community, sex, place of birth, language, personal belief or similar grounds.
              </p>
              <p className={paragraphClass}>
                The provision prescribes severe punishment, including the possibility of the death
                penalty or imprisonment for life, along with a fine.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-lg text-primary">F. Snatching as a Separate Offence</h3>
              <p className={paragraphClass}>
                The BNS expressly recognises snatching as a separate offence under Section 304. It
                addresses situations where a person suddenly or forcibly takes movable property from
                another person&apos;s possession.
              </p>
              <p className={paragraphClass}>
                This provides a specific legal provision for an offence that was previously dealt with
                through other applicable IPC provisions.
              </p>
            </div>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>3. Important Differences Between IPC and BNS</h2>
            <p className={paragraphClass}>The following table highlights some significant changes:</p>
            <div className="overflow-x-auto border border-primary/10">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead className="bg-primary text-background">
                  <tr>
                    <th scope="col" className="p-4 font-semibold">Subject</th>
                    <th scope="col" className="p-4 font-semibold">Indian Penal Code (IPC)</th>
                    <th scope="col" className="p-4 font-semibold">Bharatiya Nyaya Sanhita (BNS)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/10">
                  {[
                    ['Criminal law framework', 'IPC, 1860', 'BNS, 2023'],
                    ['Community service', 'Not generally recognised as a punishment', 'Expressly recognised'],
                    ['Organised crime', 'No equivalent comprehensive standalone IPC provision', 'Section 111'],
                    ['Terrorist acts', 'Addressed under separate special legislation', 'Section 113'],
                    ['Mob lynching', 'No equivalent specific provision', 'Section 103(2)'],
                    ['Snatching', 'Addressed through other applicable provisions', 'Section 304'],
                    ['Sexual intercourse by deceitful means', 'No equivalent standalone offence in the same form', 'Section 69'],
                  ].map(([subject, ipc, bns]) => (
                    <tr key={subject} className="align-top even:bg-primary/[0.03]">
                      <th scope="row" className="p-4 font-semibold text-primary">{subject}</th>
                      <td className="p-4 leading-relaxed text-foreground/80">{ipc}</td>
                      <td className="p-4 leading-relaxed text-foreground/80">{bns}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>4. What Happens to Cases Registered Under the IPC?</h2>
            <p className={paragraphClass}>
              An important aspect of the transition concerns cases registered before the BNS came
              into force.
            </p>
            <p className={paragraphClass}>
              The repeal of the IPC does not mean that all pending criminal cases automatically shift
              to the new legislation. Section 358 of the BNS contains repeal and savings provisions.
              These preserve the operation of the previous law in relation to matters including
              offences committed before the commencement of the BNS, subject to applicable legal
              principles.
            </p>
            <p className={paragraphClass}>
              The date of the alleged offence and the relevant transitional provisions are therefore
              important when determining which substantive criminal law applies.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>5. How Does BNS Affect Citizens and Legal Professionals?</h2>
            <p className={paragraphClass}>
              The introduction of BNS has practical implications for different stakeholders.
            </p>
            <div className="space-y-3">
              <h3 className="font-serif text-lg text-primary">For Citizens</h3>
              <ul className={listClass}>
                <li>Greater awareness of newly defined criminal offences.</li>
                <li>Understanding the legal consequences of criminal conduct.</li>
                <li>Awareness of rights and applicable legal remedies.</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="font-serif text-lg text-primary">For Advocates and Legal Professionals</h3>
              <ul className={listClass}>
                <li>Updating legal knowledge and research practices.</li>
                <li>Understanding the differences between IPC and BNS provisions.</li>
                <li>Reviewing relevant judicial precedents and statutory interpretations.</li>
                <li>Applying the correct legal provisions in pleadings, complaints and legal opinions.</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="font-serif text-lg text-primary">For Businesses</h3>
              <ul className={listClass}>
                <li>Reviewing potential exposure to economic and organised criminal offences.</li>
                <li>Strengthening internal compliance and risk management.</li>
                <li>Understanding the implications of criminal liability under the new framework.</li>
              </ul>
            </div>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>6. Why Understanding BNS Is Important</h2>
            <p className={paragraphClass}>
              The BNS is not merely a change in the name of India&apos;s principal criminal legislation.
              It introduces new offences, modifies certain existing provisions and changes the
              structure of substantive criminal law.
            </p>
            <p className={paragraphClass}>
              A proper understanding of the legislation helps individuals and legal professionals
              identify applicable provisions, assess criminal liability and make informed legal
              decisions.
            </p>
            <p className={paragraphClass}>
              Since the interpretation of new provisions continues to develop through judicial
              proceedings, staying updated with statutory amendments and relevant court judgments
              remains important.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>Conclusion</h2>
            <p className={paragraphClass}>
              The Bharatiya Nyaya Sanhita, 2023 marks a significant development in India&apos;s criminal
              justice framework. Its introduction of provisions concerning organised crime,
              terrorism, mob lynching, snatching and community service reflects an effort to address
              evolving legal and societal challenges.
            </p>
            <p className={paragraphClass}>
              However, the practical impact of these provisions depends on their interpretation and
              application by courts.
            </p>
            <p className={paragraphClass}>
              For individuals, businesses and legal professionals, understanding the BNS is essential
              to navigating India&apos;s changing criminal law landscape.
            </p>
          </section>

          <aside className="border-l-4 border-secondary bg-primary/[0.04] p-6 md:p-8">
            <h2 className="mb-3 font-serif text-lg text-primary">Disclaimer</h2>
            <p className="text-sm leading-7 text-foreground/70">
              This article is intended for general informational and educational purposes only. It
              does not constitute legal advice. The applicability of any provision depends on the
              specific facts and circumstances of each case.
            </p>
          </aside>
        </div>
      </article>
    </main>
  );
}
