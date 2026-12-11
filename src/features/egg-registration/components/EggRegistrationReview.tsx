"use client";

import React, { useState } from "react";
import { ShieldCheck, FileText, ArrowDown, CheckCircle2 } from "lucide-react";
import type {
  EggPersonalInfo,
  EggContactInfo,
  EggDonorInfo,
  EggMedicalInfo,
  EggDocuments,
  EggConsent,
} from "../validations/egg-registration.schema";

interface EggRegistrationReviewProps {
  registrationId?: string | null;
  personalInfo: EggPersonalInfo;
  contactInfo: EggContactInfo;
  donorInfo: EggDonorInfo;
  medicalInfo: EggMedicalInfo;
  documents: EggDocuments;
  consent: EggConsent;
  errors: Record<string, string>;
  updateConsent: (data: Partial<EggConsent>) => void;
  onEditStep: (step: number) => void;
}

type DocTab = "all" | "reg" | "contract" | "info" | "affidavit";

const formatAddress = (addr = "", city = "", state = "", country = "India", pin = "") => {
  const parts = [addr, city, state, country, pin].filter((p) => Boolean(p?.trim()));
  return parts.length > 0 ? parts.join(", ") : "—";
};

function Val({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-semibold text-[#1d3840] underline decoration-[#285b63]/30 underline-offset-2">
      {children || "—"}
    </span>
  );
}

function DocumentSheet({
  id,
  docNumber,
  title,
  hindiTitle,
  subtitle,
  children,
}: {
  id: string;
  docNumber: string;
  title: string;
  hindiTitle?: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <article
      id={id}
      className="rounded-2xl border border-[#1d3840]/15 bg-white overflow-hidden"
    >
      <div className="bg-[#faf7f0] border-b border-[#1d3840]/12 px-5 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="min-w-0">
          <h2 className="font-editorial text-lg sm:text-xl font-semibold text-[#162d34] leading-snug">
            {title}
          </h2>
          {hindiTitle && (
            <p className="text-xs sm:text-sm text-[#41595f] mt-0.5">{hindiTitle}</p>
          )}
          {subtitle && (
            <p className="text-xs text-[#536c72] mt-0.5">{subtitle}</p>
          )}
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#285b63] bg-white border border-[#285b63]/20 px-2.5 py-1 rounded-full shrink-0 self-start sm:self-center">
          <FileText className="w-3 h-3" aria-hidden="true" />
          {docNumber}
        </span>
      </div>

      <div className="px-5 sm:px-9 py-6 sm:py-8 text-[#162d34] leading-relaxed">
        {children}
      </div>
    </article>
  );
}

export function EggRegistrationReview({
  personalInfo,
  contactInfo,
  donorInfo,
  medicalInfo,
  documents,
  consent,
  errors,
  updateConsent,
}: EggRegistrationReviewProps) {
  const [activeDoc, setActiveDoc] = useState<DocTab>("all");

  const fullAddress = formatAddress(
    contactInfo.currentAddress,
    contactInfo.city,
    contactInfo.state,
    contactInfo.country,
    contactInfo.pincode
  );

  const permAddress = formatAddress(
    contactInfo.permanentAddress || contactInfo.currentAddress,
    contactInfo.city,
    contactInfo.state,
    contactInfo.country,
    contactInfo.pincode
  );

  const today = new Date();
  const day = today.getDate();
  const month = today.toLocaleString("default", { month: "long" });
  const year = today.getFullYear();
  const displayDate = today.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  const spouseName = personalInfo.husbandName || personalInfo.spouseName || "";
  const spouseEducation = personalInfo.husbandEducation || personalInfo.spouseEducation || "";
  const spouseOccupation = personalInfo.husbandOccupation || personalInfo.spouseOccupation || "";

  const isMarried = personalInfo.maritalStatus === "Married";
  const totalDeclarations = isMarried ? 5 : 4;
  const confirmedDeclarations = [
    consent.confirmTruth,
    consent.agreeVoluntary,
    consent.confirmOnceInLifetime,
    ...(isMarried ? [consent.husbandConsentConfirmed] : []),
    consent.allowStorage,
  ].filter(Boolean).length;

  const docTabs: Array<{ id: DocTab; label: string }> = [
    { id: "all", label: "All Documents (4)" },
    { id: "reg", label: "1. Registration Form" },
    { id: "contract", label: "2. Donor Contract" },
    { id: "info", label: "3. Information Form" },
    { id: "affidavit", label: "4. Sworn Affidavit" },
  ];

  const scrollToConsent = () => {
    const el = document.getElementById("statutory-consent-section");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const showReg = activeDoc === "all" || activeDoc === "reg";
  const showContract = activeDoc === "all" || activeDoc === "contract";
  const showInfo = activeDoc === "all" || activeDoc === "info";
  const showAffidavit = activeDoc === "all" || activeDoc === "affidavit";

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* ──────────────── DOCUMENT NAVIGATOR BAR ──────────────── */}
      <div className="rounded-xl border border-[#1d3840]/12 bg-[#faf7f0]/80 p-3 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-1.5 flex-wrap">
          {docTabs.map((tab) => {
            const isActive = activeDoc === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveDoc(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#1d3840] text-white"
                    : "bg-white text-[#41595f] border border-[#1d3840]/12 hover:bg-[#edf5f2] hover:text-[#162d34]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={scrollToConsent}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#285b63] bg-[#edf5f2] hover:bg-[#dcebe6] border border-[#285b63]/20 transition-colors cursor-pointer"
        >
          <span>Declarations ({confirmedDeclarations}/{totalDeclarations})</span>
          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* ──── DOCUMENT 1: REGISTRATION FORM FOR OOCYTE DONOR ──── */}
      {/* ───────────────────────────────────────────────────────────── */}
      {showReg && (
        <DocumentSheet
          id="doc-reg"
          docNumber="Document 1 of 4"
          title="Registration Form for Oocyte Donor"
          hindiTitle="अंडाणु दाता पंजीकरण प्रपत्र"
        >
          {/* Preamble Declarations: English & Hindi */}
          <div className="space-y-3 text-[13px] sm:text-sm leading-relaxed">
            <p className="text-[#162d34]">
              I, <Val>{personalInfo.fullName}</Val> W/O <Val>{spouseName}</Val>, House No.{" "}
              <Val>{fullAddress}</Val> and Aadhar No <Val>{personalInfo.aadhaarNumber}</Val> date of
              birth <Val>{personalInfo.dateOfBirth}</Val> and Mobile no{" "}
              <Val>{contactInfo.mobileNumber}</Val>, is willing to donate my oocyte to needy
              couple/woman and agree to abide by following terms.
            </p>

            <p className="text-[#41595f] bg-[#faf7f0]/80 border border-[#1d3840]/8 rounded-xl px-4 py-3 text-xs sm:text-[13px]">
              मैं, <Val>{personalInfo.fullName}</Val> पत्नी <Val>{spouseName}</Val>, मकान नं0:{" "}
              <Val>{fullAddress}</Val> और आधार नंबर <Val>{personalInfo.aadhaarNumber}</Val> जन्म तिथि{" "}
              <Val>{personalInfo.dateOfBirth}</Val> और मोबाइल नंबर{" "}
              <Val>{contactInfo.mobileNumber}</Val>, जरूरतमंद जोड़े/महिला को अपना अंडाणु दान करने को
              तैयार हूं और निम्नलिखित शर्तों का पालन करने के लिए सहमत हैं।
            </p>
          </div>

          {/* Points 1 to 8: Both English & Hindi */}
          <ol className="mt-6 space-y-4 text-xs sm:text-[13px]">
            {[
              {
                en: `My date of birth ${personalInfo.dateOfBirth || "—"}, age as on today is more than twenty-three years and less than thirty-five years.`,
                hi: `मेरी जन्म तिथि ${personalInfo.dateOfBirth || "—"} है और आज की मेरी आयु तेईस वर्ष से अधिक और पैंतीस वर्ष से कम है ।`,
              },
              {
                en: "I agree that I am registering for donating my oocyte for non-commercial purpose and for the purposes of assisted reproductive technology services arising due to infertility, disease and/or social and medical concerns.",
                hi: "मैं सहमत हूं कि मैं गैर-वाणिज्यिक उद्देश्य के लिए और बांझपन, बीमारी और/या सामाजिक और चिकित्सा चिंताओं के कारण उत्पन्न होने वाली सहायक प्रजनन प्रौद्योगिकी सेवाओं के उद्देश्यों के लिए अपना ओसाइट दान करने के लिए पंजीकरण कर रही हूं।",
              },
              {
                en: "I agree that I am willing to undergo pathology tests which are required to be done under the provisions of the Assisted Reproductive Technology (Regulation) Act, 2021 and Rules made thereunder.",
                hi: "मैं सहमत हूं कि मैं पैथोलॉजी टेस्ट कराने की इच्छुक हूं, जो कि सहायक प्रजनन प्रौद्योगिकी (विनियमन) अधिनियम, 2021 और उसके तहत बनाए गए नियमों के प्रावधानों के तहत किया जाना आवश्यक है।",
              },
              {
                en: "I confirm that at this stage and to the best of my knowledge I am not suffering from any known infectious diseases or genetic disorders.",
                hi: "मैं पुष्टि करती हूं कि इस स्तर पर और जहां तक मेरी जानकारी है, मैं किसी ज्ञात संक्रामक रोग या आनुवंशिक विकार से पीड़ित नहीं हूं।",
              },
              {
                en: "I agree that I will donate my oocyte to the needy couple/woman and go to the ART Clinic whenever informed by ART Bank namely (MEDIYAZ ART BANK) in the event my oocyte is collected/retrieved and preserved, same may be used for the purposes specified in the Assisted Reproductive Technology (Regulation) Act, 2021.",
                hi: "मैं सहमत हूं कि मैं अपना ऊसाइट/ अंडाणु जरूरतमंद दंपति/महिला को दान कर दूंगी और जब भी एआरटी बैंक अर्थात् (मेडियाज़ एआरटी बैंक) द्वारा सूचित किया जाएगा तो मैं एआरटी क्लिनिक जाऊंगी और यदि मेरे ऊसाइट का नमूना एकत्र और संरक्षित किया जाता है, तो उसका उपयोग सहायक प्रजनन प्रौद्योगिकी (विनियमन) अधिनियम, २०२१ में निर्दिष्ट उद्देश्य के लिए किया जा सकता है।",
              },
              {
                en: "I agree and affirm that I will not try to know the identity of recipient and disclose the same to any person in the event the identity of recipient is come within my knowledge as per law.",
                hi: "मैं सहमत हूं और पुष्टि करती हूं कि मैं प्राप्तकर्ता की पहचान जानने की कोशिश नहीं करूंगी और कानून के अनुसार प्राप्तकर्ता की पहचान मेरी जानकारी में आने की स्थिति में किसी भी व्यक्ति को इसका खुलासा नहीं करूंगी।",
              },
              {
                en: "I undertake and confirm that I am registering myself for donating my oocyte with ART Bank namely (MEDIYAZ ART BANK) for the first time and have not registered with any other ART Bank before. I further undertake and confirm that I have never donated my oocyte to any couple/woman in past and will never donate my oocyte to any couple/woman more than one in my life.",
                hi: "मैं वचन देती हूं और पुष्टि करती हूं कि मैं पहली बार एआरटी बैंक अर्थात् (मेडियाज़ एआरटी बैंक) के साथ अपना ओसाइट/अंडाणु दान करने के लिए खुद को पंजीकृत कर रही हूं और पहले किसी अन्य एआरटी बैंक के साथ पंजीकृत नहीं हूं। मैं आगे वचन देती हूं और पुष्टि करती हूं कि मैंने अतीत में कभी भी किसी जोड़े/महिला को अपना अंडाणु दान नहीं किया है और अपने जीवन में एक के अलावे कभी भी किसी भी जोड़े/महिला को अपना अंडाणु दान नहीं करूंगी।",
              },
              {
                en: "I confirm and verify that the above-mentioned facts are true and correct to the best of my knowledge.",
                hi: "मैं पुष्टि करती हूं और सत्यापित करती हूं कि उपर्युक्त तथ्य मेरी सर्वोत्तम जानकारी के अनुसार सत्य और सही हैं।",
              },
            ].map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 pb-4 border-b border-[#1d3840]/8 last:border-b-0 last:pb-0"
              >
                <span className="w-6 h-6 rounded-full bg-[#edf5f2] text-[#1d3840] font-semibold text-[11px] tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <div className="space-y-1.5 flex-1">
                  <p className="text-[#162d34] leading-relaxed">{item.en}</p>
                  <p className="text-[#41595f] leading-relaxed">{item.hi}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* Signature Block */}
          <div className="mt-8 pt-6 border-t border-[#1d3840]/12 flex justify-start">
            <div className="rounded-xl border border-[#1d3840]/12 bg-[#faf7f0]/60 px-6 py-4 text-center min-w-[220px]">
              <div className="min-h-[48px] flex items-end justify-center mb-2">
                {documents?.signature?.url ? (
                  <img
                    src={documents.signature.url}
                    alt="Donor Signature"
                    className="max-h-12 max-w-[150px] object-contain"
                  />
                ) : (
                  <span className="text-[#536c72] italic text-xs">Digital Signature on File</span>
                )}
              </div>
              <div className="border-t border-[#1d3840]/30 pt-2">
                <p className="text-xs font-semibold text-[#162d34]">Oocyte Donor Signature</p>
                <p className="text-[11px] text-[#536c72] mt-0.5">
                  Self-Attested copy of Aadhaar Enclosed
                </p>
              </div>
            </div>
          </div>
        </DocumentSheet>
      )}

      {/* ───────────────────────────────────────────────────────────── */}
      {/* ──── DOCUMENT 2: CONTRACT BETWEEN ART BANK AND OOCYTE DONOR ──── */}
      {/* ───────────────────────────────────────────────────────────── */}
      {showContract && (
        <DocumentSheet
          id="doc-contract"
          docNumber="Document 2 of 4"
          title="Contract between the ART Bank and the Oocyte Donor"
          hindiTitle="एआरटी बैंक और अंडाणु दाता के बीच अनुबंध"
        >
          <p className="text-[13px] sm:text-sm text-[#162d34] mb-5">
            The ART bank and the Donor agree to come into this contract today on{" "}
            <Val>{displayDate}</Val> as per the following conditions.
          </p>

          {/* First Part & Second Part */}
          <div className="space-y-4 text-xs sm:text-[13px] mb-6">
            <div className="rounded-xl border border-[#1d3840]/10 bg-[#faf7f0]/60 p-4 space-y-2.5">
              <p className="text-[#162d34]">
                <strong className="font-semibold text-[#1d3840]">First Part</strong> being{" "}
                <strong className="font-semibold">(MEDIYAZ ART BANK)</strong> having its office at{" "}
                <strong className="font-semibold">366/4, Govindpuri Kalka ji new Delhi 110019</strong>,
                and the registered office at{" "}
                <strong className="font-semibold">366/4, Govindpuri Kalka ji new Delhi 110019</strong>,
                herein referred to as the <strong className="font-semibold">ART Bank</strong> (which
                expression shall, unless repugnant to the context or meaning thereof, be deemed to mean
                and include legal representatives, administrators, etc., of the said ART Bank);
              </p>
              <p className="text-[#41595f]">
                पहला भाग <strong className="font-semibold">(मेडियाज़ एआरटी बैंक)</strong>, जिसका कार्यालय{" "}
                <strong className="font-semibold">366/4, गोविंदपुरी कालका जी नई दिल्ली 110019</strong> में है,
                और पंजीकृत कार्यालय{" "}
                <strong className="font-semibold">366/4, गोविंदपुरी कालका जी नई दिल्ली 110019</strong> में है,
                जिसे यहां <strong className="font-semibold">एआरटी बैंक</strong> कहा गया है (जो अभिव्यक्ति है जब
                तक कि यह संदर्भ या उसके अर्थ के प्रतिकूल न हो, इसका मतलब यह माना जाएगा और इसमें उक्त एआरटी बैंक
                के कानूनी प्रतिनिधि, प्रशासक आदि शामिल होंगे);
              </p>
            </div>

            <div className="text-center text-xs font-semibold tracking-wider uppercase text-[#536c72]">
              And / तथा
            </div>

            <div className="rounded-xl border border-[#1d3840]/10 bg-[#faf7f0]/60 p-4 space-y-2.5">
              <p className="text-[#162d34]">
                <strong className="font-semibold text-[#1d3840]">Second Part</strong> I{" "}
                <Val>{personalInfo.fullName}</Val> W/O <Val>{spouseName}</Val>
                {Boolean(spouseEducation) && <> (Education: {spouseEducation})</>}, Residential Address
                (as per Aadhaar card): <Val>{permAddress}</Val>, Current Address:{" "}
                <Val>{fullAddress}</Val> and Aadhar No <Val>{personalInfo.aadhaarNumber}</Val> date of
                birth <Val>{personalInfo.dateOfBirth}</Val> and Mobile no{" "}
                <Val>{contactInfo.mobileNumber}</Val>, herein referred to as the Donor (which
                expression shall, unless repugnant to the context or meaning thereof, be deemed to mean
                and include legal representatives, administrators, etc., of the said Clinic.
              </p>
              <p className="text-[#41595f]">
                दूसरा भाग है मैं <Val>{personalInfo.fullName}</Val> पत्नी <Val>{spouseName}</Val>
                {Boolean(spouseEducation) && <> (शिक्षा: {spouseEducation})</>}, आवासीय पता (आधार कार्ड के
                अनुसार): <Val>{permAddress}</Val>, वर्तमान पता: <Val>{fullAddress}</Val> और आधार नं{" "}
                <Val>{personalInfo.aadhaarNumber}</Val> जन्म तिथि <Val>{personalInfo.dateOfBirth}</Val>{" "}
                और मोबाइल नं <Val>{contactInfo.mobileNumber}</Val>, को यहां दाता के रूप में संदर्भित किया गया है
                (यह अभिव्यक्ति, जब तक कि संदर्भ या उसके अर्थ के प्रतिकूल न हो, उक्त क्लिनिक के कानूनी प्रतिनिधियों,
                प्रशासकों आदि को शामिल माना जाएगा।
              </p>
            </div>
          </div>

          {/* Whereas Section */}
          <div className="my-6 space-y-3">
            <h3 className="font-editorial text-base font-semibold text-[#162d34] border-b border-[#1d3840]/10 pb-2">
              Whereas / जबकि
            </h3>
            <ol className="space-y-3 text-xs sm:text-[13px]">
              {[
                {
                  en: "The first part is ART bank that is established, amongst other purposes, to collect, screen and supply oocyte donor to ART clinics for use in ART procedures.",
                  hi: "पहला भाग एआरटी बैंक है जो अन्य उद्देश्यों के साथ-साथ एआरटी प्रक्रियाओं में उपयोग के लिए एआरटी क्लीनिकों में ओओसाइट डोनर को इकट्ठा करने, स्क्रीन करने और आपूर्ति करने के लिए स्थापित किया गया है।",
                },
                {
                  en: "The second part is an individual who has willingly agreed to donate her oocytes to the ART clinic against a consideration for the same.",
                  hi: "दूसरा भाग एक व्यक्ति का है जो स्वेच्छा से एआरटी क्लिनिक को अपने अंडाणु दान करने के लिए सहमत हो गया है।",
                },
                {
                  en: "That the ART Bank and the Donor have, therefore, come to form this contract to facilitate the process with the laid down terms and conditions.",
                  hi: "इसलिए, एआरटी बैंक और दाता ने निर्धारित नियमों और शर्तों के साथ प्रक्रिया को सुविधाजनक बनाने के लिए यह अनुबंध तैयार किया है।",
                },
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#edf5f2] text-[#1d3840] font-semibold text-[11px] tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div className="space-y-1 flex-1">
                    <p className="text-[#162d34]">{item.en}</p>
                    <p className="text-[#41595f]">{item.hi}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* NOW THIS INDENTURE WITNESSETH THAT */}
          <div className="mt-6 space-y-3">
            <h3 className="font-editorial text-base font-semibold text-[#162d34] border-b border-[#1d3840]/10 pb-2">
              Now This Indenture Witnesseth That
            </h3>
            <ol className="space-y-4 text-xs sm:text-[13px]">
              {[
                {
                  en: "The ART Bank agrees to screen and select oocyte donors and to supply them to ART clinics desiring of oocyte donors as per the rules laid down in the ART (Regulation) Act.2021.",
                  hi: "एआरटी बैंक अण्डाणु दाताओं की जांच और चयन करने तथा एआरटी (विनियमन) अधिनियम 2021 में निर्धारित नियमों के अनुसार अण्डाणु दाताओं की इच्छा रखने वाले एआरटी क्लीनिकों को उनकी आपूर्ति करने के लिए सहमत है।",
                },
                {
                  en: "The Donor agrees to disclose the true facts of herself and not to suppress any personal details to the Bank, including family history, genetic background, criminal background, religion, etc. The ART Bank agrees to keep all information about the Donor confidential. No information shall be disclosed by the ART Bank except by an order of a court or to the Indian Council of Medical Research. If any information is suppressed by the Donor and that suppression causes any damage in the ART procedure or to the patient, then the ART Bank will not be responsible for it but only the Donor will be responsible and punishable under the provisions of law.",
                  hi: "दाता अपने बारे में सही तथ्यों का खुलासा करने और पारिवारिक इतिहास, आनुवंशिक पृष्ठभूमि, आपराधिक पृष्ठभूमि, धर्म आदि सहित बैंक के किसी भी व्यक्तिगत विवरण को न छिपाने के लिए सहमत है। एआरटी बैंक दाता के बारे में सभी जानकारी को गोपनीय रखने के लिए सहमत है। कोई भी जानकारी अदालत के आदेश या भारतीय चिकित्सा अनुसंधान परिषद को छोड़कर घोषित नहीं की जाएगी। यदि कोई दाता द्वारा जानकारी छिपाई जाती है और उस दमन से एआरटी प्रक्रिया में या रोगी को कोई क्षति होती है, तो एआरटी बैंक इसके लिए जिम्मेदार नहीं होगा, बल्कि केवल दाता ही जिम्मेदार होगा और कानून के प्रावधानों के तहत दंडनीय होगा।",
                },
                {
                  en: "The Donor agrees to relinquish all parental rights over the child, which may be conceived from his gamete.",
                  hi: "दाता बच्चे पर सभी माता-पिता के अधिकारों को त्यागने के लिए सहमत है, जो उसके युग्मक से उत्पन्न हो सकता है|",
                },
                {
                  en: "The Donor, agrees to take consent of her husband before donating her oocytes and also produce the same before the ART bank at the time of signing this agreement.",
                  hi: "दाता, अपने अंडाणु दान करने से पहले अपने पति की सहमति लेने के लिए सहमत है और इस समझौते पर हस्ताक्षर करने के समय इसे एआरटी बैंक के समक्ष भी प्रस्तुत करेगी।",
                },
                {
                  en: "The ART Bank agrees to inform the Donor about all the tests that would be necessary for the safety and protection of the ART procedure. The Donor agrees to undergo all the tests required by the ART Bank and ART Clinic. The ART Bank also agrees to inform the Donor about the results of the above tests.",
                  hi: "एआरटी बैंक दाता को उन सभी परीक्षणों के बारे में सूचित करने के लिए सहमत है जो एआरटी प्रक्रिया की सुरक्षा और सुरक्षा के लिए आवश्यक होंगे। दाता एआरटी बैंक और एआरटी क्लिनिक द्वारा आवश्यक सभी परीक्षणों से गुजरने के लिए सहमत है। एआरटी बैंक उपरोक्त परीक्षणों के परिणामों के बारे में दाता को सूचित करने के लिए भी सहमत है।",
                },
                {
                  en: "The Donor agrees to be assigned to ART clinic as directed by the ART Bank for the purposes of undergoing oocyte donation.",
                  hi: "दाता अंडाणु दान के प्रयोजनों के लिए एआरटी बैंक के निर्देशानुसार एआरटी क्लिनिक को सौंपे जाने के लिए सहमत है।",
                },
                {
                  en: "The Donor agrees to undergo ovarian stimulation by taking regular medication as directed by the ART clinic and come regularly for follow up as directed.",
                  hi: "दाता एआरटी क्लिनिक के निर्देशानुसार नियमित दवा लेकर डिम्बग्रंथि उत्तेजना से गुजरने और निर्देशानुसारअनुवर्ती कार्रवाई के लिए नियमित रूप से आने के लिए सहमत है।",
                },
                {
                  en: "The donor has been adequately informed by the ART Bank about the procedure and its potential complications.",
                  hi: "एआरटी बैंक द्वारा दाता को प्रक्रिया और इसकी संभावित जटिलताओं के बारे में पर्याप्त जानकारी दी गई है।",
                },
                {
                  en: "The Donor agrees not to discontinue treatment midway except on medical Advice of the ART clinic.",
                  hi: "दाता एआरटी क्लिनिक की चिकित्सा सलाह के अलावा बीच में इलाज बंद नहीं करने पर सहमत है।",
                },
                {
                  en: "The ART Bank and the Donor agree to abide by all the relevant provisions relating to sourcing, storage, handling and record keeping for gametes, embryos duties of patients, donors, respectively, of the ART (Regulation) Act. 2021.",
                  hi: "बैंक और दाता एआरटी (विनियमन) अधिनियम 2021 के क्रमशः युग्मक, भ्रूण और रोगियों, दाताओं के कर्तव्यों के लिए सोर्सिंग, भंडारण, हैंडलिंग और रिकॉर्ड रखने से संबंधित सभी प्रासंगिक प्रावधानों का पालन करने के लिए सहमत हैं।",
                },
                {
                  en: "This agreement is signed by both the parties after a clear understanding of all the issues involved, and in full senses and under no pressure from any person.",
                  hi: "सभी की स्पष्ट समझ के बाद इस समझौते पर दोनों पक्षों द्वारा हस्ताक्षर किए जाते हैं जो मुद्दे शामिल हैं, और पूरे होश-हवास में और किसी भी व्यक्ति के दबाव में नहीं।",
                },
              ].map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 pb-4 border-b border-[#1d3840]/8 last:border-b-0 last:pb-0"
                >
                  <span className="w-6 h-6 rounded-full bg-[#edf5f2] text-[#1d3840] font-semibold text-[11px] tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div className="space-y-1.5 flex-1">
                    <p className="text-[#162d34] leading-relaxed">{item.en}</p>
                    <p className="text-[#41595f] leading-relaxed">{item.hi}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Contract Signature Block */}
          <div className="mt-8 pt-6 border-t border-[#1d3840]/12 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#1d3840]/12 bg-[#faf7f0]/60 px-6 py-4 text-center">
              <div className="min-h-[48px] flex items-end justify-center mb-2">
                <img
                  src="/images/signature.png"
                  alt="Director Signature"
                  className="max-h-12 max-w-[150px] object-contain"
                />
              </div>
              <div className="border-t border-[#1d3840]/30 pt-2">
                <p className="text-xs font-semibold text-[#162d34]">For MEDIYAZ ART BANK</p>
                <p className="text-[11px] text-[#536c72] mt-0.5">Proprietor &middot; First Part</p>
              </div>
            </div>

            <div className="rounded-xl border border-[#1d3840]/12 bg-[#faf7f0]/60 px-6 py-4 text-center">
              <div className="min-h-[48px] flex items-end justify-center mb-2">
                {documents?.signature?.url ? (
                  <img
                    src={documents.signature.url}
                    alt="Donor Signature"
                    className="max-h-12 max-w-[150px] object-contain"
                  />
                ) : (
                  <span className="text-[#536c72] italic text-xs">Digital Signature on File</span>
                )}
              </div>
              <div className="border-t border-[#1d3840]/30 pt-2">
                <p className="text-xs font-semibold text-[#162d34]">Signature of Donor</p>
                <p className="text-[11px] text-[#536c72] mt-0.5">Second Part</p>
              </div>
            </div>
          </div>
        </DocumentSheet>
      )}

      {/* ───────────────────────────────────────────────────────────── */}
      {/* ──── DOCUMENT 3: INFORMATION FORM FOR OOCYTE DONOR ──── */}
      {/* ───────────────────────────────────────────────────────────── */}
      {showInfo && (
        <DocumentSheet
          id="doc-info"
          docNumber="Document 3 of 4"
          title="Information Form for Oocyte Donor"
          subtitle="Statutory Clinical & Phenotypic Record under ART Rules, 2022"
        >
          {/* Section: Basic Information */}
          <div className="space-y-2.5 mb-6 text-xs">
            <h3 className="font-editorial text-base font-semibold text-[#162d34]">
              Basic Information &amp; Clinical History
            </h3>
            <div className="rounded-xl border border-[#1d3840]/15 overflow-x-auto">
              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="bg-[#faf7f0] border-b border-[#1d3840]/15 text-[#1d3840] font-semibold">
                    <th className="px-3 py-2.5 text-left border-r border-[#1d3840]/12 w-[28%]">
                      Personal Information
                    </th>
                    <th className="px-3 py-2.5 text-left border-r border-[#1d3840]/12 w-[22%]">
                      Value
                    </th>
                    <th className="px-3 py-2.5 text-left border-r border-[#1d3840]/12 w-[36%]">
                      History
                    </th>
                    <th className="px-3 py-2.5 text-left w-[14%]">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1d3840]/10">
                  <tr>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 text-[#41595f]">Donor Name</td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 font-semibold text-[#162d34]">
                      {personalInfo.fullName || "—"}
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 text-[#41595f]">
                      9. Obstetric history
                    </td>
                    <td className="px-3 py-2 font-medium text-[#162d34]">
                      {donorInfo.obstetricHistory || "No"}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 text-[#41595f]">
                      1. Identification number (Donor)
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 font-mono font-semibold text-[#162d34]">
                      {personalInfo.aadhaarNumber || "—"}
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 pl-5 text-[#41595f]">
                      a. Number of deliveries
                    </td>
                    <td className="px-3 py-2 font-semibold tabular-nums text-[#162d34]">
                      {donorInfo.numberOfDeliveries || "01"}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 text-[#41595f]">
                      2. Age / Date of birth
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 font-medium tabular-nums">
                      {personalInfo.dateOfBirth || "—"}
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 pl-5 text-[#41595f]">
                      b. Number of abortions
                    </td>
                    <td className="px-3 py-2 font-medium">{donorInfo.numberOfAbortions || "No"}</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 text-[#41595f]">
                      3. Marital status
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 font-medium">
                      {personalInfo.maritalStatus || "—"}
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 pl-5 text-[#41595f]">
                      c. Other points of note
                    </td>
                    <td className="px-3 py-2 font-medium">{donorInfo.otherPointsOfNote || "No"}</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 text-[#41595f]">
                      4. Education of donor
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 font-medium">
                      {personalInfo.education || "—"}
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 text-[#41595f]">
                      10. Menstrual history
                    </td>
                    <td className="px-3 py-2 font-medium">
                      {donorInfo.menstrualCycleDetails || "Regular"}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 text-[#41595f]">
                      5. Education spouse
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 font-medium">
                      {spouseEducation || "N/A"}
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 text-[#41595f]">
                      11. History of use of contraceptives
                    </td>
                    <td className="px-3 py-2 font-medium">
                      {donorInfo.contraceptiveHistory || "No"}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 text-[#41595f]">
                      6. Occupation of donor
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 font-medium">
                      {personalInfo.occupation || "—"}
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 text-[#41595f]">
                      12. Medical history
                    </td>
                    <td className="px-3 py-2 font-medium">{medicalInfo.medicalHistory || "No"}</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 text-[#41595f]">
                      7. Occupation of spouse
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 font-medium">
                      {spouseOccupation || "—"}
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 text-[#41595f]">
                      13. Family history (medical)
                    </td>
                    <td className="px-3 py-2 font-medium">
                      {medicalInfo.familyMedicalHistory || "No"}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 text-[#41595f]">
                      Monthly income
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 font-medium">
                      {personalInfo.monthlyIncome || "—"}
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 text-[#41595f]">
                      14. Abnormality in a child of donor
                    </td>
                    <td className="px-3 py-2 font-medium">
                      {medicalInfo.childAbnormalityHistory || medicalInfo.geneticDisorders || "No"}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 text-[#41595f]">Religion</td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 font-medium">
                      {personalInfo.religion || "—"}
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 text-[#41595f]">
                      15. History of blood transfusion
                    </td>
                    <td className="px-3 py-2 font-medium">
                      {donorInfo.bloodTransfusionHistory || "No"}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 text-[#41595f]">
                      8. Nationality
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 font-medium">
                      {contactInfo.country || "Indian"}
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 text-[#41595f]">
                      16. History of substance abuse
                    </td>
                    <td className="px-3 py-2 font-medium">
                      {donorInfo.substanceAbuseHistory || "No"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Section: Physical Features */}
          <div className="space-y-2.5 mb-5 text-xs">
            <h3 className="font-editorial text-base font-semibold text-[#162d34]">
              Physical Features
            </h3>
            <div className="rounded-xl border border-[#1d3840]/15 overflow-x-auto">
              <table className="w-full border-collapse text-xs">
                <tbody className="divide-y divide-[#1d3840]/10">
                  <tr>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 w-1/4 text-[#41595f]">
                      17. Height
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 w-1/4 font-semibold text-[#162d34]">
                      {personalInfo.height || "—"}
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 w-1/4 text-[#41595f]">
                      20. Colour of hair
                    </td>
                    <td className="px-3 py-2 w-1/4 font-semibold text-[#162d34]">
                      {personalInfo.hairColor || "—"}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 text-[#41595f]">
                      18. Weight
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 font-semibold text-[#162d34]">
                      {personalInfo.weight || "—"}
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 text-[#41595f]">
                      21. Colour of eyes
                    </td>
                    <td className="px-3 py-2 font-semibold text-[#162d34]">
                      {personalInfo.eyeColor || "—"}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 text-[#41595f]">
                      19. Colour of skin
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10 font-semibold text-[#162d34]">
                      {personalInfo.complexion || "—"}
                    </td>
                    <td className="px-3 py-2 border-r border-[#1d3840]/10" />
                    <td className="px-3 py-2" />
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Footnotes */}
          <div className="rounded-xl bg-[#faf7f0]/80 border border-[#1d3840]/10 px-4 py-3 text-xs text-[#41595f] space-y-1">
            <p className="font-semibold text-[#162d34]">Clinical Footnotes</p>
            <p>(1) To be carried out within 15 days prior to oocyte donation.</p>
            <p>(2) Any additional test carried out on the basis of the history and examination of donor.</p>
          </div>
        </DocumentSheet>
      )}

      {/* ───────────────────────────────────────────────────────────── */}
      {/* ──── DOCUMENT 4: AFFIDAVIT OF OOCYTE DONOR ──── */}
      {/* ───────────────────────────────────────────────────────────── */}
      {showAffidavit && (
        <DocumentSheet
          id="doc-affidavit"
          docNumber="Document 4 of 4"
          title="Affidavit of Oocyte Donor"
          subtitle="Under Section 27(4) of Assisted Reproductive Technology (Regulation) Act, 2021"
        >
          <div className="space-y-4 text-xs sm:text-[13px] leading-relaxed">
            <p className="text-[#162d34]">
              I, <Val>{personalInfo.fullName}</Val>, W/O <Val>{spouseName}</Val>
              {Boolean(spouseEducation) && <> (Education: {spouseEducation})</>}, Residential Address
              (as per Aadhaar card): <Val>{permAddress}</Val>, Current Address:{" "}
              <Val>{fullAddress}</Val>, Aadhaar No. <Val>{personalInfo.aadhaarNumber}</Val>, date of
              birth <Val>{personalInfo.dateOfBirth}</Val> and Mobile No.{" "}
              <Val>{contactInfo.mobileNumber}</Val>, solemnly affirm and depose as under:
            </p>

            <ol className="space-y-3 pt-2">
              {[
                `That I am married to ${spouseName || "—"} and have ${donorInfo.numberOfDeliveries || "1"} child.`,
                "That this affidavit of undertaking is sworn in compliance of Section 27(4) of Assisted Reproductive Technology (Regulation) 2021.",
                "I understand and accept that the drugs that are used to stimulate the ovaries to raise oocytes have temporary side effects like nausea, headaches and abdominal bloating. Only in a small proportion of cases, a condition called ovarian hyper stimulation occurs where there is an exaggerated ovarian response. Such cases can be identified ahead of time but only to a limited extent. Further, at times the ovarian response is poor or absent in spite of using a high dose of drugs. Under these circumstances, the treatment cycle will be cancelled.",
                "I understand that there will be no direct or indirect contact between me and the recipient/Intended Parent(s) and my personal identity will not be disclosed to the recipient or to the child born through the use of my gamete apart from being directed by a court of law.",
                "I have agreed to donate my oocytes/eggs at my own free will and after understanding the legal, medical procedures and their associated risks and obligations involved.",
                "I have not been allured by any person from the ART clinic to make egg donation.",
                "I undertake that since commencement of Assisted Reproductive Technology (Regulation) 2021 I have not donated my oocytes/eggs and this is the first time in my life I am donating my oocytes/eggs.",
                "That the contents of this affidavit have been read over and explained to me and I have fully understood the same and nothing material has been concealed by me.",
              ].map((clause, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#edf5f2] text-[#1d3840] font-semibold text-[11px] tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="flex-1 text-[#162d34]">{clause}</p>
                </li>
              ))}
            </ol>

            {/* Verification Section */}
            <div className="mt-6 rounded-xl bg-[#faf7f0]/80 border border-[#1d3840]/10 p-4 text-[#162d34]">
              Verified at <Val>{contactInfo.city || "New Delhi"}</Val> on{" "}
              <Val>{`${day} ${month} ${year}`}</Val> that the contents of the affidavit are true and
              correct to the best of my knowledge and nothing has been concealed therefrom.
            </div>
          </div>

          {/* Affidavit Signature Block */}
          <div className="mt-8 pt-6 border-t border-[#1d3840]/12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="text-xs text-[#41595f] space-y-1">
              <p>
                <strong className="font-semibold text-[#162d34]">Date:</strong> {day} {month} {year}
              </p>
              <p>
                <strong className="font-semibold text-[#162d34]">Place:</strong>{" "}
                {contactInfo.city || "New Delhi"}
              </p>
            </div>

            <div className="rounded-xl border border-[#1d3840]/12 bg-[#faf7f0]/60 px-6 py-4 text-center min-w-[220px]">
              <div className="min-h-[48px] flex items-end justify-center mb-2">
                {documents?.signature?.url ? (
                  <img
                    src={documents.signature.url}
                    alt="Deponent Signature"
                    className="max-h-12 max-w-[150px] object-contain"
                  />
                ) : (
                  <span className="text-[#536c72] italic text-xs">Signature on File</span>
                )}
              </div>
              <div className="border-t border-[#1d3840]/30 pt-2">
                <p className="text-xs font-semibold text-[#162d34]">DEPONENT (Donor)</p>
                <p className="text-[11px] text-[#536c72] mt-0.5">शपथकर्ता (हस्ताक्षर)</p>
              </div>
            </div>
          </div>
        </DocumentSheet>
      )}

      {/* ───────────────────────────────────────────────────────────── */}
      {/* ──── STATUTORY CONSENT CHECKBOXES (FINAL AUTHORIZATION) ──── */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section
        id="statutory-consent-section"
        className="rounded-2xl border border-[#1d3840]/18 bg-[#faf7f0] overflow-hidden"
      >
        <div className="bg-[#1d3840] text-white px-5 sm:px-7 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <ShieldCheck className="w-5 h-5 text-[#e3c582] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="min-w-0">
              <h3 className="font-editorial text-base sm:text-lg font-semibold leading-snug">
                Mandatory Legal Declarations (ART Act, 2021)
              </h3>
              <p className="text-xs text-white/75 mt-0.5">
                Confirm each statutory declaration below to authorize your electronic registration.
              </p>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 text-xs font-semibold tabular-nums px-3 py-1 rounded-full shrink-0 ${
              confirmedDeclarations === totalDeclarations
                ? "bg-[#e3c582] text-[#162d34]"
                : "bg-white/12 text-white border border-white/15"
            }`}
          >
            {confirmedDeclarations === totalDeclarations && (
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            {confirmedDeclarations} of {totalDeclarations} Confirmed
          </span>
        </div>

        <div className="p-4 sm:p-6 space-y-3">
          {[
            {
              key: "confirmTruth" as const,
              checked: Boolean(consent.confirmTruth),
              onChange: (checked: boolean) =>
                updateConsent({ confirmTruth: checked as unknown as true }),
              en: "I solemnly declare that all personal, obstetric, marital, and health details provided by me in this registration form are completely true and accurate.",
              hi: "मैं सत्यनिष्ठा से घोषणा करती हूँ कि इस पंजीकरण फॉर्म में मेरे द्वारा प्रदान किए गए सभी व्यक्तिगत, प्रसूति, वैवाहिक और स्वास्थ्य संबंधी विवरण पूरी तरह सत्य और सटीक हैं।",
              error: errors.confirmTruth,
            },
            {
              key: "agreeVoluntary" as const,
              checked: Boolean(consent.agreeVoluntary),
              onChange: (checked: boolean) =>
                updateConsent({ agreeVoluntary: checked as unknown as true }),
              en: "I confirm that my oocyte donation is completely voluntary and altruistic without commercial coercion.",
              hi: "मैं पुष्टि करती हूँ कि मेरा डिंब (अंडाणु) दान बिना किसी व्यावसायिक दबाव या वित्तीय प्रलोभन के, पूरी तरह से स्वैच्छिक और परोपकारी है।",
              error: errors.agreeVoluntary,
            },
            {
              key: "confirmOnceInLifetime" as const,
              checked: Boolean(consent.confirmOnceInLifetime),
              onChange: (checked: boolean) =>
                updateConsent({ confirmOnceInLifetime: checked as unknown as true }),
              en: "Under Section 27(3) of ART Act 2021, I declare that I have NEVER previously donated oocytes to any ART clinic or bank, and this is my only lifetime donation.",
              hi: "एआरटी अधिनियम 2021 की धारा 27(3) के तहत, मैं घोषणा करती हूँ कि मैंने पूर्व में कभी भी किसी एआरटी क्लिनिक या बैंक में डिंब (अंडाणु) दान नहीं किया है, और यह मेरे जीवनकाल का एकमात्र दान है।",
              error: errors.confirmOnceInLifetime,
            },
            ...(isMarried
              ? [
                  {
                    key: "husbandConsentConfirmed" as const,
                    checked: Boolean(consent.husbandConsentConfirmed),
                    onChange: (checked: boolean) =>
                      updateConsent({ husbandConsentConfirmed: checked }),
                    en: `My husband (${spouseName || "Spouse"}) is fully aware of and consents to my voluntary egg donation per ART Act 2021 requirements.`,
                    hi: `मेरे पति (${spouseName || "पति"}) एआरटी अधिनियम 2021 की आवश्यकताओं के अनुसार मेरे स्वैच्छिक डिंब दान से पूरी तरह अवगत हैं और इसके लिए अपनी सहमति देते हैं।`,
                    error: errors.husbandConsentConfirmed,
                  },
                ]
              : []),
            {
              key: "allowStorage" as const,
              checked: Boolean(consent.allowStorage),
              onChange: (checked: boolean) =>
                updateConsent({ allowStorage: checked as unknown as true }),
              en: "I understand that all medical expenses and mandatory insurance coverage are borne by the intending parents / ART bank under ART Act 2021.",
              hi: "मैं समझती हूँ कि एआरटी अधिनियम 2021 के तहत सभी चिकित्सा खर्च और अनिवार्य बीमा कवरेज इच्छुक माता-पिता / एआरटी बैंक द्वारा वहन किए जाते हैं।",
              error: errors.allowStorage,
            },
          ].map((decl) => (
            <div key={decl.key}>
              <label
                className={`flex items-start gap-3 p-4 rounded-xl border transition-colors cursor-pointer ${
                  decl.error
                    ? "border-[#c53b2c]/50 bg-[#fdf1ef]"
                    : decl.checked
                    ? "border-[#285b63]/40 bg-[#edf5f2]/75"
                    : "border-[#1d3840]/12 bg-white hover:border-[#285b63]/35"
                }`}
              >
                <input
                  type="checkbox"
                  checked={decl.checked}
                  onChange={(e) => decl.onChange(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-[#1d3840]/30 accent-[#285b63] shrink-0 cursor-pointer"
                />
                <div className="space-y-1 text-xs leading-relaxed">
                  <span className="font-semibold text-[#162d34] block">
                    {decl.en} <span className="text-[#c53b2c]">*</span>
                  </span>
                  <span className="block text-[11px] text-[#41595f] font-normal">
                    {decl.hi}
                  </span>
                </div>
              </label>
              {decl.error && (
                <p className="text-[11px] text-[#c53b2c] font-medium pl-2 mt-1">
                  {decl.error}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
