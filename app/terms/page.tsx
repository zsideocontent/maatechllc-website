import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service | MAA Tech",
  description:
    "The terms that govern your use of the MAA Tech website and the technology services and software products we provide.",
};

export default function TermsOfServicePage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <p className="text-sm font-bold uppercase tracking-widest text-[#6C3FF5] mb-3">
            Legal
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3 text-balance">
            Terms of Service
          </h1>
          <p className="text-sm font-semibold text-slate-500 mb-12">
            Last updated: September 2, 2026
          </p>

          <div className="space-y-12">
            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                1. Acceptance of terms
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  These Terms of Service (&quot;Terms&quot;) govern your access to
                  and use of the MAA Tech (&quot;MAA Tech,&quot; &quot;we,&quot;
                  &quot;us,&quot; or &quot;our&quot;) website at maatechllc.com and
                  the technology services and software products we provide. By
                  accessing or using the website or our services, you agree to be
                  bound by these Terms. If you do not agree, please do not use the
                  website or the services.
                </p>
                <p>
                  Where we deliver services or software to you under a separate
                  signed agreement, statement of work, or order form, that
                  agreement governs and controls to the extent it conflicts with
                  these Terms.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                2. Description of services
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  MAA Tech is a technology agency. We provide technology and agency
                  services, including web development, maintenance, integrations,
                  automation, and related consulting, and we build and operate
                  software products, including client-facing dashboards and
                  clinic-management software such as Clinicos.
                </p>
                <p>
                  This website provides general information about MAA Tech and lets
                  you contact us or request a consultation. We may add, change, or
                  discontinue features of the website or our services at any time.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                3. Acceptable use of the website
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>You agree not to:</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Use the website in any way that violates any applicable law or regulation;</li>
                  <li>
                    Attempt to gain unauthorized access to the website, our
                    systems, or any account, or interfere with or disrupt their
                    normal operation;
                  </li>
                  <li>
                    Introduce malware, harmful code, or any material that is
                    designed to damage, disable, or impair the website or its
                    users;
                  </li>
                  <li>
                    Scrape, harvest, or collect information about other users, or
                    use automated means to access the website in a manner that
                    imposes an unreasonable load;
                  </li>
                  <li>
                    Submit false, misleading, or fraudulent information, or
                    impersonate any person or entity.
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                4. Intellectual property
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  The website and its content, including text, graphics, logos, the
                  MAA Tech name and marks, and the software we develop, are owned by
                  MAA Tech or its licensors and are protected by intellectual
                  property laws. Except as expressly permitted, you may not copy,
                  reproduce, modify, distribute, or create derivative works from our
                  content or software without our prior written consent.
                </p>
                <p>
                  Ownership of deliverables created for clients under a separate
                  engagement is governed by the applicable signed agreement or
                  statement of work.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                5. Third-party services and links
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Our services integrate with, and our website may link to,
                  third-party platforms and services, including Meta platforms,
                  analytics providers, hosting providers, and other tools. We do
                  not control those third parties and are not responsible for their
                  content, availability, or practices. Your use of any third-party
                  service is subject to that provider&apos;s own terms and policies,
                  and you are responsible for reviewing and complying with them.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                6. Disclaimers
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  The website and services are provided on an{" "}
                  <span className="font-semibold text-slate-700">
                    &quot;as is&quot;
                  </span>{" "}
                  and{" "}
                  <span className="font-semibold text-slate-700">
                    &quot;as available&quot;
                  </span>{" "}
                  basis, without warranties of any kind, whether express or
                  implied, including implied warranties of merchantability, fitness
                  for a particular purpose, and non-infringement. We do not warrant
                  that the website or services will be uninterrupted, error-free, or
                  secure, or that any information on the website is complete or
                  current.
                </p>
                <p>
                  Nothing on this website constitutes legal, financial, medical, or
                  other professional advice.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                7. Limitation of liability
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  To the maximum extent permitted by law, MAA Tech and its owners,
                  personnel, and suppliers will not be liable for any indirect,
                  incidental, special, consequential, or punitive damages, or for
                  any loss of profits, revenue, data, or goodwill, arising out of or
                  related to your use of, or inability to use, the website or
                  services, even if we have been advised of the possibility of such
                  damages.
                </p>
                <p>
                  To the extent liability cannot be excluded, our total aggregate
                  liability arising out of or related to the website or your use of
                  it is limited to the greater of the amount you paid us, if any,
                  for access to the website, or USD 100. Nothing in these Terms
                  limits liability that cannot be limited under applicable law.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                8. Indemnification
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  You agree to indemnify and hold harmless MAA Tech and its owners
                  and personnel from and against any claims, liabilities, damages,
                  losses, and expenses, including reasonable legal fees, arising out
                  of or related to your use of the website, your violation of these
                  Terms, or your violation of any law or the rights of any third
                  party.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                9. Governing law and jurisdiction
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  These Terms are governed by and construed in accordance with the
                  laws of Pakistan, without regard to conflict-of-laws principles.
                  You agree that the courts located in Lahore, Pakistan will have
                  exclusive jurisdiction over any dispute arising out of or related
                  to these Terms, the website, or your use of it, and you consent to
                  the jurisdiction of those courts.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                10. Modifications to these Terms
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  We may update these Terms from time to time. When we make material
                  changes, we will update the &quot;Last updated&quot; date at the
                  top of this page. Your continued use of the website or services
                  after the changes take effect constitutes acceptance of the
                  revised Terms. If you do not agree to the updated Terms, please
                  stop using the website and services.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                11. Contact us
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>If you have questions about these Terms, contact us at:</p>
                <p>
                  <span className="font-semibold text-slate-800">MAA Tech</span>
                  <br />
                  <a
                    href="mailto:ahmad@maatechllc.com"
                    className="font-semibold text-[#6C3FF5] hover:underline"
                  >
                    ahmad@maatechllc.com
                  </a>
                </p>
              </div>
            </section>
          </div>

          <p className="mt-16 text-xs text-slate-400 leading-relaxed">
            This document is provided for general information and does not
            constitute legal advice.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
