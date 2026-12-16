import { ArrowUpRight, ChevronDown, Info } from "lucide-react";
import "./Schemes.css";

const schemes = [
  {
    number: "01",
    type: "CAPITAL SUBSIDY",
    title: "Tamil Nadu MSME Capital Subsidy",
    subtitle: "Expansion and diversification support",
    purpose:
      "Financial assistance for eligible manufacturing units investing in plant and machinery.",
    eligibility: [
      "Existing manufacturing units in Tamil Nadu undertaking substantial expansion or diversification may qualify.",
      "The project must increase plant and machinery value by at least 25% and turnover by at least 25% for the same product or a new product line.",
      "The unit must fit an eligible manufacturing category or location-based category.",
      "Applications generally need to be filed within one year of starting commercial production.",
    ],
    support: [
      "Eligible Micro manufacturing units: 25% of eligible plant and machinery cost, up to ₹25 lakh.",
      "Eligible units in notified backward areas or industrial estates: 15%, up to ₹30 lakh.",
      "Additional incentives may apply in specified cases, including employment generation and eligible entrepreneur categories.",
    ],
    steps: [
      "Prepare an expansion or diversification project report.",
      "Collect machinery quotations and investment details.",
      "Confirm eligibility with the District Industries Centre (DIC).",
      "Apply through the Tamil Nadu MSME incentives portal within the applicable period.",
    ],
    note:
      "Wrapping-machine manufacturing is not specifically listed in the 13 thrust sectors in the supplied eligibility checklist. Eligibility may depend on the unit’s location, MSME category, and applicable manufacturing category. Confirm with the Coimbatore DIC before budgeting for this subsidy.",
    links: [
      {
        label: "Capital Subsidy Portal",
        href: "https://msmeonline.tn.gov.in/incentives/capital/index.php",
      },
      {
        label: "Capital Subsidy Eligibility Checklist",
        href: "https://www.msmeonline.tn.gov.in/incentives/pdf/check_your_eligibility_for_capital_subsidy.PDF",
      },
    ],
  },
  {
    number: "02",
    type: "MACHINERY LOAN GUARANTEE",
    title: "MCGS-MSME Mutual Credit Guarantee Scheme",
    subtitle: "Guarantee support for machinery term loans",
    purpose:
      "Helps eligible MSMEs obtain term loans for purchasing plant, machinery, and equipment. The guarantee supports the lender; it is not a subsidy paid to the business.",
    eligibility: [
      "MSME unit with a valid Udyam Registration Number.",
      "The company must not be an NPA with any lender.",
      "Equipment and machinery must make up at least 60% of project cost.",
    ],
    support: [
      "For general MSMEs, loan amount under guarantee is up to ₹100 crore, with 60% guarantee cover on the amount in default.",
      "An initial contribution of 5% of the loan amount, capped at ₹5 crore, is required; the current guidelines provide for refunds from the fourth year.",
      "Loans up to ₹50 crore may have repayment up to eight years and up to two years’ principal moratorium, subject to lender approval.",
      "The lending institution sets the interest rate under applicable RBI guidelines.",
    ],
    steps: [
      "Prepare a machinery purchase project report and supplier quotations.",
      "Apply for a term loan with a participating bank or eligible lender.",
      "Ask the lender to assess the loan under MCGS-MSME.",
    ],
    note:
      "A guarantee protects the lender against part of a default. For example, 60% guarantee cover on a loan is not a 60% grant to the company. Lender approval and scheme conditions apply.",
    links: [
      {
        label: "Current NCGTC Operational Guidelines",
        href: "https://www.ncgtc.in/content/products/0/20260224/Operational_Guidelines_Mutual_Credit_Guarantee_Scheme_for_MSMEs_24022026_d1dfdc23ae.pdf",
      },
      { label: "NCGTC Schemes", href: "https://www.ncgtc.in/en" },
    ],
  },
  {
    number: "03",
    type: "CREDIT GUARANTEE",
    title: "CGTMSE Credit Guarantee Scheme",
    subtitle: "Credit access for Micro and Small Enterprises",
    purpose:
      "Helps eligible Micro and Small Enterprises seek bank finance without conventional collateral security or third-party guarantees.",
    eligibility: [
      "New or existing Micro and Small Enterprises with valid Udyam registration.",
      "The business must obtain eligible credit from a CGTMSE member lending institution.",
      "Medium enterprises are not eligible under the standard MSE scheme.",
    ],
    support: [
      "Eligible credit facilities may be covered up to ₹10 crore, subject to lender and scheme rules.",
      "Guarantee coverage generally ranges from 75% to 90%, depending on the loan and beneficiary category.",
      "A guarantee fee applies. Hybrid security may be considered for partly secured facilities.",
    ],
    steps: [
      "Check the business’s Udyam category and prepare the loan documents.",
      "Apply for credit with a CGTMSE member lender.",
      "Ask the lender to assess the facility for CGTMSE cover; the lender submits the guarantee application.",
    ],
    note:
      "CGTMSE does not sanction loans directly. The bank or other member lender decides whether to approve the loan and apply for guarantee cover.",
    links: [
      {
        label: "CGTMSE Scheme Document",
        href: "https://cgtmse.in/Default/ViewFile/?id=1743176302611_CGTMSE+-+Scheme+Document+CGS+I_updated+as+on+Apr+1+2025.pdf&path=Page",
      },
      { label: "CGTMSE Official Website", href: "https://www.cgtmse.in/" },
    ],
  },
  {
    number: "04",
    type: "QUALITY CERTIFICATION",
    title: "MSME Sustainable ZED Certification",
    subtitle: "Quality, productivity, and sustainability improvements",
    purpose:
      "Supports manufacturing MSMEs in improving product quality, production efficiency, workplace safety, and environmental performance.",
    eligibility: [
      "Existing manufacturing MSMEs with valid Udyam registration.",
      "Applicable to Micro, Small, and Medium manufacturing enterprises.",
      "Certification is voluntary; a new company is not required.",
    ],
    support: [
      "Certification cost subsidy: 80% for Micro, 60% for Small, and 50% for Medium enterprises.",
      "Women-owned MSMEs may receive 100% subsidy on certification cost under scheme conditions.",
      "An additional 10% may be available for eligible SC/ST-owned MSMEs and specified locations.",
      "A ₹10,000 joining reward may be available after taking the ZED Pledge, subject to conditions.",
    ],
    steps: [
      "Register on the ZED portal using the Udyam registration details.",
      "Take the ZED Pledge and select Bronze, Silver, or Gold certification.",
      "Complete the assessment and any required improvements.",
      "Receive certification after a successful assessment.",
    ],
    links: [
      {
        label: "ZED Certification Portal",
        href: "https://zed.msme.gov.in/",
      },
      {
        label: "Certification Subsidy Details",
        href: "https://zed.msme.gov.in/subsidy-on-cost-of-certification",
      },
    ],
  },
  {
    number: "05",
    type: "EXISTING UNIT UPGRADATION",
    title: "PMEGP Second Loan for Existing Units",
    subtitle: "Expansion, modernisation, and technology upgradation",
    purpose:
      "Supports eligible successful existing units previously financed under PMEGP, REGP, or MUDRA.",
    eligibility: [
      "The first loan must have been repaid within the stipulated period and its margin-money subsidy adjusted.",
      "The unit should have made profits for the previous three years.",
      "Udyam registration is mandatory.",
    ],
    support: [
      "Manufacturing project cost limit: ₹1 crore.",
      "Margin-money subsidy: 15% of eligible project cost, subject to scheme rules.",
      "The remaining amount is financed through a bank loan, subject to approval.",
    ],
    steps: [
      "Use the PMEGP second-loan application facility.",
      "Provide the first-loan details and Udyam registration number.",
      "Submit the upgradation project report through the eligible implementing agency and bank.",
    ],
    links: [
      {
        label: "PMEGP Second Loan Application",
        href: "https://www.ia-pmegp.msme.gov.in/Home/HomePage",
      },
      {
        label: "PMEGP Official Portal",
        href: "https://www.kviconline.gov.in/pmegpeportal/pmegphome",
      },
    ],
  },
  {
    number: "06",
    type: "TAMIL NADU ENTREPRENEUR SUPPORT",
    title: "Annal Ambedkar Business Champions Scheme",
    subtitle: "Support for eligible SC/ST-owned businesses",
    purpose:
      "Supports new and existing SC/ST-owned manufacturing and service businesses in Tamil Nadu, including expansion projects.",
    eligibility: [
      "Applicant must belong to the SC or ST community and meet the scheme’s ownership conditions.",
      "Proprietorships, partnerships, LLPs, OPCs, and private limited companies may qualify under applicable ownership rules.",
      "Applicants must generally be 18–55 years old; the supplied guidance notes a credit score of 650 or above.",
    ],
    support: [
      "Capital subsidy: 35% of eligible project cost, up to ₹1.5 crore.",
      "TIIC term loan may finance up to 65% of project cost, subject to appraisal.",
      "Interest subvention: 6%, subject to scheme rules.",
      "Eligible project cost may include land, plant, machinery, testing equipment, and computing devices; land cost is capped at 20% of project cost.",
    ],
    steps: [
      "Prepare a project report and machinery quotations.",
      "Collect community, ownership, and other required documents.",
      "Apply through the Tamil Nadu AABCS portal or contact TIIC / DIC.",
      "Complete the scheme and lender appraisal process.",
    ],
    links: [
      {
        label: "AABCS Application Portal",
        href: "https://msmeonline.tn.gov.in/aabcs/",
      },
      {
        label: "AABCS Scheme Details",
        href: "https://chengalpattu.nic.in/annal-ambedkar-business-champions-scheme/",
      },
    ],
  },
];

function Schemes() {
  return (
    <main className="schemes-page">
      <header className="schemes-hero">
        <span className="schemes-eyebrow">BUSINESS SUPPORT</span>
        <h1>MSME Schemes &amp; Support</h1>
        <p>
          A practical overview of subsidy, credit guarantee, and certification
          programmes that may support eligible manufacturing businesses.
        </p>
      </header>

      <section className="schemes-content" aria-label="Scheme details">
        <div className="schemes-notice">
          <Info size={21} aria-hidden="true" />
          <p>
            Scheme terms, funding limits, and eligibility can change. Treat
            these summaries as a starting point and confirm current requirements
            with the relevant department, DIC, TIIC, or lender before applying or
            preparing a project budget.
          </p>
        </div>

        <div className="schemes-list">
          {schemes.map((scheme) => (
            <details className="scheme-card" key={scheme.number}>
              <summary className="scheme-summary">
                <span className="scheme-number">{scheme.number}</span>
                <span className="scheme-summary-copy">
                  <span className="scheme-type">{scheme.type}</span>
                  <strong>{scheme.title}</strong>
                  <span className="scheme-subtitle">{scheme.subtitle}</span>
                </span>
                <ChevronDown className="scheme-chevron" size={22} aria-hidden="true" />
              </summary>

              <div className="scheme-details">
                <p className="scheme-purpose">{scheme.purpose}</p>

                <div className="scheme-detail-grid">
                  <section>
                    <h2>Eligibility overview</h2>
                    <ul>
                      {scheme.eligibility.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </section>

                  <section>
                    <h2>Support available</h2>
                    <ul>
                      {scheme.support.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </section>
                </div>

                {scheme.note && <p className="scheme-note">{scheme.note}</p>}

                <section className="scheme-steps">
                  <h2>How to apply</h2>
                  <ol>
                    {scheme.steps.map((step) => <li key={step}>{step}</li>)}
                  </ol>
                </section>

                <div className="scheme-links">
                  {scheme.links.map((link) => (
                    <a href={link.href} key={link.href} target="_blank" rel="noreferrer">
                      {link.label} <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Schemes;
