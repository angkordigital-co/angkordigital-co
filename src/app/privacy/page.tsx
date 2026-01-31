"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function PrivacyPolicyPage() {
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
                {t("Privacy Policy", "គោលនយោបាយភាពឯកជន")}
              </li>
            </ol>
          </nav>

          <h1 className="font-display text-4xl md:text-5xl font-bold text-slate-50 mb-6">
            {t("Privacy Policy", "គោលនយោបាយភាពឯកជន")}
          </h1>

          <p className="text-slate-400 mb-8">
            {t("Last updated: January 31, 2026", "ធ្វើបច្ចុប្បន្នភាពចុងក្រោយ៖ ៣១ មករា ២០២៦")}
          </p>

          <div className="prose prose-invert prose-lg max-w-none prose-headings:font-display prose-headings:text-slate-50 prose-p:text-slate-300 prose-a:text-solar-500 prose-li:text-slate-300">
            <h2>{t("1. Introduction", "១. សេចក្តីផ្តើម")}</h2>
            <p>
              {t(
                "Angkor Digital Co., Ltd. (\"we\", \"our\", or \"us\") respects your privacy and is committed to protecting your personal data. This privacy policy explains how we collect, use, and safeguard your information when you visit our website or use our services.",
                "Angkor Digital Co., Ltd. (\"យើង\" ឬ \"របស់យើង\") គោរពភាពឯកជនរបស់អ្នក និងប្តេជ្ញាការពារទិន្នន័យផ្ទាល់ខ្លួនរបស់អ្នក។ គោលនយោបាយភាពឯកជននេះពន្យល់ពីរបៀបដែលយើងប្រមូល ប្រើប្រាស់ និងការពារព័ត៌មានរបស់អ្នកនៅពេលអ្នកចូលមើលគេហទំព័ររបស់យើង ឬប្រើប្រាស់សេវាកម្មរបស់យើង។"
              )}
            </p>

            <h2>{t("2. Information We Collect", "២. ព័ត៌មានដែលយើងប្រមូល")}</h2>
            <p>{t("We may collect the following types of information:", "យើងអាចប្រមូលប្រភេទព័ត៌មានដូចខាងក្រោម៖")}</p>
            <ul>
              <li>
                <strong>{t("Contact Information:", "ព័ត៌មានទំនាក់ទំនង:")}</strong>{" "}
                {t(
                  "Name, email address, phone number, and company name when you contact us or submit a form.",
                  "ឈ្មោះ អាសយដ្ឋានអ៊ីមែល លេខទូរស័ព្ទ និងឈ្មោះក្រុមហ៊ុន នៅពេលអ្នកទាក់ទងយើង ឬដាក់ស្នើទម្រង់បែបបទ។"
                )}
              </li>
              <li>
                <strong>{t("Usage Data:", "ទិន្នន័យការប្រើប្រាស់:")}</strong>{" "}
                {t(
                  "Information about how you interact with our website, including pages visited and time spent.",
                  "ព័ត៌មានអំពីរបៀបដែលអ្នកមានទំនាក់ទំនងជាមួយគេហទំព័ររបស់យើង រួមទាំងទំព័រដែលបានចូលមើល និងពេលវេលាដែលបានចំណាយ។"
                )}
              </li>
              <li>
                <strong>{t("Technical Data:", "ទិន្នន័យបច្ចេកទេស:")}</strong>{" "}
                {t(
                  "IP address, browser type, device information, and operating system.",
                  "អាសយដ្ឋាន IP ប្រភេទកម្មវិធីរុករក ព័ត៌មានឧបករណ៍ និងប្រព័ន្ធប្រតិបត្តិការ។"
                )}
              </li>
            </ul>

            <h2>{t("3. How We Use Your Information", "៣. របៀបដែលយើងប្រើប្រាស់ព័ត៌មានរបស់អ្នក")}</h2>
            <p>{t("We use your information to:", "យើងប្រើប្រាស់ព័ត៌មានរបស់អ្នកដើម្បី៖")}</p>
            <ul>
              <li>{t("Respond to your inquiries and provide customer support", "ឆ្លើយតបនឹងសំណួររបស់អ្នក និងផ្តល់ការគាំទ្រអតិថិជន")}</li>
              <li>{t("Deliver our services and fulfill contracts", "ផ្តល់សេវាកម្មរបស់យើង និងបំពេញកិច្ចសន្យា")}</li>
              <li>{t("Improve our website and services", "កែលម្អគេហទំព័រ និងសេវាកម្មរបស់យើង")}</li>
              <li>{t("Send relevant updates and marketing communications (with your consent)", "ផ្ញើការអាប់ដេត និងការទំនាក់ទំនងទីផ្សារដែលពាក់ព័ន្ធ (ដោយមានការយល់ព្រមរបស់អ្នក)")}</li>
              <li>{t("Comply with legal obligations", "អនុវត្តតាមកាតព្វកិច្ចច្បាប់")}</li>
            </ul>

            <h2>{t("4. Data Sharing", "៤. ការចែករំលែកទិន្នន័យ")}</h2>
            <p>
              {t(
                "We do not sell your personal data. We may share your information with:",
                "យើងមិនលក់ទិន្នន័យផ្ទាល់ខ្លួនរបស់អ្នកទេ។ យើងអាចចែករំលែកព័ត៌មានរបស់អ្នកជាមួយ៖"
              )}
            </p>
            <ul>
              <li>{t("Service providers who assist in our operations (e.g., hosting, analytics)", "អ្នកផ្តល់សេវាកម្មដែលជួយក្នុងប្រតិបត្តិការរបស់យើង (ឧ. ការបង្ហោះ ការវិភាគ)")}</li>
              <li>{t("Legal authorities when required by law", "អាជ្ញាធរច្បាប់ នៅពេលតម្រូវដោយច្បាប់")}</li>
              <li>{t("Business partners with your explicit consent", "ដៃគូអាជីវកម្មដោយមានការយល់ព្រមច្បាស់លាស់របស់អ្នក")}</li>
            </ul>

            <h2>{t("5. Cookies and Tracking", "៥. ខូឃី និងការតាមដាន")}</h2>
            <p>
              {t(
                "We use cookies and similar technologies to improve your browsing experience and analyze website traffic. You can control cookie preferences through your browser settings.",
                "យើងប្រើប្រាស់ខូឃី និងបច្ចេកវិទ្យាស្រដៀងគ្នាដើម្បីកែលម្អបទពិសោធន៍រុករករបស់អ្នក និងវិភាគចរាចរណ៍គេហទំព័រ។ អ្នកអាចគ្រប់គ្រងចំណូលចិត្តខូឃីតាមរយៈការកំណត់កម្មវិធីរុករករបស់អ្នក។"
              )}
            </p>

            <h2>{t("6. Data Security", "៦. សុវត្ថិភាពទិន្នន័យ")}</h2>
            <p>
              {t(
                "We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.",
                "យើងអនុវត្តវិធានការបច្ចេកទេស និងអង្គការសមស្របដើម្បីការពារទិន្នន័យផ្ទាល់ខ្លួនរបស់អ្នកប្រឆាំងនឹងការចូលប្រើដោយគ្មានការអនុញ្ញាត ការផ្លាស់ប្តូរ ការបង្ហាញ ឬការបំផ្លាញ។"
              )}
            </p>

            <h2>{t("7. Your Rights", "៧. សិទ្ធិរបស់អ្នក")}</h2>
            <p>{t("You have the right to:", "អ្នកមានសិទ្ធិក្នុងការ៖")}</p>
            <ul>
              <li>{t("Access the personal data we hold about you", "ចូលប្រើទិន្នន័យផ្ទាល់ខ្លួនដែលយើងរក្សាអំពីអ្នក")}</li>
              <li>{t("Request correction of inaccurate data", "ស្នើសុំការកែតម្រូវទិន្នន័យមិនត្រឹមត្រូវ")}</li>
              <li>{t("Request deletion of your data (subject to legal requirements)", "ស្នើសុំការលុបទិន្នន័យរបស់អ្នក (អាស្រ័យលើតម្រូវការច្បាប់)")}</li>
              <li>{t("Opt out of marketing communications", "ដកខ្លួនចេញពីការទំនាក់ទំនងទីផ្សារ")}</li>
            </ul>

            <h2>{t("8. Contact Us", "៨. ទាក់ទងយើង")}</h2>
            <p>
              {t(
                "If you have questions about this privacy policy or wish to exercise your rights, please contact us at:",
                "ប្រសិនបើអ្នកមានសំណួរអំពីគោលនយោបាយភាពឯកជននេះ ឬចង់អនុវត្តសិទ្ធិរបស់អ្នក សូមទាក់ទងយើងតាម៖"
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
