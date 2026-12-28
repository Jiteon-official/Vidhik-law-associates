import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import OptimizedImage from '@/components/OptimizedImage';

const title = "Women's Rights in Ancestral Property: Supreme Court Judgment";
const description =
  "Understand women's rights in ancestral property under Hindu law, the 2005 amendment and the Supreme Court's landmark Vineeta Sharma judgment.";
const articleUrl =
  'https://vidhiklaw.jiteon.in/insights/women-rights-ancestral-property-supreme-court';

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Women's Rights in Ancestral Property",
    'Daughter Property Rights in India',
    'Vineeta Sharma Judgment',
    'Hindu Succession Act Section 6',
  ],
  alternates: { canonical: articleUrl },
  openGraph: {
    title,
    description,
    url: articleUrl,
    type: 'article',
    images: [
      {
        url: '/images/insights/women-property-rights.webp',
        width: 1200,
        height: 675,
        alt: title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/insights/women-property-rights.webp'],
  },
};

const sectionClass = 'space-y-5';
const paragraphClass = 'text-[15px] leading-8 text-foreground/80';
const listClass = 'list-disc space-y-2 pl-6 text-[15px] leading-8 text-foreground/80 marker:text-secondary';
const subheadingClass = 'font-serif text-xl text-primary md:text-2xl';

export default function WomenPropertyRightsArticlePage() {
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
            Civil &amp; Property
          </p>
          <h1 className="mb-6 font-serif text-[clamp(36px,5vw,60px)] font-light leading-tight text-primary">
            {title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-foreground/60">
            <span className="inline-flex items-center gap-2">
              <Calendar size={15} /> May 28, 2026
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock size={15} /> 7 min read
            </span>
          </div>
        </header>

        <OptimizedImage
          src="/images/insights/women-property-rights.webp"
          alt="Women's Rights in Ancestral Property"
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
              For generations, women&apos;s rights in ancestral property have been an important issue
              in India&apos;s legal and social landscape. Traditionally, daughters often faced
              challenges in claiming an equal share in family property, particularly within Hindu
              joint family structures.
            </p>
            <p className={paragraphClass}>
              However, significant legal reforms and landmark Supreme Court judgments have
              strengthened the legal position of daughters in matters of inheritance and ancestral
              property.
            </p>
            <p className={paragraphClass}>
              The Hindu Succession (Amendment) Act, 2005 brought a major change by recognising
              daughters as coparceners in the same manner as sons. Subsequently, the Supreme Court&apos;s
              landmark decision in <em>Vineeta Sharma v. Rakesh Sharma (2020)</em> clarified several
              important aspects of these rights.
            </p>
            <p className={paragraphClass}>
              This article explains the legal framework, important Supreme Court observations and the
              practical implications of women&apos;s rights in ancestral property.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>1. Understanding Ancestral Property Under Hindu Law</h2>
            <p className={paragraphClass}>
              Ancestral property generally refers to property inherited through successive
              generations in a Hindu Mitakshara coparcenary, subject to the applicable legal
              requirements.
            </p>
            <p className={paragraphClass}>
              It is important to understand that not every property inherited from a parent or
              relative automatically qualifies as ancestral property.
            </p>
            <p className={paragraphClass}>Under Hindu law, a distinction exists between:</p>
            <ul className={listClass}>
              <li>
                <strong>Ancestral Property:</strong> Property forming part of a qualifying Hindu
                Mitakshara coparcenary.
              </li>
              <li>
                <strong>Self-Acquired Property:</strong> Property acquired independently by an
                individual through personal earnings, purchase or other lawful means.
              </li>
              <li>
                <strong>Inherited Property:</strong> Property received through succession or
                inheritance, the legal character of which depends on the circumstances of acquisition
                and applicable law.
              </li>
            </ul>
            <p className={paragraphClass}>
              This distinction is important because the rights of daughters may differ depending on
              the nature of the property and the applicable succession provisions.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>
              2. Hindu Succession (Amendment) Act, 2005: A Major Legal Reform
            </h2>
            <p className={paragraphClass}>
              The Hindu Succession (Amendment) Act, 2005 significantly changed the legal position of
              daughters in Hindu joint family property.
            </p>
            <p className={paragraphClass}>
              Before the amendment, daughters did not generally enjoy the same coparcenary status as
              sons under Mitakshara Hindu law.
            </p>
            <p className={paragraphClass}>
              The amended Section 6 of the Hindu Succession Act, 1956 provides that a daughter of a
              coparcener:
            </p>
            <ul className={listClass}>
              <li>Becomes a coparcener by birth in her own right.</li>
              <li>Enjoys the same rights in coparcenary property as a son.</li>
              <li>Has the same liabilities in respect of coparcenary property as a son.</li>
              <li>Can claim partition in accordance with applicable law.</li>
            </ul>
            <p className={paragraphClass}>The amendment came into force on 9 September 2005.</p>
            <p className={paragraphClass}>
              This reform established an important legal foundation for gender equality in Hindu
              coparcenary property rights.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>
              3. Landmark Supreme Court Judgment: <em>Vineeta Sharma v. Rakesh Sharma</em> (2020)
            </h2>
            <p className={paragraphClass}>
              One of the most significant judgments concerning daughters&apos; rights in ancestral
              property is <em>Vineeta Sharma v. Rakesh Sharma &amp; Others</em>, decided by the Supreme
              Court of India on 11 August 2020.
            </p>
            <p className={paragraphClass}>
              The judgment clarified the interpretation of amended Section 6 of the Hindu Succession
              Act.
            </p>
            <h3 className="font-serif text-lg text-primary">What Did the Supreme Court Decide?</h3>
            <p className={paragraphClass}>The Supreme Court held that:</p>
            <ul className={listClass}>
              <li>
                <strong>A. Daughters Have Equal Coparcenary Rights:</strong> Daughters born before or
                after the 2005 amendment are entitled to coparcenary status in the same manner as
                sons, subject to the statutory requirements.
              </li>
              <li>
                <strong>B. Father&apos;s Survival Is Not Necessary:</strong> A daughter can claim her
                coparcenary rights even if her father was not alive on 9 September 2005. This
                clarified uncertainty about whether the father needed to be alive when the amendment
                came into force.
              </li>
              <li>
                <strong>C. Rights Arise by Birth:</strong> A daughter&apos;s coparcenary rights arise by
                birth rather than depending upon the death of her father.
              </li>
              <li>
                <strong>D. Equal Rights and Liabilities:</strong> Daughters enjoy the same rights and
                are subject to the same liabilities in coparcenary property as sons.
              </li>
              <li>
                <strong>E. Oral Partition Claims Require Careful Examination:</strong> A mere claim of
                an oral partition, supported only by oral evidence, ordinarily cannot be accepted to
                defeat a daughter&apos;s rights. The statutory requirements regarding partition must be
                satisfied. Exceptional cases supported by public documents and strong evidence may
                receive consideration.
              </li>
            </ul>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>
              4. Can a Daughter Claim Ancestral Property If Her Father Has Died?
            </h2>
            <p className={paragraphClass}>
              Yes. A daughter may claim coparcenary rights even if her father died before the 2005
              amendment came into force.
            </p>
            <p className={paragraphClass}>
              The Supreme Court clarified this position in{' '}
              <em>Vineeta Sharma v. Rakesh Sharma (2020)</em>.
            </p>
            <p className={paragraphClass}>
              However, the relevant coparcenary must have existed when the amendment came into force,
              and the statutory savings relating to earlier dispositions and partitions must be
              considered.
            </p>
            <p className={paragraphClass}>
              The legal position cannot be determined solely by looking at the date of the father&apos;s
              death.
            </p>
            <p className={paragraphClass}>
              Each case requires examination of the property&apos;s nature, family structure, applicable
              succession law and relevant documents.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>
              5. Can a Married Daughter Claim a Share in Ancestral Property?
            </h2>
            <p className={paragraphClass}>
              Yes. Marriage does not disqualify a daughter from claiming her coparcenary rights under
              Section 6 of the Hindu Succession Act.
            </p>
            <p className={paragraphClass}>
              A married daughter enjoys the same coparcenary rights as an unmarried daughter. Her
              marital status does not take away her statutory entitlement to an equal position in
              the coparcenary property.
            </p>
            <p className={paragraphClass}>
              Therefore, a daughter cannot be denied her lawful coparcenary share merely because she
              is married or lives separately from her parental family.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>6. Important Limitations and Legal Exceptions</h2>
            <p className={paragraphClass}>
              Although the law recognises equal coparcenary rights for daughters, certain legal
              limitations and exceptions must be considered.
            </p>
            <ul className={listClass}>
              <li>
                <strong>A. Property Partitioned Before 20 December 2004:</strong> The proviso to
                Section 6 protects certain dispositions, alienations and partitions that took place
                before 20 December 2004. Accordingly, the 2005 amendment does not automatically
                invalidate every earlier partition or transfer.
              </li>
              <li>
                <strong>B. Registered Partition Deeds and Court Decrees:</strong> The Supreme Court
                has emphasised the importance of legally recognised evidence when determining
                whether a valid partition took place. A registered partition deed or a decree of a
                competent court may be relevant in establishing an earlier partition.
              </li>
              <li>
                <strong>C. Self-Acquired Property:</strong> The coparcenary rights under Section 6
                should not be confused with rights in a person&apos;s self-acquired property. An owner
                generally has the legal ability to dispose of self-acquired property through a valid
                will or other lawful transfer, subject to applicable law.
              </li>
              <li>
                <strong>D. Applicable Personal Law:</strong> The Hindu Succession Act applies to
                persons covered by the legislation. Property succession rights under other personal
                laws may follow different legal principles. Therefore, the applicable personal law
                must be identified before determining inheritance rights.
              </li>
            </ul>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>
              7. How Can a Daughter Legally Claim Her Share in Ancestral Property?
            </h2>
            <p className={paragraphClass}>
              A daughter who believes that her legal share in ancestral property has been denied may
              consider the following steps.
            </p>
            <ol className="list-decimal space-y-4 pl-6 text-[15px] leading-8 text-foreground/80 marker:font-semibold marker:text-secondary">
              <li>
                <strong>Collect Property Documents.</strong> Obtain relevant documents, including
                previous title deeds, property ownership records, revenue records and mutation
                entries, family partition documents, and relevant inheritance records.
              </li>
              <li>
                <strong>Establish the Nature of Property.</strong> Determine whether the property
                qualifies as coparcenary property or is self-acquired property.
              </li>
              <li>
                <strong>Examine the Family Structure.</strong> Identify the coparceners, legal heirs
                and relevant family relationships.
              </li>
              <li>
                <strong>Consult a Qualified Advocate.</strong> A legal professional can examine the
                documents, applicable succession provisions and relevant Supreme Court judgments.
              </li>
              <li>
                <strong>Explore Legal Remedies.</strong> Depending on the facts, possible remedies
                may include a partition suit, declaration of rights or other appropriate civil
                proceedings. The appropriate remedy depends on the circumstances of the dispute.
              </li>
            </ol>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>8. Why Is the <em>Vineeta Sharma</em> Judgment Important?</h2>
            <p className={paragraphClass}>
              The <em>Vineeta Sharma</em> judgment is an important milestone in the development of
              women&apos;s property rights under Hindu law. Its significance lies in:
            </p>
            <ul className={listClass}>
              <li>Clarifying that daughters have coparcenary rights by birth.</li>
              <li>Removing uncertainty regarding the father&apos;s survival on 9 September 2005.</li>
              <li>Recognising equal rights and liabilities for daughters and sons.</li>
              <li>Clarifying the treatment of earlier partitions.</li>
              <li>Strengthening the legal framework for gender equality in inheritance matters.</li>
            </ul>
            <p className={paragraphClass}>
              The judgment has become an important reference for courts, advocates and individuals
              dealing with disputes concerning Hindu coparcenary property.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>Conclusion</h2>
            <p className={paragraphClass}>
              Women&apos;s rights in ancestral property have evolved significantly through legislative
              reforms and judicial interpretation.
            </p>
            <p className={paragraphClass}>
              The Hindu Succession (Amendment) Act, 2005 and the Supreme Court&apos;s decision in{' '}
              <em>Vineeta Sharma v. Rakesh Sharma (2020)</em> have strengthened the legal recognition
              of daughters as equal coparceners under Hindu Mitakshara law.
            </p>
            <p className={paragraphClass}>
              However, claiming a share in ancestral property requires careful examination of
              ownership records, the nature of the property, family arrangements and applicable legal
              provisions.
            </p>
            <p className={paragraphClass}>
              Understanding these legal principles can help women protect their inheritance rights
              and take appropriate legal action when those rights are denied.
            </p>
          </section>

          <aside className="border-l-4 border-secondary bg-primary/[0.04] p-6 md:p-8">
            <h2 className="mb-3 font-serif text-lg text-primary">Legal Disclaimer</h2>
            <p className="text-sm leading-7 text-foreground/70">
              This article is intended for general informational and educational purposes only and
              does not constitute legal advice. Property and inheritance disputes depend on
              individual facts, applicable personal laws and relevant judicial decisions. Readers
              should consult a qualified advocate before taking legal action.
            </p>
          </aside>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>Key Legal References</h2>
            <ol className="list-decimal space-y-2 pl-6 text-[15px] leading-8 text-foreground/80 marker:text-secondary">
              <li>Hindu Succession Act, 1956 – Section 6.</li>
              <li>Hindu Succession (Amendment) Act, 2005.</li>
              <li><em>Vineeta Sharma v. Rakesh Sharma &amp; Others</em> (2020) 9 SCC 1.</li>
              <li>Supreme Court of India – Judgment dated 11 August 2020.</li>
            </ol>
          </section>
        </div>
      </article>
    </main>
  );
}
