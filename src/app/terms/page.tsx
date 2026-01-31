"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function TermsOfServicePage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-navy-950">
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-slate-500">
              <li>
                <Link href="/" className="hover:text-solar-500 transition-colors">
                  {t("Home", "ទំព័រដើម")}
                </Link>
              </li>
              <li>/</li>
              <li className="text-slate-400">
                {t("Terms of Service", "លក្ខខណ្ឌនៃសេវាកម្ម")}
              </li>
            </ol>
          </nav>

          <h1 className="font-display text-4xl md:text-5xl font-bold text-slate-50 mb-6">
            {t("Terms of Service", "លក្ខខណ្ឌនៃសេវាកម្ម")}
          </h1>

          <p className="text-slate-400 mb-8">
            {t("Last updated: January 31, 2026", "ធ្វើបច្ចុប្បន្នភាពចុងក្រោយ៖ ៣១ មករា ២០២៦")}
          </p>

          <div className="prose prose-invert prose-lg max-w-none prose-headings:font-display prose-headings:text-slate-50 prose-p:text-slate-300 prose-a:text-solar-500 prose-li:text-slate-300">
            <h2>{t("1. Agreement to Terms", "១. កិច្ចព្រមព្រៀងលើលក្ខខណ្ឌ")}</h2>
            <p>
              {t(
                "By accessing or using the services provided by Angkor Digital Co., Ltd., you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.",
                "ដោយការចូលប្រើ ឬប្រើប្រាស់សេវាកម្មដែលផ្តល់ដោយ Angkor Digital Co., Ltd. អ្នកយល់ព្រមគោរពតាមលក្ខខណ្ឌនៃសេវាកម្មទាំងនេះ។ ប្រសិនបើអ្នកមិនយល់ព្រមនឹងលក្ខខណ្ឌទាំងនេះទេ សូមកុំប្រើប្រាស់សេវាកម្មរបស់យើង។"
              )}
            </p>

            <h2>{t("2. Services Description", "២. ការពិពណ៌នាសេវាកម្ម")}</h2>
            <p>
              {t(
                "Angkor Digital provides digital services including but not limited to:",
                "Angkor Digital ផ្តល់សេវាកម្មឌីជីថលរួមទាំង ប៉ុន្តែមិនកំណត់ចំពោះ៖"
              )}
            </p>
            <ul>
              <li>{t("Website design and development", "ការរចនា និងការអភិវឌ្ឍន៍គេហទំព័រ")}</li>
              <li>{t("Mobile application development", "ការអភិវឌ្ឍន៍កម្មវិធីទូរស័ព្ទ")}</li>
              <li>{t("Brand identity design", "ការរចនាអត្តសញ្ញាណម៉ាកយីហោ")}</li>
              <li>{t("UX/UI design", "ការរចនា UX/UI")}</li>
              <li>{t("Digital marketing services", "សេវាកម្មទីផ្សារឌីជីថល")}</li>
              <li>{t("AI automation solutions", "ដំណោះស្រាយស្វ័យប្រវត្តិកម្ម AI")}</li>
            </ul>

            <h2>{t("3. Project Agreements", "៣. កិច្ចព្រមព្រៀងគម្រោង")}</h2>
            <p>
              {t(
                "Each project engagement will be governed by a separate project proposal or contract that specifies:",
                "ការចូលរួមគម្រោងនីមួយៗនឹងត្រូវបានគ្រប់គ្រងដោយសំណើគម្រោង ឬកិច្ចសន្យាដាច់ដោយឡែកដែលបញ្ជាក់៖"
              )}
            </p>
            <ul>
              <li>{t("Scope of work and deliverables", "វិសាលភាពការងារ និងអ្វីដែលត្រូវផ្តល់")}</li>
              <li>{t("Timeline and milestones", "កាលវិភាគ និងដំណាក់កាល")}</li>
              <li>{t("Pricing and payment terms", "តម្លៃ និងលក្ខខណ្ឌបង់ប្រាក់")}</li>
              <li>{t("Revision policies", "គោលនយោបាយកែសម្រួល")}</li>
              <li>{t("Intellectual property rights", "សិទ្ធិកម្មសិទ្ធិបញ្ញា")}</li>
            </ul>

            <h2>{t("4. Payment Terms", "៤. លក្ខខណ្ឌបង់ប្រាក់")}</h2>
            <p>{t("Standard payment terms include:", "លក្ខខណ្ឌបង់ប្រាក់ស្តង់ដាររួមបញ្ចូល៖")}</p>
            <ul>
              <li>{t("50% deposit required to commence work", "តម្រូវឱ្យដាក់ប្រាក់កក់ 50% ដើម្បីចាប់ផ្តើមការងារ")}</li>
              <li>{t("Remaining 50% due upon project completion", "50% ដែលនៅសល់ត្រូវបង់នៅពេលបញ្ចប់គម្រោង")}</li>
              <li>{t("For larger projects, milestone-based payments may apply", "សម្រាប់គម្រោងធំ អាចអនុវត្តការបង់ប្រាក់តាមដំណាក់កាល")}</li>
              <li>{t("All prices quoted in USD unless otherwise specified", "តម្លៃទាំងអស់បានដាក់ជាដុល្លារ លុះត្រាតែបានបញ្ជាក់ផ្សេង")}</li>
            </ul>

            <h2>{t("5. Intellectual Property", "៥. កម្មសិទ្ធិបញ្ញា")}</h2>
            <p>
              {t(
                "Upon full payment, clients receive full ownership of custom-created deliverables. We retain the right to showcase completed work in our portfolio unless otherwise agreed in writing.",
                "នៅពេលបង់ប្រាក់ពេញលេញ អតិថិជនទទួលបានកម្មសិទ្ធិពេញលេញនៃអ្វីដែលបានបង្កើតតាមបំណង។ យើងរក្សាសិទ្ធិក្នុងការបង្ហាញការងារដែលបានបញ្ចប់ក្នុងផលប័ត្ររបស់យើង លុះត្រាតែបានយល់ព្រមជាលាយលក្ខណ៍អក្សរផ្សេង។"
              )}
            </p>

            <h2>{t("6. Client Responsibilities", "៦. ទំនួលខុសត្រូវរបស់អតិថិជន")}</h2>
            <p>{t("Clients agree to:", "អតិថិជនយល់ព្រម៖")}</p>
            <ul>
              <li>{t("Provide necessary content, materials, and feedback in a timely manner", "ផ្តល់មាតិកា សម្ភារៈ និងមតិត្រឡប់ចាំបាច់ទាន់ពេលវេលា")}</li>
              <li>{t("Ensure they have rights to all provided materials", "ធានាថាពួកគេមានសិទ្ធិលើសម្ភារៈទាំងអស់ដែលបានផ្តល់")}</li>
              <li>{t("Review deliverables within agreed timeframes", "ពិនិត្យមើលអ្វីដែលផ្តល់ក្នុងកំឡុងពេលដែលបានព្រមព្រៀង")}</li>
              <li>{t("Maintain confidentiality of project details", "រក្សាការសម្ងាត់នៃព័ត៌មានលម្អិតគម្រោង")}</li>
            </ul>

            <h2>{t("7. Revisions and Changes", "៧. ការកែសម្រួល និងការផ្លាស់ប្តូរ")}</h2>
            <p>
              {t(
                "Each project includes a specified number of revision rounds. Additional revisions beyond the agreed scope may incur extra charges. Scope changes during a project may affect timeline and pricing.",
                "គម្រោងនីមួយៗរួមបញ្ចូលចំនួនជុំកែសម្រួលដែលបានបញ្ជាក់។ ការកែសម្រួលបន្ថែមលើសពីវិសាលភាពដែលបានព្រមព្រៀងអាចតម្រូវឱ្យមានការគិតថ្លៃបន្ថែម។ ការផ្លាស់ប្តូរវិសាលភាពក្នុងអំឡុងគម្រោងអាចប៉ះពាល់ដល់កាលវិភាគ និងតម្លៃ។"
              )}
            </p>

            <h2>{t("8. Warranty and Support", "៨. ការធានា និងការគាំទ្រ")}</h2>
            <p>
              {t(
                "We provide a 90-day warranty on delivered work for bugs and defects. This does not cover issues arising from client modifications, third-party integrations, or hosting environment changes.",
                "យើងផ្តល់ការធានា 90 ថ្ងៃលើការងារដែលបានផ្តល់សម្រាប់កំហុស និងចំណុចខ្វះខាត។ នេះមិនរួមបញ្ចូលបញ្ហាដែលកើតឡើងពីការកែប្រែរបស់អតិថិជន ការរួមបញ្ចូលភាគីទីបី ឬការផ្លាស់ប្តូរបរិស្ថានបង្ហោះទេ។"
              )}
            </p>

            <h2>{t("9. Limitation of Liability", "៩. ការកំណត់ទំនួលខុសត្រូវ")}</h2>
            <p>
              {t(
                "Angkor Digital's liability is limited to the amount paid for services. We are not liable for indirect, incidental, or consequential damages arising from the use of our services.",
                "ទំនួលខុសត្រូវរបស់ Angkor Digital ត្រូវបានកំណត់ចំពោះចំនួនទឹកប្រាក់ដែលបានបង់សម្រាប់សេវាកម្ម។ យើងមិនទទួលខុសត្រូវចំពោះការខូចខាតប្រយោល ចៃដន្យ ឬជាផលវិបាកដែលកើតឡើងពីការប្រើប្រាស់សេវាកម្មរបស់យើងទេ។"
              )}
            </p>

            <h2>{t("10. Termination", "១០. ការបញ្ចប់")}</h2>
            <p>
              {t(
                "Either party may terminate a project agreement with written notice. Upon termination, the client is responsible for payment of all completed work. Deposits are non-refundable unless otherwise agreed.",
                "ភាគីណាមួយអាចបញ្ចប់កិច្ចព្រមព្រៀងគម្រោងដោយមានការជូនដំណឹងជាលាយលក្ខណ៍អក្សរ។ នៅពេលបញ្ចប់ អតិថិជនទទួលខុសត្រូវក្នុងការបង់ប្រាក់សម្រាប់ការងារដែលបានបញ្ចប់ទាំងអស់។ ប្រាក់កក់មិនអាចសងវិញបានទេ លុះត្រាតែបានយល់ព្រមផ្សេង។"
              )}
            </p>

            <h2>{t("11. Governing Law", "១១. ច្បាប់គ្រប់គ្រង")}</h2>
            <p>
              {t(
                "These terms are governed by the laws of the Kingdom of Cambodia. Any disputes shall be resolved through negotiation in good faith, or if necessary, through arbitration in Phnom Penh.",
                "លក្ខខណ្ឌទាំងនេះត្រូវបានគ្រប់គ្រងដោយច្បាប់នៃព្រះរាជាណាចក្រកម្ពុជា។ វិវាទណាមួយត្រូវបានដោះស្រាយតាមរយៈការចរចាដោយសុចរិតភាព ឬប្រសិនបើចាំបាច់ តាមរយៈមជ្ឈត្តកម្មនៅភ្នំពេញ។"
              )}
            </p>

            <h2>{t("12. Contact Information", "១២. ព័ត៌មានទំនាក់ទំនង")}</h2>
            <p>
              {t(
                "For questions about these terms, please contact us:",
                "សម្រាប់សំណួរអំពីលក្ខខណ្ឌទាំងនេះ សូមទាក់ទងយើង៖"
              )}
            </p>
            <p>
              <strong>Email:</strong> hello@angkordigital.co<br />
              <strong>{t("Address:", "អាសយដ្ឋាន:")}</strong> Phnom Penh, Cambodia
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
