/**
 * Policy documents shown on /privacy-policy, /terms-of-service and
 * /refund-policy. These are the URLs submitted to PayHere for merchant
 * review, so keep them published and reachable.
 *
 * A body block is either a paragraph (string) or a bullet list (string[]).
 */
export type LegalDocument = {
  title: string;
  summary: string;
  updated: string;
  sections: { heading: string; body: (string | string[])[] }[];
};

const company = "Workman Digital Solutions Lanka (Pvt) Ltd";
const updated = "29 November 2026";

export const privacyPolicy: LegalDocument = {
  title: "Privacy Policy",
  summary:
    "How WorkMan collects, uses, shares and protects your personal information.",
  updated,
  sections: [
    {
      heading: "Who We Are",
      body: [
        `This Privacy Policy explains how ${company} ("WorkMan", "we", "us" or "our") handles personal information when you use our website, mobile applications and related services (together, the "Platform"). WorkMan connects customers with independent skilled service professionals ("Service Providers") across Sri Lanka.`,
        "We process personal data in accordance with the Personal Data Protection Act, No. 9 of 2022 of Sri Lanka and other applicable laws.",
      ],
    },
    {
      heading: "Information We Collect",
      body: [
        "We collect only the information we need to provide and improve our services:",
        [
          "Account and contact details – your name, phone number, email address and service address.",
          "Booking details – the service requested, job description, photos you upload, preferred dates and times, and communications with Service Providers.",
          "Service Provider details – trade skills, experience, identity and verification documents, service areas and payout details.",
          "Payment information – transaction amount, date, reference number and payment status. Card details are entered directly on the secure PayHere payment page and are never stored on WorkMan's servers.",
          "Technical information – device type, browser, IP address, approximate location and usage data collected through cookies and similar technologies.",
        ],
      ],
    },
    {
      heading: "How We Use Your Information",
      body: [
        [
          "To create and manage your account.",
          "To match you with suitable Service Providers and manage bookings.",
          "To process payments, refunds and payouts.",
          "To verify Service Providers and keep the Platform safe.",
          "To send booking confirmations, updates and customer support messages.",
          "To improve our services, prevent fraud and comply with legal obligations.",
          "To send promotional messages, only where you have agreed. You can opt out at any time.",
        ],
      ],
    },
    {
      heading: "Payments",
      body: [
        "Online payments on WorkMan are processed by PayHere (Pvt) Ltd, a PCI DSS compliant payment gateway licensed by the Central Bank of Sri Lanka. When you pay, you are redirected to PayHere's secure checkout. We receive only the information needed to confirm your payment, such as the amount, status and a transaction reference. PayHere's handling of your data is governed by its own privacy policy.",
      ],
    },
    {
      heading: "How We Share Your Information",
      body: [
        "We do not sell your personal information. We share it only as follows:",
        [
          "With the Service Provider assigned to your booking, limited to what they need to complete the job (for example your name, phone number and service address).",
          "With payment processors such as PayHere to complete transactions and refunds.",
          "With trusted service providers who host, maintain or support our Platform, under confidentiality obligations.",
          "With authorities where required by law, court order or to protect the safety of our users.",
        ],
      ],
    },
    {
      heading: "Data Security",
      body: [
        "We use reasonable technical and organisational measures, including encrypted (HTTPS) connections and access controls, to protect your information from unauthorised access, loss or misuse. No method of transmission over the internet is completely secure, but we work to protect your data at all times.",
      ],
    },
    {
      heading: "Data Retention",
      body: [
        "We keep personal information only for as long as needed to provide our services, resolve disputes, and meet legal, tax and accounting requirements. When it is no longer needed, we delete or anonymise it.",
      ],
    },
    {
      heading: "Cookies",
      body: [
        "Our website uses cookies to keep the site working, remember your preferences and understand how visitors use it. You can block or delete cookies in your browser settings, although some features may not work properly as a result.",
      ],
    },
    {
      heading: "Your Rights",
      body: [
        "Subject to applicable law, you may request access to the personal data we hold about you, ask us to correct or delete it, withdraw consent, or object to certain processing. To make a request, contact us using the details below. We may need to verify your identity before acting on a request.",
      ],
    },
    {
      heading: "Children",
      body: [
        "The Platform is not intended for persons under 18 years of age, and we do not knowingly collect their personal information.",
      ],
    },
    {
      heading: "Changes to This Policy",
      body: [
        "We may update this Privacy Policy from time to time. The updated version will be posted on this page with a new \"Last updated\" date.",
      ],
    },
  ],
};

export const termsOfService: LegalDocument = {
  title: "Terms & Conditions",
  summary:
    "The terms that apply when you use WorkMan to book or provide skilled services.",
  updated,
  sections: [
    {
      heading: "Acceptance of Terms",
      body: [
        `These Terms & Conditions ("Terms") govern your use of the website, mobile applications and services operated by ${company} ("WorkMan", "we", "us" or "our"). By accessing the Platform, creating an account or making a booking, you agree to these Terms. If you do not agree, please do not use the Platform.`,
      ],
    },
    {
      heading: "Our Service",
      body: [
        "WorkMan is an online marketplace that connects customers with verified, independent skilled service professionals (\"Service Providers\") for services such as carpentry, plumbing, electrical work, painting, cleaning, gardening and general home maintenance in Sri Lanka.",
        "Service Providers are independent professionals and are not employees of WorkMan. WorkMan facilitates the booking, communication and payment for services.",
      ],
    },
    {
      heading: "Eligibility and Accounts",
      body: [
        [
          "You must be at least 18 years old and able to enter into a legally binding contract.",
          "You must provide accurate and complete information and keep it up to date.",
          "You are responsible for keeping your login details confidential and for all activity under your account.",
        ],
      ],
    },
    {
      heading: "Bookings",
      body: [
        "When you request a service, you agree to provide an accurate description of the work, a correct service address, and safe access to the location at the agreed time. A booking is confirmed once a Service Provider accepts it and you receive a confirmation.",
        "If the actual work differs significantly from the description provided, the Service Provider may revise the quotation before starting. Additional work will only be carried out with your approval.",
      ],
    },
    {
      heading: "Pricing and Payments",
      body: [
        "All prices are shown in Sri Lankan Rupees (LKR) and include any applicable taxes unless stated otherwise. The price of a service may include a visit or inspection fee, labour charges and, where agreed, the cost of materials.",
        "Online payments are processed securely through PayHere, which accepts Visa, Mastercard, American Express, eZ Cash, mCash, internet banking and other supported methods. WorkMan does not store your card details. By making a payment you confirm that you are authorised to use the selected payment method.",
        "Payment is due as shown at the time of booking or on completion of the service, as stated in your booking confirmation.",
      ],
    },
    {
      heading: "Cancellations and Refunds",
      body: [
        "Cancellations and refunds are handled according to our Refund & Return Policy, which forms part of these Terms.",
      ],
    },
    {
      heading: "Customer Responsibilities",
      body: [
        [
          "Treat Service Providers with respect and provide a safe working environment.",
          "Be present, or have an authorised adult present, during the service.",
          "Do not arrange to pay Service Providers outside the Platform for work booked through WorkMan.",
          "Do not use the Platform for any unlawful, fraudulent or abusive purpose.",
        ],
      ],
    },
    {
      heading: "Service Provider Responsibilities",
      body: [
        "Service Providers must hold the skills, licences and tools required for the services they offer, perform work with reasonable care and skill, follow the WorkMan Safety Code, and comply with all applicable laws.",
      ],
    },
    {
      heading: "Service Quality and Complaints",
      body: [
        "If you are not satisfied with a service, please contact us within 7 days of completion. We will review the complaint with you and the Service Provider and, where appropriate, arrange a corrective visit or a refund in line with our Refund & Return Policy.",
      ],
    },
    {
      heading: "Limitation of Liability",
      body: [
        "To the maximum extent permitted by law, WorkMan is not liable for indirect, incidental or consequential losses arising from use of the Platform. Our total liability for any claim relating to a booking is limited to the amount you paid for that booking. Nothing in these Terms limits liability that cannot be limited under Sri Lankan law.",
      ],
    },
    {
      heading: "Intellectual Property",
      body: [
        "All content on the Platform, including the WorkMan name, logo, text, graphics and software, belongs to WorkMan or its licensors and may not be copied or used without our written permission.",
      ],
    },
    {
      heading: "Suspension and Termination",
      body: [
        "We may suspend or close an account that breaches these Terms, provides false information, or puts the safety of other users at risk.",
      ],
    },
    {
      heading: "Changes to These Terms",
      body: [
        "We may update these Terms from time to time. Updated Terms will be posted on this page, and continued use of the Platform after changes means you accept them.",
      ],
    },
    {
      heading: "Governing Law",
      body: [
        "These Terms are governed by the laws of the Democratic Socialist Republic of Sri Lanka. Any disputes will be subject to the exclusive jurisdiction of the courts of Sri Lanka.",
      ],
    },
  ],
};

export const refundPolicy: LegalDocument = {
  title: "Refund & Return Policy",
  summary:
    "How cancellations, refunds and service re-dos work for bookings made through WorkMan.",
  updated,
  sections: [
    {
      heading: "Overview",
      body: [
        `WorkMan, operated by ${company}, provides skilled services rather than physical goods, so there are no products to return. This policy explains when you can cancel a booking, when you are eligible for a refund, and how refunds are paid.`,
      ],
    },
    {
      heading: "Cancellation by the Customer",
      body: [
        [
          "More than 24 hours before the scheduled time – full refund of any amount paid.",
          "Less than 24 hours before the scheduled time, before the Service Provider has set out – full refund less a cancellation fee of up to 10% of the booking value.",
          "After the Service Provider has arrived at the location – the visit or inspection fee is non-refundable; any balance paid in advance is refunded.",
        ],
      ],
    },
    {
      heading: "Cancellation by WorkMan or the Service Provider",
      body: [
        "If a booking is cancelled by WorkMan or the Service Provider, or a Service Provider fails to attend without notice, you will receive a full refund. Where possible, we will also offer to reschedule with another Service Provider.",
      ],
    },
    {
      heading: "Unsatisfactory or Incomplete Work",
      body: [
        "If the service was not completed as agreed or does not meet a reasonable standard, please report it within 7 days of completion, with photos where possible. After reviewing the complaint, we will either:",
        [
          "arrange for the work to be corrected at no additional labour cost, or",
          "issue a full or partial refund, depending on the extent of the issue.",
        ],
      ],
    },
    {
      heading: "Non-Refundable Items",
      body: [
        [
          "Services that have been fully and satisfactorily completed.",
          "Materials or parts purchased specifically for your job at your request and already installed or used.",
          "Visit or inspection fees once the Service Provider has attended.",
          "Problems caused by misuse, accidental damage or work carried out by others after the service.",
        ],
      ],
    },
    {
      heading: "How to Request a Refund",
      body: [
        "Contact us using the details below with your booking reference, the date of service and the reason for your request. We will acknowledge your request within 2 business days.",
      ],
    },
    {
      heading: "Refund Processing",
      body: [
        "Approved refunds are made to the original payment method used at checkout through our payment partner, PayHere. Refunds are usually processed within 7–14 business days of approval. The time taken for the amount to appear in your account depends on your bank or card issuer.",
        "Refunds are made in Sri Lankan Rupees (LKR). We are not responsible for differences caused by currency conversion or charges applied by your bank.",
      ],
    },
    {
      heading: "Changes to This Policy",
      body: [
        "We may update this policy from time to time. Bookings are covered by the version in effect on the date the booking was made.",
      ],
    },
  ],
};
