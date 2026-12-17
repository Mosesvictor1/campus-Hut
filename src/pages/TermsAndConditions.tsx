import LegalDocument, { LegalSection } from "@/components/LegalDocument";

const sections: LegalSection[] = [
  {
    title: "1. Introduction",
    blocks: [
      {
        p: "These Terms and Conditions (“Terms”) govern your access to and use of the CampusHut website, mobile applications, products, features and services (collectively, the “Platform”).",
      },
      {
        p: "CampusHut is owned and operated by **Campushut Limited** (“CampusHut”, “we”, “us” or “our”), a company registered in Nigeria.",
      },
      {
        p: "By creating an account, accessing or using the Platform, you agree to be bound by these Terms and our Privacy Policy. If you do not agree, you must not use the Platform.",
      },
    ],
  },
  {
    title: "2. Eligibility",
    blocks: [
      { p: "You must be at least 16 years old to create an account and use CampusHut." },
      {
        p: "If you are under 18, you confirm that you have obtained any consent or permission required from your parent or legal guardian under applicable law.",
      },
      {
        p: "You are responsible for ensuring that the information you provide during registration is accurate and up to date.",
      },
    ],
  },
  {
    title: "3. Account Registration and Security",
    blocks: [
      { p: "Some CampusHut features require you to create an account." },
      { p: "You agree to:" },
      {
        ul: [
          "Provide accurate and complete registration information.",
          "Keep your login credentials confidential.",
          "Not share, sell, transfer or permit unauthorised access to your account.",
          "Notify us promptly if you suspect unauthorised access or misuse of your account.",
          "Keep your account information current.",
        ],
      },
      {
        p: "You are responsible for activities carried out through your account, except where applicable law provides otherwise.",
      },
      {
        p: "We may suspend or restrict an account where we reasonably believe it is being used fraudulently, unlawfully, in breach of these Terms or in a manner that threatens the security of the Platform or other users.",
      },
    ],
  },
  {
    title: "4. CampusHut Services",
    blocks: [
      {
        p: "CampusHut is an AI-powered personalised student success platform designed to support students in their academic development.",
      },
      {
        p: "Depending on your account, subscription and feature availability, the Platform may provide:",
      },
      {
        ul: [
          "**AI Study Assistant:** AI-powered assistance for understanding academic topics and answering study-related questions.",
          "**PDF and Audio Analyzer:** Tools that help users analyse supported documents or audio content, generate summaries and organise learning materials.",
          "**AI-Generated Learning Courses:** Personalised learning content generated from topics or subjects submitted by users.",
          "**Quizzes, Assessment, and Flashcards:** Learning and revision tools to help users practise and reinforce knowledge.",
          "**Task Scheduler and Assignment Reminders:** Tools for organising academic tasks, deadlines and study activities.",
          "**CGPA Tracking:** Tools to record, monitor and understand academic performance.",
          "**Personalised Dashboard and Study Progress:** Features that may provide learning insights, progress indicators and recommendations based on information and activity within the Platform.",
        ],
      },
      {
        p: "We may introduce, update, modify, restrict or discontinue features from time to time. The availability of a feature may depend on your location, device, subscription plan or other operational requirements.",
      },
    ],
  },
  {
    title: "5. AI-Generated Content and Academic Disclaimer",
    blocks: [
      {
        p: "CampusHut uses artificial intelligence to provide certain learning, analysis, recommendation and academic-support features.",
      },
      {
        p: "AI-generated responses, summaries, explanations, quizzes, flashcards, learning materials and recommendations may be inaccurate, incomplete, outdated or unsuitable for a particular academic purpose.",
      },
      { p: "You acknowledge that:" },
      {
        ul: [
          "AI-generated content is intended to support learning and independent study.",
          "AI-generated content is not a substitute for official course materials, lecturers, academic advisers or professional guidance.",
          "You should verify important information against reliable academic sources.",
          "You remain responsible for reviewing and understanding any material you use.",
          "CampusHut does not guarantee that AI-generated answers will be correct or that they will improve your grades, CGPA or academic results.",
        ],
      },
      {
        p: "You must not rely on AI-generated content as the sole basis for important academic, professional, financial, medical, or other high-impact decisions.",
      },
    ],
  },
  {
    title: "6. Acceptable Use",
    blocks: [
      { p: "You agree to use CampusHut responsibly and only for lawful purposes." },
      { p: "You must not:" },
      {
        ul: [
          "Use the Platform for unlawful, fraudulent, abusive, harmful or misleading activities.",
          "Attempt to gain unauthorised access to accounts, systems, servers or data.",
          "Interfere with the operation, security or performance of the Platform.",
          "Upload malware, malicious code or content intended to damage systems.",
          "Copy, reproduce, distribute, reverse engineer, scrape or commercially exploit the Platform without our written permission, except where permitted by law.",
          "Impersonate another person or misrepresent your identity or affiliation.",
          "Upload content that infringes another person's intellectual property, privacy or other legal rights.",
          "Use CampusHut to harass, threaten, defame or harm another person.",
          "Manipulate, exploit or abuse subscriptions, promotional offers or Platform functionality.",
          "Use AI tools to facilitate academic dishonesty, plagiarism, examination misconduct or other prohibited conduct.",
        ],
      },
      {
        p: "We may investigate suspected misuse and take appropriate action, including restricting or terminating access.",
      },
    ],
  },
  {
    title: "7. User Content and Uploaded Materials",
    blocks: [
      {
        p: "“User Content” means information, text, questions, prompts, documents, audio recordings, academic materials and other content you submit, upload, create or share through CampusHut.",
      },
      {
        p: "You retain ownership of User Content to the extent that you own the relevant rights.",
      },
      {
        p: "By submitting User Content, you grant CampusHut a non-exclusive, worldwide, royalty-free licence to host, store, reproduce, process, adapt and use that content only as reasonably necessary to:",
      },
      {
        ul: [
          "Operate and provide the features you request.",
          "Generate summaries, explanations, quizzes, flashcards and other learning outputs.",
          "Maintain, secure and improve the Platform.",
          "Provide customer support and resolve technical issues.",
          "Comply with applicable legal obligations.",
        ],
      },
      {
        p: "This licence does not transfer ownership of your User Content to CampusHut. It continues only for as long as reasonably necessary for the purposes described above and in our Privacy Policy, subject to applicable retention obligations.",
      },
      {
        p: "You confirm that you have the rights and permissions necessary to submit the content and that doing so does not violate another person's rights or applicable law.",
      },
      {
        p: "You should not upload confidential, highly sensitive, or third-party personal information unless you have the right to do so and understand how it may be processed.",
      },
    ],
  },
  {
    title: "8. Intellectual Property",
    blocks: [
      {
        p: "The CampusHut name, brand, logos, website, application design, software, platform architecture, features, text, graphics and other materials owned or licensed by CampusHut are protected by applicable intellectual property laws.",
      },
      {
        p: "Except where expressly permitted, you must not reproduce, modify, distribute, sell, commercially exploit or create derivative works from CampusHut materials without our prior written permission.",
      },
      {
        p: "Nothing in these Terms transfers ownership of CampusHut intellectual property to you.",
      },
    ],
  },
  {
    title: "9. Subscriptions, Payments and Billing",
    blocks: [
      {
        p: "Some features may be available free of charge, while others may require a paid subscription or payment.",
      },
      { p: "Where a paid plan is offered:" },
      {
        ul: [
          "Applicable prices, subscription periods and included features will be displayed before purchase.",
          "Prices may vary by country, currency, plan or promotional offer.",
          "Payment must be completed through the payment method or provider made available at checkout.",
          "You are responsible for ensuring that payment details are accurate and authorised.",
          "Access to paid features may be restricted if payment fails, is reversed or is not received.",
          "We may change subscription prices or plan features. Where required, we will provide notice before changes affect an existing subscription.",
        ],
      },
      {
        p: "If a subscription automatically renews, the renewal terms and applicable charges will be disclosed at the point of purchase. You may cancel in accordance with the instructions provided through the relevant purchase channel.",
      },
      {
        p: "Purchases made through third-party app stores may also be subject to their billing, cancellation and refund rules.",
      },
    ],
  },
  {
    title: "10. Refunds and Cancellations",
    blocks: [
      {
        p: "Refund eligibility will depend on the nature of the purchase, the payment channel, applicable consumer-protection laws and any refund terms presented at checkout.",
      },
      {
        p: "Where payment is processed through an app store or third-party payment provider, you may need to submit your refund request directly to that provider.",
      },
      {
        p: "Nothing in these Terms excludes a refund or other remedy that cannot lawfully be excluded.",
      },
      {
        p: "For assistance with a CampusHut payment, contact **support@mycampushut.com** and provide relevant transaction details. Do not send your password or full payment-card details.",
      },
    ],
  },
  {
    title: "11. Third-Party Services and Links",
    blocks: [
      {
        p: "CampusHut may use or provide access to third-party services, websites, tools or infrastructure, including services for AI processing, analytics, advertising, email delivery, hosting and payment processing.",
      },
      {
        p: "Third-party services are governed by their own terms and privacy policies. We do not control every aspect of third-party services and are not responsible for their independent content, availability, or practices.",
      },
      {
        p: "Your use of third-party services may involve separate agreements between you and the relevant provider.",
      },
    ],
  },
  {
    title: "12. Platform Availability and Changes",
    blocks: [
      {
        p: "We aim to keep CampusHut available and functioning properly. However, we do not guarantee that the Platform will always be uninterrupted, error-free, secure or available at every time or in every location.",
      },
      {
        p: "The Platform may be unavailable due to maintenance, updates, technical problems, network failures, security incidents, third-party service interruptions or circumstances beyond our reasonable control.",
      },
      {
        p: "We may modify, suspend or discontinue any feature or part of the Platform where reasonably necessary for operational, security, legal or business reasons.",
      },
      {
        p: "Where practicable, we will provide notice of material changes that significantly affect users.",
      },
    ],
  },
  {
    title: "13. Privacy and Data Protection",
    blocks: [
      {
        p: "Your use of CampusHut is also governed by our Privacy Policy, which explains how CampusHut collects, uses, stores, shares and protects personal data.",
      },
      {
        p: "By using the Platform, you acknowledge that you have been given access to the Privacy Policy.",
      },
      {
        p: "We process personal data in accordance with applicable data protection laws, including the Nigeria Data Protection Act 2023 and other laws that apply to our operations and users.",
      },
    ],
  },
  {
    title: "14. Suspension and Termination",
    blocks: [
      {
        p: "You may stop using CampusHut at any time and may request account deletion through the available account settings or by contacting us.",
      },
      { p: "We may suspend, restrict, or terminate your access where:" },
      {
        ul: [
          "You materially breach these Terms.",
          "Your account is involved in fraud, abuse or unlawful activity.",
          "Your use creates a security, legal or operational risk.",
          "We are required to do so by law or a competent authority.",
          "We discontinue the relevant service.",
        ],
      },
      {
        p: "Where appropriate and practicable, we will notify you of the reason for a suspension or termination and provide an opportunity to address the issue.",
      },
      {
        p: "Termination does not affect rights or obligations that arose before termination. Certain information may be retained where required by law or for legitimate security, financial, dispute-resolution, or compliance purposes, as explained in our Privacy Policy.",
      },
    ],
  },
  {
    title: "15. Disclaimers",
    blocks: [
      {
        p: "CampusHut is provided on an “as available” basis to the extent permitted by law.",
      },
      { p: "We do not warrant that:" },
      {
        ul: [
          "The Platform will always be available or operate without errors.",
          "AI-generated content will always be accurate, complete, or suitable.",
          "The Platform will produce a particular academic result or CGPA.",
          "Every feature will be compatible with every device or operating system.",
          "Third-party services will remain available or operate without interruption.",
        ],
      },
      {
        p: "You are responsible for your academic decisions, submissions, study activities and use of information obtained through CampusHut.",
      },
    ],
  },
  {
    title: "16. Limitation of Liability",
    blocks: [
      {
        p: "To the maximum extent permitted by applicable law, CampusHut shall not be liable for indirect, incidental, special or consequential losses arising from your use of, or inability to use, the Platform.",
      },
      {
        p: "This includes losses arising from reliance on AI-generated content, academic outcomes, loss of data caused by circumstances outside our reasonable control, third-party services or service interruptions.",
      },
      {
        p: "Nothing in these Terms excludes or limits liability where such exclusion or limitation is prohibited by law, including liability that cannot lawfully be excluded for fraud, wilful misconduct or other non-excludable matters.",
      },
      {
        p: "Where liability may lawfully be limited, our liability will be assessed in light of the circumstances, the service involved and applicable law.",
      },
    ],
  },
  {
    title: "17. Changes to These Terms",
    blocks: [
      {
        p: "We may update these Terms to reflect changes in our services, business operations, technology or legal requirements.",
      },
      {
        p: "The updated version will be published on our website with a revised “Last Updated” date. Where a change materially affects users' rights or obligations, we will take reasonable steps to notify affected users.",
      },
      {
        p: "Your continued use of CampusHut after the updated Terms take effect constitutes acceptance of the revised Terms, to the extent permitted by law. If you do not agree, you should stop using the affected services.",
      },
    ],
  },
  {
    title: "18. Governing Law and Disputes",
    blocks: [
      {
        p: "These Terms are governed by the laws of the Federal Republic of Nigeria, without prejudice to mandatory consumer-protection or data-protection rights that apply in another country where CampusHut makes its services available.",
      },
      {
        p: "We encourage users to contact us first so that concerns can be resolved amicably.",
      },
      {
        p: "Where a dispute cannot be resolved informally, it may be referred to a court or other competent forum with jurisdiction under applicable law.",
      },
    ],
  },
  {
    title: "19. Contact Us",
    blocks: [
      {
        p: "For questions, complaints or requests relating to these Terms, contact:",
      },
      {
        lines: [
          "**Campushut Limited**",
          "The Philippi Centre, Oluwalogbon House,",
          "Plot A, Obafemi Awolowo Way,",
          "Alausa, Ikeja, Lagos, Nigeria.",
        ],
      },
      {
        lines: [
          "**Email:** support@mycampushut.com",
          "**Website:** https://mycampushut.com",
        ],
      },
    ],
  },
];

const TermsAndConditions = () => (
  <LegalDocument
    title="Terms and Conditions"
    effectiveDate="17 December 2026"
    lastUpdated="17 December 2026"
    sections={sections}
  />
);

export default TermsAndConditions;
