import React from "react";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import {
  EditorialHero,
  MobileStickyCta,
  SubtleReveal,
} from "@/components/editorial/EditorialPrimitives";

export const metadata = {
  title: "For Registered ART Clinics & Embryologists | Mediyaz ART Bank India",
  description:
    "Partner with Mediyaz ART Bank under Section 21 of the ART Act 2021. Certified donor sperm and oocyte supply, NABL diagnostic testing, and temperature-logged cryo-transit.",
};

const advantages = [
  {
    number: "01",
    title: "Strict Regulatory Compliance (ART Act 2021)",
    text: "Complete statutory adherence to National ART Registry reporting, single-lifetime egg donation limits, 180-day semen quarantine, and statutory donor anonymity under Sections 27 and 28.",
  },
  {
    number: "02",
    title: "NABL Diagnostic & Genetic Transparency",
    text: "Every donor profile is backed by comprehensive NABL diagnostic reports: Hb HPLC Thalassemia testing, G6PD enzyme assays, high-resolution G-band karyotypes, and dual serological screening.",
  },
  {
    number: "03",
    title: "Cryo-Viability & Protocol Standardization",
    text: "Closed-system vitrification for oocytes and controlled-rate freezing for semen, delivering reliable post-thaw recovery parameters for your embryology team with standardized thaw protocols.",
  },
  {
    number: "04",
    title: "Direct Cold-Chain Transit Coordination",
    text: "Certified liquid nitrogen dry vapor shippers sustaining -150°C to -196°C, equipped with continuous temperature logging and dual tamper-evident custody seals, delivered directly to your clinic OT.",
  },
];

const clinicResources = [
  {
    href: "/clinics/become-partners",
    label: "Clinic Partnership Agreement",
  },
  {
    href: "/aspiring-parents/donors",
    label: "Donor Screening Process",
  },
  {
    href: "/aspiring-parents/genetic-screening",
    label: "Genetic & Diagnostic Panels",
  },
  {
    href: "/aspiring-parents/assurance-programs",
    label: "Cryo-Viability Standards",
  },
];

const ClinicsPage = () => {
  return (
    <div className="font-body w-full bg-white text-[#162d34] pb-20 lg:pb-0">

      {/* ================= HERO ================= */}
      <EditorialHero
        title="For Registered ART Clinics"
        subtitle="Certified donor sperm and oocyte supply under Section 21 of the ART Act 2021, backed by NABL diagnostic transparency and validated cold-chain transit."
        badgeText="Section 21 Statutory Supply • ART (Regulation) Act, 2021"
        imageSrc="/img/about_4.webp"
        imageAlt="ART Clinic Partnership - Mediyaz ART Bank India"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "For Registered ART Clinics" },
        ]}
        anchors={[
          { label: "Statutory Mandate", href: "#overview" },
          { label: "Clinical Advantages", href: "#advantages" },
          { label: "Clinic Affiliation", href: "#partner" },
        ]}
      />

      {/* ================= MAIN CONTENT ================= */}
      <section className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_340px]">
          {/* LEFT CONTENT */}
          <div className="min-w-0">
            {/* INTRO */}
            <div id="overview" className="scroll-mt-32">
              <p className="text-base sm:text-lg leading-relaxed text-[#41595f] max-w-[65ch]">
                Under Section 21 of the Assisted Reproductive Technology
                (Regulation) Act, 2021, an ART Bank is statutorily authorized to
                supply donor gametes exclusively to officially registered ART
                Clinics (Level 1 and Level 2) upon receipt of a written
                requisition signed by a registered medical practitioner. Mediyaz
                ART Bank partners with leading fertility centers and IVF
                laboratories across India to deliver cryopreserved donor gametes
                with complete regulatory compliance, full pedigree
                documentation, and verified cold-chain integrity.
              </p>
            </div>

            {/* CLINICAL ADVANTAGES */}
            <div id="advantages" className="scroll-mt-32 mt-12 sm:mt-14">
              <h2 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#162d34]">
                Clinical &amp; Regulatory Advantages for Clinics
              </h2>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {advantages.map((item) => (
                  <SubtleReveal key={item.number}>
                    <div className="h-full rounded-2xl border border-[#285b63]/15 bg-[#edf5f2] p-6">
                      <div className="h-10 w-10 rounded-xl bg-[#1d3840] text-[#e3c582] flex items-center justify-center font-bold text-sm tabular-nums mb-4">
                        {item.number}
                      </div>
                      <h3 className="font-editorial text-lg font-semibold text-[#162d34] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#41595f] leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </SubtleReveal>
                ))}
              </div>
            </div>

            {/* CTA BANNER */}
            <SubtleReveal>
              <div
                id="partner"
                className="scroll-mt-32 mt-12 sm:mt-14 rounded-2xl bg-[#162d34] p-7 sm:p-10 text-white"
              >
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-white">
                  Register Your ART Clinic Partnership
                </h3>
                <p className="mt-3 text-sm sm:text-base text-white/85 leading-relaxed max-w-[60ch]">
                  Streamline donor gamete requisitioning for your clinical
                  practice. Inquire today to establish compliant clinical
                  affiliation agreements under the ART (Regulation) Act, 2021.
                </p>
                <div className="mt-6 flex flex-wrap gap-3.5">
                  <Link
                    href="/clinics/become-partners"
                    className="focus-ring min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-6 py-3 text-sm font-semibold text-white transition-colors"
                  >
                    <span>Partner With Us</span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href="/contacts"
                    className="focus-ring min-h-[44px] inline-flex items-center justify-center rounded-xl bg-white/10 border border-white/25 hover:bg-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors"
                  >
                    Contact Clinical Coordinator
                  </Link>
                </div>
              </div>
            </SubtleReveal>
          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="space-y-6 lg:sticky lg:top-[128px] self-start">
            <div className="rounded-2xl border border-[#1d3840]/12 bg-white p-6">
              <h3 className="font-editorial text-lg font-semibold text-[#162d34] mb-4">
                Clinic Resources
              </h3>
              <ul className="space-y-1 text-sm">
                {clinicResources.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="focus-ring min-h-[44px] flex items-center gap-2.5 py-2 px-2 -mx-2 rounded-lg text-[#285b63] hover:text-[#c53b2c] hover:bg-[#faf7f0] font-medium transition-colors"
                    >
                      <ArrowRight
                        className="w-4 h-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#faf7f0] p-6 text-center border border-[#1d3840]/12">
              <h4 className="font-editorial text-lg font-semibold text-[#162d34]">
                Direct Clinical Desk
              </h4>
              <p className="mt-2 text-xs sm:text-sm text-[#41595f] leading-relaxed">
                Reproductive endocrinologists and embryology lab directors can
                connect directly with our medical directorate.
              </p>
              <a
                href="tel:+919667780807"
                className="focus-ring mt-4 min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1d3840] hover:bg-[#162d34] px-4 py-2.5 font-semibold text-sm text-white tabular-nums transition-colors"
              >
                <Phone
                  className="w-4 h-4 text-[#e3c582] shrink-0"
                  aria-hidden="true"
                />
                <span>+91 96677 80807</span>
              </a>
            </div>
          </aside>
        </div>
      </section>

      <MobileStickyCta
        primaryLabel="Partner With Us"
        primaryHref="/clinics/become-partners"
      />
    </div>
  );
};

export default ClinicsPage;
