import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import OptimizedImage from '@/components/OptimizedImage';

const title = 'Mutual Consent Divorce in India: Process, Timelines & Strategies';
const description =
  'Understand mutual consent divorce in India, including Section 13B, legal procedures, timelines, cooling-off period waiver and important Supreme Court judgments.';
const articleUrl =
  'https://vidhiklaw.jiteon.in/insights/mutual-consent-divorce-timelines-strategies';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    'Mutual Consent Divorce in India',
    'Divorce Process in India',
    'Section 13B Divorce',
    'Six Month Cooling Period',
    'Divorce by Mutual Consent',
  ],
  alternates: { canonical: articleUrl },
  openGraph: {
    title,
    description,
    url: articleUrl,
    type: 'article',
    images: [
      {
        url: '/images/insights/mutual-consent-divorce.webp',
        width: 1200,
        height: 675,
        alt: 'Mutual Consent Divorce in India – Legal Process and Timelines',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/insights/mutual-consent-divorce.webp'],
  },
};

const sectionClass = 'space-y-5';
const paragraphClass = 'text-[15px] leading-8 text-foreground/80';
const listClass = 'list-disc space-y-2 pl-6 text-[15px] leading-8 text-foreground/80 marker:text-secondary';
const subheadingClass = 'font-serif text-xl text-primary md:text-2xl';

export default function MutualConsentDivorceArticlePage() {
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
            Family Law
          </p>
          <h1 className="mb-6 font-serif text-[clamp(36px,5vw,60px)] font-light leading-tight text-primary">
            {title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-foreground/60">
            <span className="inline-flex items-center gap-2">
              <Calendar size={15} /> May 15, 2026
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock size={15} /> 8 min read
            </span>
          </div>
        </header>

        <OptimizedImage
          src="/images/insights/mutual-consent-divorce.webp"
          alt="Mutual Consent Divorce in India – Legal Process and Timelines"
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
              Divorce is a significant legal and personal decision that can have lasting consequences
              for both spouses and their families. When both partners mutually agree that their
              marriage should come to an end, mutual consent divorce offers a structured legal route
              to dissolve the marriage while reducing unnecessary disputes and prolonged litigation.
            </p>
            <p className={paragraphClass}>
              In India, mutual consent divorce is governed by different personal laws depending on
              the nature of the marriage. Under the Hindu Marriage Act, 1955, Section 13B provides
              the legal framework for divorce by mutual consent.
            </p>
            <p className={paragraphClass}>
              The process generally involves a joint petition, a first motion, a statutory waiting
              period and a second motion before the court grants a divorce decree.
            </p>
            <p className={paragraphClass}>
              Understanding the legal requirements, timelines and practical strategies can help
              couples navigate this process with greater clarity and confidence.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>1. What Is Mutual Consent Divorce?</h2>
            <p className={paragraphClass}>
              Mutual consent divorce is a legal process through which both spouses jointly seek
              dissolution of their marriage after agreeing that they cannot continue living together
              as husband and wife.
            </p>
            <p className={paragraphClass}>
              Under Section 13B of the Hindu Marriage Act, 1955, the following conditions must
              generally be satisfied:
            </p>
            <ul className={listClass}>
              <li>The spouses have been living separately for at least one year.</li>
              <li>They have not been able to live together.</li>
              <li>Both spouses have mutually agreed that the marriage should be dissolved.</li>
            </ul>
            <p className={paragraphClass}>
              Living separately does not necessarily mean living in different houses. The expression
              is assessed in light of the circumstances and whether the spouses have been living
              apart in the sense of their marital relationship.
            </p>
            <p className={paragraphClass}>
              The mutual consent must also be genuine and voluntary.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>2. Legal Framework Governing Mutual Consent Divorce in India</h2>
            <p className={paragraphClass}>
              The applicable legislation depends on the law under which the marriage was solemnised.
              Some important legal provisions include:
            </p>
            <ul className={listClass}>
              <li>
                <strong>A. Hindu Marriage Act, 1955 – Section 13B:</strong> This provision governs
                mutual consent divorce for marriages covered by the Hindu Marriage Act.
              </li>
              <li>
                <strong>B. Special Marriage Act, 1954 – Section 28:</strong> This provision provides
                for divorce by mutual consent for marriages governed by the Special Marriage Act.
              </li>
              <li>
                <strong>C. Divorce Act, 1869 – Section 10A:</strong> This provision governs divorce by
                mutual consent under the applicable law for Christian marriages.
              </li>
              <li>
                <strong>D. Parsi Marriage and Divorce Act, 1936 – Section 32B:</strong> This provision
                deals with divorce by mutual consent under Parsi matrimonial law.
              </li>
            </ul>
            <p className={paragraphClass}>
              The requirements and procedural timelines may differ depending on the applicable
              legislation. Therefore, identifying the correct legal framework is the first important
              step.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>3. Step-by-Step Process of Mutual Consent Divorce</h2>
            <p className={paragraphClass}>
              Under Section 13B of the Hindu Marriage Act, the process generally involves two motions.
            </p>

            <div className="space-y-3">
              <h3 className="font-serif text-lg text-primary">Step 1: Preparation of a Mutual Settlement Agreement</h3>
              <p className={paragraphClass}>
                Before filing the petition, both spouses should discuss and settle important matters,
                including:
              </p>
              <ul className={listClass}>
                <li>Permanent alimony or maintenance.</li>
                <li>Child custody and visitation rights.</li>
                <li>Child education and financial responsibilities.</li>
                <li>Division or settlement of jointly owned assets.</li>
                <li>Return of jewellery, gifts and stridhan.</li>
                <li>Withdrawal or settlement of pending legal proceedings.</li>
              </ul>
              <p className={paragraphClass}>
                These terms should be clearly documented to minimise future disagreements.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-lg text-primary">Step 2: Filing the First Motion Petition</h3>
              <p className={paragraphClass}>
                Both spouses jointly file a divorce petition before the competent Family Court or
                District Court. The petition generally includes:
              </p>
              <ul className={listClass}>
                <li>Marriage details and supporting documents.</li>
                <li>Information about the period of separation.</li>
                <li>Reasons for the decision to dissolve the marriage.</li>
                <li>Confirmation of mutual consent.</li>
                <li>Details of the settlement between the parties.</li>
              </ul>
              <p className={paragraphClass}>
                The court examines the petition and records the statements of both spouses.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-lg text-primary">Step 3: Cooling-Off Period</h3>
              <p className={paragraphClass}>
                Under Section 13B(2) of the Hindu Marriage Act, a period of six months is ordinarily
                provided between the first and second motions. This is commonly known as the
                cooling-off period.
              </p>
              <p className={paragraphClass}>
                The purpose is to give both spouses an opportunity to reconsider their decision and
                explore the possibility of reconciliation.
              </p>
              <p className={paragraphClass}>
                However, the six-month period is not absolute in every case. The Supreme Court has
                clarified that courts may waive this period in appropriate circumstances.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-lg text-primary">Step 4: Filing the Second Motion</h3>
              <p className={paragraphClass}>
                After the applicable waiting period, both spouses make the second motion before the
                court. The court examines whether:
              </p>
              <ul className={listClass}>
                <li>Both parties continue to consent to the divorce.</li>
                <li>The settlement terms have been agreed upon.</li>
                <li>The statutory requirements have been satisfied.</li>
                <li>The consent is genuine and voluntary.</li>
              </ul>
              <p className={paragraphClass}>
                If the court is satisfied, it passes a decree of divorce. The marriage is legally
                dissolved from the date of the decree.
              </p>
            </div>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>4. Mutual Consent Divorce Timeline: How Long Does It Take?</h2>
            <p className={paragraphClass}>
              The time required for mutual consent divorce depends on the applicable law, statutory
              requirements, court workload and circumstances of the case.
            </p>
            <p className={paragraphClass}>
              For a marriage governed by the Hindu Marriage Act, the general timeline is as follows:
            </p>
            <div className="overflow-x-auto border border-primary/10">
              <table className="w-full min-w-[460px] border-collapse text-left text-sm">
                <thead className="bg-primary text-background">
                  <tr>
                    <th scope="col" className="p-4 font-semibold">Stage</th>
                    <th scope="col" className="p-4 font-semibold">General Timeline</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/10">
                  {[
                    ['Minimum period of separation', '1 year'],
                    ['First motion', 'After satisfying statutory requirements'],
                    ['Cooling-off period', '6 months ordinarily'],
                    ['Second motion', 'Between 6 and 18 months after filing the first motion'],
                    ['Final divorce decree', 'After court satisfaction and completion of proceedings'],
                  ].map(([stage, timeline]) => (
                    <tr key={stage} className="align-top even:bg-primary/[0.03]">
                      <th scope="row" className="p-4 font-semibold text-primary">{stage}</th>
                      <td className="p-4 leading-relaxed text-foreground/80">{timeline}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={paragraphClass}>
              It is important to understand that the one-year separation requirement and the
              six-month cooling-off period serve different purposes. The one-year requirement under
              Section 13B(1) is generally a condition for filing the joint petition, whereas the
              six-month period under Section 13B(2) relates to the interval before the second motion.
            </p>
            <p className={paragraphClass}>The actual duration may vary from one case to another.</p>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>5. Can the Six-Month Cooling-Off Period Be Waived?</h2>
            <p className={paragraphClass}>
              Yes. In certain circumstances, the court may waive the six-month cooling-off period.
            </p>
            <p className={paragraphClass}>
              A landmark judgment in this regard is <strong>Amardeep Singh v. Harveen Kaur (2017)</strong>.
              The Supreme Court held that the six-month period under Section 13B(2) of the Hindu
              Marriage Act is directory rather than mandatory and may be waived by the court in
              appropriate cases.
            </p>
            <p className={paragraphClass}>The Court identified important considerations for granting such a waiver:</p>
            <ol className="list-decimal space-y-3 pl-6 text-[15px] leading-8 text-foreground/80 marker:font-semibold marker:text-secondary">
              <li>
                The statutory separation period and the additional six-month period have already been
                completed before the first motion.
              </li>
              <li>
                Efforts at reconciliation and mediation have failed, and there is no reasonable
                possibility of reconciliation through further efforts.
              </li>
              <li>
                The parties have genuinely settled their differences, including alimony, child
                custody and other pending issues.
              </li>
              <li>Continuing the waiting period would only prolong the parties&apos; hardship.</li>
            </ol>
            <p className={paragraphClass}>The waiver is discretionary and is not granted automatically.</p>

            <div className="space-y-3">
              <h3 className="font-serif text-lg text-primary">Another Important Supreme Court Judgment</h3>
              <p className={paragraphClass}>
                In <strong>Shilpa Sailesh v. Varun Sreenivasan (2023)</strong>, a Constitution Bench of
                the Supreme Court clarified the scope of its powers under Article 142 of the
                Constitution.
              </p>
              <p className={paragraphClass}>
                The judgment recognised that the Supreme Court may, in appropriate cases, dissolve
                a marriage on the ground of irretrievable breakdown and exercise its constitutional
                powers to grant relief, including dispensing with procedural requirements.
              </p>
              <p className={paragraphClass}>
                However, these exceptional constitutional powers are distinct from the waiver
                jurisdiction exercised by ordinary Family Courts under Section 13B(2).
              </p>
            </div>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>6. Important Strategies for a Smooth Mutual Consent Divorce</h2>
            <p className={paragraphClass}>
              Although mutual consent divorce is generally less adversarial than contested divorce,
              proper preparation remains essential.
            </p>
            <ul className={listClass}>
              <li>
                <strong>A. Finalise Financial Settlements in Advance:</strong> Both spouses should
                clearly discuss and document financial arrangements before filing the petition.
                These may include one-time permanent alimony, monthly maintenance where agreed,
                division of jointly owned property, settlement of loans and financial liabilities,
                and return of personal belongings and stridhan. A properly documented settlement can
                reduce the possibility of future disputes.
              </li>
              <li>
                <strong>B. Address Child Custody and Visitation:</strong> Where children are
                involved, their welfare must remain the primary consideration. Parents should discuss
                physical and legal custody arrangements, visitation schedules, educational and
                medical expenses, financial support, and important decisions concerning the
                child&apos;s future. The court retains the authority to examine arrangements in light of
                the child&apos;s welfare.
              </li>
              <li>
                <strong>C. Prepare All Necessary Documents:</strong> Proper documentation helps
                avoid unnecessary procedural delays. Commonly required documents include a marriage
                certificate or other marriage proof, identity and address documents of both spouses,
                recent photographs, evidence relating to the marriage and separation as required,
                details of children if applicable, a settlement agreement or memorandum of
                understanding, and relevant details of pending litigation. Exact document
                requirements may vary between courts.
              </li>
              <li>
                <strong>D. Obtain Clarity on Pending Legal Proceedings:</strong> If there are
                existing matrimonial, maintenance, domestic violence or other legal proceedings,
                their settlement and withdrawal should be addressed carefully. Not every pending
                proceeding automatically ends when a mutual consent divorce petition is filed. The
                legal consequences and appropriate procedure for each proceeding should be examined
                separately.
              </li>
              <li>
                <strong>E. Seek Legal Assistance:</strong> An experienced matrimonial advocate can
                assist with preparing the petition, drafting settlement terms, examining legal
                documents and representing the parties before the appropriate court. Professional
                legal guidance can help prevent avoidable procedural and settlement-related
                complications.
              </li>
            </ul>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>7. What Happens If One Spouse Withdraws Consent?</h2>
            <p className={paragraphClass}>
              Mutual consent must continue until the court passes the final divorce decree. If either
              spouse withdraws consent before the decree is granted, the mutual consent divorce
              cannot ordinarily proceed under Section 13B.
            </p>
            <p className={paragraphClass}>
              The court cannot simply force a spouse to continue with a mutual consent divorce after
              genuine consent has been withdrawn.
            </p>
            <p className={paragraphClass}>
              This is why it is important for both parties to understand the settlement terms and
              legal consequences before filing the joint petition.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>8. Can Mutual Consent Divorce Be Filed Online?</h2>
            <p className={paragraphClass}>
              Online facilities may be available for certain stages of matrimonial proceedings,
              depending on the applicable court rules and local judicial infrastructure. However,
              filing a petition online does not automatically complete the divorce process.
            </p>
            <p className={paragraphClass}>
              The court must still examine the petition, verify the parties&apos; consent and satisfy
              itself that the applicable legal requirements have been fulfilled.
            </p>
            <p className={paragraphClass}>
              Video conferencing may also be permitted in appropriate circumstances, subject to the
              relevant court directions and procedural requirements.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>9. Common Mistakes to Avoid During Mutual Consent Divorce</h2>
            <p className={paragraphClass}>Some common mistakes can create unnecessary complications.</p>
            <ol className="list-decimal space-y-3 pl-6 text-[15px] leading-8 text-foreground/80 marker:font-semibold marker:text-secondary">
              <li>
                <strong>Incomplete Settlement Agreements:</strong> Leaving financial or custody
                matters unresolved can lead to further disagreements.
              </li>
              <li>
                <strong>Ignoring Pending Cases:</strong> Assuming that all existing proceedings
                automatically end with the divorce petition can create legal complications.
              </li>
              <li>
                <strong>Incorrect Legal Documentation:</strong> Errors in personal details, marriage
                information or settlement terms can delay proceedings.
              </li>
              <li>
                <strong>Assuming the Six-Month Period Is Always Mandatory:</strong> The Supreme Court
                has clarified that the cooling-off period may be waived in appropriate cases.
              </li>
              <li>
                <strong>Making Decisions Without Understanding Legal Consequences:</strong> Both
                spouses should understand the implications of the settlement before providing their
                consent.
              </li>
            </ol>
          </section>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>Conclusion</h2>
            <p className={paragraphClass}>
              Mutual consent divorce provides a structured legal mechanism for spouses who have
              jointly decided to dissolve their marriage.
            </p>
            <p className={paragraphClass}>
              Under the Hindu Marriage Act, 1955, the process generally involves a joint petition,
              first motion, cooling-off period and second motion before the court grants a divorce
              decree.
            </p>
            <p className={paragraphClass}>
              Supreme Court decisions such as <em>Amardeep Singh v. Harveen Kaur (2017)</em> and{' '}
              <em>Shilpa Sailesh v. Varun Sreenivasan (2023)</em> have clarified important aspects of
              the process, including the possibility of waiving the waiting period in appropriate
              cases.
            </p>
            <p className={paragraphClass}>
              Proper documentation, clear financial arrangements, careful consideration of child
              custody and professional legal assistance can help parties navigate the process more
              effectively.
            </p>
            <p className={paragraphClass}>
              Understanding the applicable law and court procedure is essential for making informed
              decisions throughout the mutual consent divorce process.
            </p>
          </section>

          <aside className="border-l-4 border-secondary bg-primary/[0.04] p-6 md:p-8">
            <h2 className="mb-3 font-serif text-lg text-primary">Legal Disclaimer</h2>
            <p className="text-sm leading-7 text-foreground/70">
              This article is intended for general informational and educational purposes only and
              does not constitute legal advice. Divorce procedures, statutory requirements and court
              practices may vary depending on the applicable personal law and individual
              circumstances. Readers should consult a qualified matrimonial advocate before taking
              legal action.
            </p>
          </aside>

          <section className={sectionClass}>
            <h2 className={subheadingClass}>Key Legal References</h2>
            <ol className="list-decimal space-y-2 pl-6 text-[15px] leading-8 text-foreground/80 marker:text-secondary">
              <li>Hindu Marriage Act, 1955 – Sections 13B, 14, 19 and 23.</li>
              <li>Special Marriage Act, 1954 – Section 28.</li>
              <li><em>Amardeep Singh v. Harveen Kaur</em> (2017) 8 SCC 746.</li>
              <li><em>Shilpa Sailesh v. Varun Sreenivasan</em> (2023) 14 SCC 231.</li>
            </ol>
          </section>
        </div>
      </article>
    </main>
  );
}
