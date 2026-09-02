import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | MAA Tech",
  description:
    "How MAA Tech collects, uses, shares, retains, and protects personal information across our website and the software and services we operate, including data handled through connected Meta platforms.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <p className="text-sm font-bold uppercase tracking-widest text-[#6C3FF5] mb-3">
            Legal
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3 text-balance">
            Privacy Policy
          </h1>
          <p className="text-sm font-semibold text-slate-500 mb-12">
            Last updated: September 2, 2026
          </p>

          <div className="space-y-12">
            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                1. Introduction &amp; scope
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  This Privacy Policy explains how MAA Tech (&quot;MAA
                  Tech,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;)
                  collects, uses, shares, and protects personal information. It
                  applies to this website (maatechllc.com) and to the software
                  products and technology services we build and operate for our
                  clients, including lead-routing, messaging, automation, and
                  clinic-management systems.
                </p>
                <p>
                  MAA Tech is a technology agency. In some cases we act as a{" "}
                  <span className="font-semibold text-slate-700">
                    controller
                  </span>{" "}
                  of personal information (for example, information you submit
                  directly to us through this website). In other cases we act as
                  a{" "}
                  <span className="font-semibold text-slate-700">processor</span>{" "}
                  or service provider that handles information on behalf of a
                  client (for example, leads and messages we route into a
                  client&apos;s own business system). Where we act on a
                  client&apos;s behalf, that client&apos;s own privacy policy also
                  governs how the data is ultimately used.
                </p>
                <p>
                  By using this website or any service we operate, you acknowledge
                  the practices described in this policy. If you do not agree with
                  it, please do not use the website or the services.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                2. Information we collect
              </h2>
              <div className="space-y-6 text-slate-600 leading-relaxed">
                <div>
                  <h3 className="text-base font-bold text-slate-800 mb-2">
                    (a) Website visitors
                  </h3>
                  <p>
                    When you submit our contact or qualification form, we collect
                    the information you provide, typically your name, email
                    address, and the contents of your message or inquiry. We also
                    collect basic technical and analytics data automatically, such
                    as your approximate location, browser and device type, pages
                    viewed, and referring source, through cookies and similar
                    technologies (see Section 14).
                  </p>
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-800 mb-2">
                    (b) Prospective and active clients
                  </h3>
                  <p>
                    When you engage with us as a prospective or active client, we
                    collect business contact details, information about your
                    company and technical setup, records of our communications,
                    and the information necessary to deliver and support the
                    services you have requested.
                  </p>
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-800 mb-2">
                    (c) Data received through connected platforms
                  </h3>
                  <p>
                    When our clients connect their own accounts on third-party
                    platforms, including Meta platforms such as Facebook and
                    Instagram Lead Ads and Facebook and WhatsApp messaging, we
                    process the lead and message information that end users submit
                    through those channels on our clients&apos; behalf. Depending on
                    what the end user provides, this may include name, phone
                    number, email address, and the content of the message or form
                    submission. We receive this information only because a client
                    has authorized the connection, and we handle it to deliver the
                    service the client has asked us to operate.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                3. How we use information
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>We use the information we collect to:</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Provide, operate, maintain, and secure our services and software products;</li>
                  <li>Respond to your inquiries, requests, and support messages;</li>
                  <li>
                    Route leads and messages received through connected platforms
                    into the appropriate client business system (for example, a
                    CRM, clinic-management platform, or messaging inbox);
                  </li>
                  <li>Deliver, configure, and improve the services we provide to clients;</li>
                  <li>Monitor performance, diagnose problems, and improve reliability and quality;</li>
                  <li>Comply with our legal obligations and enforce our agreements.</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                4. Legal bases and consent
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Where required by law, we rely on one or more of the following
                  legal bases to process personal information: your consent (for
                  example, when you submit a form or opt in to communications);
                  the performance of a contract with you or with a client;
                  compliance with a legal obligation; and our legitimate interests
                  in operating, securing, and improving our services, provided
                  those interests are not overridden by your rights.
                </p>
                <p>
                  Where we process information on behalf of a client, the client
                  is responsible for establishing the appropriate legal basis and
                  for obtaining any consent required from the end users who submit
                  information through their connected platforms. You may withdraw
                  consent at any time where processing is based on consent; see
                  Sections 8 and 13.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                5. How we share information
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  We do{" "}
                  <span className="font-semibold text-slate-700">not sell</span>{" "}
                  personal information, and we do not share it for cross-context
                  behavioral advertising. We share information only in the
                  following circumstances:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <span className="font-semibold text-slate-700">
                      Service providers and subprocessors.
                    </span>{" "}
                    We use trusted vendors, such as hosting, infrastructure,
                    analytics, and communication providers, that help us operate
                    the service. They may access personal information only to
                    perform work on our behalf and are bound by confidentiality
                    and data-protection obligations.
                  </li>
                  <li>
                    <span className="font-semibold text-slate-700">
                      Our clients.
                    </span>{" "}
                    Leads and messages we receive through connected platforms are
                    delivered to the client for whom they were collected.
                  </li>
                  <li>
                    <span className="font-semibold text-slate-700">
                      Legal and safety.
                    </span>{" "}
                    We may disclose information where required by law, regulation,
                    legal process, or enforceable governmental request, or to
                    protect the rights, property, or safety of MAA Tech, our
                    clients, or others.
                  </li>
                  <li>
                    <span className="font-semibold text-slate-700">
                      Business transfers.
                    </span>{" "}
                    If MAA Tech is involved in a merger, acquisition, or sale of
                    assets, information may be transferred as part of that
                    transaction, subject to this policy.
                  </li>
                </ul>
                <p>
                  Data obtained through Meta platforms is used only to provide the
                  service our client has requested and is handled in accordance
                  with Meta&apos;s Platform Terms and Developer Policies. We do not
                  use data obtained through Meta platforms for unrelated purposes,
                  and we do not sell it.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                6. Data obtained through Meta platforms
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  When a client connects a Meta platform (for example, Facebook or
                  Instagram Lead Ads, or Facebook or WhatsApp messaging), we use
                  the relevant Meta APIs to retrieve the lead and message
                  information that end users submit through those channels. That
                  information is delivered into the client&apos;s own business
                  system, such as their CRM, clinic-management platform, or
                  messaging inbox, so that the client can follow up with the person
                  who reached out.
                </p>
                <p>
                  We use data retrieved through Meta APIs solely to provide this
                  service on the client&apos;s behalf. We do not use it for any
                  unrelated purpose, we do not resell it, and we do not use it to
                  build advertising profiles. Our access to and use of Meta
                  platform data is governed by Meta&apos;s Platform Terms and
                  Developer Policies in addition to this Privacy Policy.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                7. Data retention
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  We retain personal information only for as long as necessary to
                  fulfill the purposes described in this policy, to provide the
                  services, to comply with our legal obligations, to resolve
                  disputes, and to enforce our agreements. Retention periods vary
                  depending on the type of data and the purpose for which it is
                  held.
                </p>
                <p>
                  Where we process information on behalf of a client, we retain it
                  for the duration of our engagement with that client and delete or
                  return it thereafter in accordance with our agreement, unless a
                  longer retention period is required by law. You may request
                  deletion of your information at any time as described in Section
                  8.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                8. Data deletion
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  You have the right to request deletion of your personal
                  information. To request deletion, email{" "}
                  <a
                    href="mailto:ahmad@maatechllc.com?subject=Data%20Deletion%20Request"
                    className="font-semibold text-[#6C3FF5] hover:underline"
                  >
                    ahmad@maatechllc.com
                  </a>{" "}
                  with the subject line{" "}
                  <span className="font-semibold text-slate-700">
                    &quot;Data Deletion Request&quot;
                  </span>
                  . Please include enough detail for us to identify your
                  information, such as the name, email address, or phone number you
                  used, and the platform or form through which you contacted us or
                  our client.
                </p>
                <p>
                  We will verify the request and delete the associated personal
                  information within a reasonable period, unless we are required to
                  retain it to comply with a legal obligation or to establish,
                  exercise, or defend a legal claim. Where the information was
                  submitted through a client&apos;s connected platform and is held in
                  that client&apos;s own system, we will process the deletion on our
                  systems and, where applicable, forward the request to the
                  relevant client so it can be actioned in theirs.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                9. Security
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  We use reasonable technical and organizational safeguards
                  designed to protect personal information against unauthorized
                  access, disclosure, alteration, and destruction. These include
                  access controls that limit who can view data, encryption of data
                  in transit, and restricting production access to authorized
                  personnel on a need-to-know basis.
                </p>
                <p>
                  No method of transmission or storage is completely secure, and we
                  cannot guarantee absolute security. If we become aware of a
                  security incident affecting your personal information, we will
                  respond in accordance with applicable law.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                10. Health and clinical data
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  MAA Tech builds and operates software products, including
                  Clinicos, a clinic-management platform. Any health, clinical, or
                  patient data processed through such products is kept strictly
                  separate from marketing and advertising data. It is
                  access-controlled and is{" "}
                  <span className="font-semibold text-slate-700">never</span>{" "}
                  shared with advertising or communications platforms.
                </p>
                <p>
                  Our practices for handling clinical data are designed with
                  healthcare privacy principles in mind. We do not, however, claim
                  any specific certification or accreditation (such as HIPAA or ISO
                  certification) unless we have stated so explicitly in a signed
                  written agreement with the relevant client. Where a client is
                  subject to healthcare regulations, the specific terms of our data
                  handling are set out in the agreement between MAA Tech and that
                  client.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                11. International data transfers
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  MAA Tech operates from Pakistan and works with clients and
                  service providers located in other countries. As a result, your
                  personal information may be transferred to, stored in, or
                  processed in a country other than the one in which you are
                  located, and that country may have data-protection laws that
                  differ from those of your jurisdiction.
                </p>
                <p>
                  Where such transfers occur, we take steps to ensure that personal
                  information continues to be protected in a manner consistent with
                  this policy and applicable law, including through appropriate
                  contractual safeguards with the service providers who process it.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                12. Children&apos;s privacy
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Our website and services are directed to businesses and are not
                  intended for children. We do not knowingly collect personal
                  information from children under the age of 18 (or under the
                  minimum age required by applicable law in your jurisdiction, such
                  as 16 in parts of the EU). If you believe a child has provided us
                  with personal information, please contact us and we will take
                  appropriate steps to delete it.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                13. Your rights
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Depending on your location, you may have rights over your
                  personal information, including the right to:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Access the personal information we hold about you;</li>
                  <li>Request correction of inaccurate or incomplete information;</li>
                  <li>Request deletion of your information (see Section 8);</li>
                  <li>Object to or restrict certain processing;</li>
                  <li>Withdraw consent where processing is based on consent;</li>
                  <li>Request a copy of your information in a portable format, where applicable.</li>
                </ul>
                <p>
                  To exercise any of these rights, email us at{" "}
                  <a
                    href="mailto:ahmad@maatechllc.com"
                    className="font-semibold text-[#6C3FF5] hover:underline"
                  >
                    ahmad@maatechllc.com
                  </a>
                  . We will respond within the time frame required by applicable
                  law. Where your information was submitted through a client&apos;s
                  connected platform, we may direct your request to, or coordinate
                  with, the relevant client, who acts as the controller of that
                  data.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                14. Cookies &amp; similar technologies
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  This website uses cookies and similar technologies to keep the
                  site functioning, remember your preferences, and understand how
                  the site is used through basic analytics. You can control or
                  disable cookies through your browser settings; if you do, some
                  parts of the site may not function as intended. We do not use
                  cookies to sell your personal information.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                15. Changes to this policy
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  We may update this Privacy Policy from time to time to reflect
                  changes in our practices, our services, or applicable law. When
                  we make material changes, we will update the &quot;Last
                  updated&quot; date at the top of this page and, where appropriate,
                  provide additional notice. Your continued use of the website or
                  services after an update takes effect constitutes acceptance of
                  the revised policy.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
                16. Contact us
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  If you have questions about this Privacy Policy or how we handle
                  your information, contact us at:
                </p>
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
