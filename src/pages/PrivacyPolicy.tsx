import LegalDocument, { LegalSection } from "@/components/LegalDocument";

const sections: LegalSection[] = [
  {
    title: "1. Introduction",
    blocks: [
      {
        p: "Campushut Limited (“CampusHut”, “we”, “us” or “our”) respects your privacy and is committed to protecting the personal data of individuals who use our website, mobile applications and related services (collectively, the “Platform”).",
      },
      {
        p: "This Privacy Policy explains how we collect, use, store, disclose and protect personal data when you access or use CampusHut.",
      },
      {
        p: "CampusHut is an AI-powered personalised student success platform serving students, including users in Nigeria and Ghana.",
      },
      {
        p: "We process personal data in accordance with applicable data protection laws, including the Nigeria Data Protection Act 2023 and, where applicable, the data protection laws of other countries in which we operate or serve users.",
      },
      {
        p: "By using CampusHut, you acknowledge that you have read this Privacy Policy. Where consent is required for a particular processing activity, we will seek it separately.",
      },
    ],
  },
  {
    title: "2. Who We Are",
    blocks: [
      {
        p: "For the purposes of applicable data protection laws, CampusHut Limited acts as the data controller for the personal data described in this Policy, except where we act in another capacity under a separate arrangement.",
      },
      { p: "**Data Controller:** Campushut Limited" },
      {
        lines: [
          "**Registered/Business Address:**",
          "The Philippi Centre, Oluwalogbon House,",
          "Plot A, Obafemi Awolowo Way,",
          "Alausa, Ikeja, Lagos, Nigeria.",
        ],
      },
      { p: "**Privacy Contact:** support@mycampushut.com" },
      {
        p: "You may contact us using the details above for privacy questions, requests, or complaints.",
      },
    ],
  },
  {
    title: "3. Personal Data We Collect",
    blocks: [
      {
        p: "The information we collect depends on how you use CampusHut and which features you choose to access.",
      },
      { h: "3.1 Account and Identity Information" },
      { p: "We may collect:" },
      {
        ul: [
          "Full name or display name.",
          "Email address.",
          "Phone number, where provided.",
          "Account username and authentication information.",
          "Account creation date and account status.",
          "Country or region.",
        ],
      },
      { h: "3.2 Academic Information" },
      {
        p: "To provide academic tools and personalised learning features, we may collect:",
      },
      {
        ul: [
          "University or tertiary institution.",
          "Faculty, department or course of study.",
          "Level of study and academic interests.",
          "Courses, subjects or topics you are studying.",
          "CGPA or other academic performance information you choose to provide.",
          "Study goals, learning preferences and academic progress.",
          "Tasks, assignment details and study schedules you create.",
        ],
      },
      {
        p: "Academic information may reveal personal information about you. We use it only for the purposes explained in this Policy and in accordance with applicable law.",
      },
      { h: "3.3 User Content and AI Inputs" },
      {
        p: "When you use CampusHut's learning and AI features, we may process:",
      },
      {
        ul: [
          "Questions and prompts you submit.",
          "Text, notes and learning materials you enter.",
          "Documents and PDFs you upload.",
          "Audio recordings or audio files you submit.",
          "Chat conversations and interactions with the AI Study Assistant.",
          "Information used to generate summaries, assessments, quizzes, flashcards, courses or other learning outputs.",
          "Feedback or corrections you provide.",
        ],
      },
      {
        p: "Please avoid uploading sensitive personal information or confidential information belonging to another person unless you have the necessary rights and permissions.",
      },
      { h: "3.4 Device, Technical and Usage Information" },
      {
        p: "We may automatically collect certain technical and usage information, including:",
      },
      {
        ul: [
          "Internet Protocol (IP) address.",
          "Device type, operating system and browser information.",
          "App version and technical identifiers.",
          "Approximate location derived from technical information, where available.",
          "Log data, access times and session information.",
          "Features used, interactions, clicks and navigation activity.",
          "Crash reports, diagnostics and performance information.",
        ],
      },
      { h: "3.5 Communications and Support Information" },
      {
        p: "When you contact us or receive communications from us, we may process:",
      },
      {
        ul: [
          "Your email address and contact details.",
          "The content of your enquiries or support requests.",
          "Email delivery, bounce and engagement information.",
          "Your communication preferences and unsubscribe status.",
          "Responses and other correspondence with CampusHut.",
        ],
      },
      { h: "3.6 Payment and Subscription Information" },
      {
        p: "If you purchase a subscription or paid feature, we may receive information such as:",
      },
      {
        ul: [
          "Subscription plan and status.",
          "Transaction reference and payment confirmation.",
          "Payment date, amount and currency.",
          "Billing or payment-provider records.",
        ],
      },
      {
        p: "Payments may be handled by third-party payment providers. We do not intend to collect or store full payment-card details where those details are processed directly by the payment provider. The provider's own privacy policy and payment terms may also apply.",
      },
    ],
  },
  {
    title: "4. How We Collect Personal Data",
    blocks: [
      { p: "We collect personal data:" },
      {
        ul: [
          "Directly from you when you register, update your account or use the Platform.",
          "When you submit questions, documents, audio or other content.",
          "Through your interactions with our website and application.",
          "Automatically through technical logs, analytics and similar technologies.",
          "From payment providers and other service providers where necessary to provide our services.",
          "From communications and support interactions with you.",
        ],
      },
      {
        p: "Where personal data is obtained from a third party, we will handle it in accordance with applicable data protection requirements.",
      },
    ],
  },
  {
    title: "5. Why We Use Your Personal Data",
    blocks: [
      { p: "We use personal data for the following purposes:" },
      { h: "5.1 Account and Platform Operations" },
      {
        ul: [
          "Create and manage user accounts.",
          "Authenticate users and secure access.",
          "Provide the services and features requested.",
          "Maintain user preferences and settings.",
          "Provide customer support.",
        ],
      },
      { h: "5.2 Personalised Academic Support" },
      {
        ul: [
          "Provide AI-powered academic assistance.",
          "Analyse learning materials submitted by users.",
          "Generate summaries, quizzes, flashcards and learning courses.",
          "Track study activity and progress.",
          "Support CGPA tracking and academic goal-setting.",
          "Provide learning insights, suggestions and recommendations.",
          "Help users organise tasks, assignments and study schedules.",
        ],
      },
      { h: "5.3 Communications" },
      {
        ul: [
          "Send OTP and account-verification emails.",
          "Send welcome messages.",
          "Send password-reset emails.",
          "Send assignment, study and service reminders.",
          "Notify users about important service changes.",
          "Respond to enquiries and provide support.",
          "Send product updates, newsletters and promotional communications where permitted by law or where you have consented.",
        ],
      },
      {
        p: "You can opt out of marketing communications using the unsubscribe method provided in the communication. You may still receive essential account, security and service messages.",
      },
      { h: "5.4 Analytics and Platform Improvement" },
      {
        ul: [
          "Understand how users interact with CampusHut.",
          "Measure feature usage and performance.",
          "Identify technical issues and improve reliability.",
          "Evaluate marketing and advertising performance.",
          "Develop and improve our products and services.",
        ],
      },
      { h: "5.5 Security, Legal and Compliance Purposes" },
      {
        ul: [
          "Detect and prevent fraud, abuse and unauthorised access.",
          "Protect users, our systems and our business.",
          "Enforce our Terms and Conditions.",
          "Respond to lawful requests from competent authorities.",
          "Establish, exercise or defend legal claims.",
          "Meet applicable legal and regulatory obligations.",
        ],
      },
    ],
  },
  {
    title: "6. Legal Bases for Processing",
    blocks: [
      {
        p: "Where required by applicable law, we rely on one or more lawful bases to process personal data.",
      },
      { p: "These may include:" },
      {
        ul: [
          "**Performance of a contract:** Where processing is necessary to create your account, provide CampusHut services or fulfil a service you request.",
          "**Consent:** Where you have freely agreed to a specific processing activity, such as certain marketing communications or optional tracking technologies.",
          "**Legitimate interests:** Where processing is necessary for legitimate business purposes, such as platform security, fraud prevention, service improvement and operational analytics, provided your rights and interests do not override those interests.",
          "**Legal obligation:** Where processing is necessary to comply with applicable laws or lawful regulatory requirements.",
          "**Other lawful grounds:** Where recognised by the data protection laws applicable to the relevant processing activity.",
        ],
      },
      {
        p: "Where we rely on consent, you may withdraw it at any time. Withdrawal does not affect processing carried out lawfully before the withdrawal.",
      },
    ],
  },
  {
    title: "7. Artificial Intelligence and Automated Processing",
    blocks: [
      {
        p: "CampusHut provides AI-powered learning and academic-support features.",
      },
      {
        p: "We manage and develop CampusHut's application, prompts, product logic, learning workflows and personalisation processes. We use models and infrastructure provided by third-party technology providers, including OpenAI, to support certain AI functionalities.",
      },
      {
        p: "When you use an AI feature, relevant information such as your prompts, questions, text, conversation content or other material needed to fulfil your request may be transmitted to an AI service provider for processing.",
      },
      {
        p: "Depending on the feature and its technical workflow, information contained in documents or audio submissions, or relevant extracted portions of that information, may also be processed by the AI service provider. The exact processing path may vary by feature.",
      },
      { p: "We use AI to support activities such as:" },
      {
        ul: [
          "Answering academic questions.",
          "Explaining topics and concepts.",
          "Analysing learning materials.",
          "Generating summaries, quizzes and flashcards.",
          "Creating personalised learning content.",
          "Supporting study recommendations and progress insights.",
        ],
      },
      {
        p: "AI-generated outputs may be inaccurate or incomplete and should be independently reviewed.",
      },
      {
        p: "CampusHut does not intend to use AI-generated outputs as the sole basis for decisions that produce legal or similarly significant effects on users.",
      },
      {
        p: "We do not sell your AI conversations or uploaded academic materials. We do not authorise third-party AI providers to use CampusHut user content for their own unrelated purposes. The processing and retention of information by a provider are also subject to the provider's applicable terms, contractual arrangements and technical settings.",
      },
    ],
  },
  {
    title: "8. Who We Share Personal Data With",
    blocks: [
      {
        p: "We may share personal data with service providers and other parties where necessary for the purposes described in this Policy.",
      },
      { p: "These may include:" },
      { h: "8.1 AI and Technology Providers" },
      {
        p: "We use third-party AI technology, including OpenAI models, to support certain AI-powered features. Relevant prompts, text, conversations and other content may be transmitted for AI processing when you use those features.",
      },
      { h: "8.2 Analytics and Advertising Providers" },
      { p: "We may use services provided by:" },
      {
        ul: [
          "**Google Analytics and Firebase:** To support analytics, application performance monitoring, diagnostics and related services.",
          "**Meta:** To support advertising measurement, campaign performance and related advertising services.",
          "**TikTok:** To support advertising measurement, campaign performance and related advertising services.",
        ],
      },
      {
        p: "Depending on the technology and your settings, these providers may receive technical identifiers, device information, usage events or other information collected through cookies, SDKs, pixels or similar technologies.",
      },
      {
        p: "Some advertising and analytics technologies may operate independently under the privacy policies of their respective providers.",
      },
      { h: "8.3 Email and Communication Providers" },
      {
        p: "We use **Brevo** to support email delivery and communication services, including:",
      },
      {
        ul: [
          "OTP and account-verification emails.",
          "Welcome emails.",
          "Password-reset emails.",
          "Assignment and study reminders.",
          "Product updates and newsletters.",
        ],
      },
      {
        p: "Brevo may process information such as email addresses, names, communication preferences, message delivery information and email engagement data to provide these services.",
      },
      { h: "8.4 Hosting, Infrastructure and Payment Providers" },
      {
        p: "We may use third-party providers for application hosting, cloud infrastructure, data storage, security, payment processing and related technical services.",
      },
      {
        p: "These providers may process personal data on our behalf where necessary to deliver their services.",
      },
      { h: "8.5 Regulators and Other Authorities" },
      {
        p: "We may disclose personal data where required by applicable law, a court order, regulatory requirement or lawful request from a competent authority, or where necessary to protect our rights, users or the public.",
      },
      {
        p: "We require service providers who process personal data on our behalf to handle it appropriately and to apply suitable confidentiality and security measures.",
      },
    ],
  },
  {
    title: "9. International Data Transfers",
    blocks: [
      {
        p: "CampusHut operates from Nigeria and serves users in Nigeria and Ghana. Some of our technology and service providers may process or store information in countries outside the country in which you are located.",
      },
      {
        p: "Where personal data is transferred internationally, we will take steps required by applicable law to ensure that the transfer is lawful and that appropriate safeguards are in place.",
      },
      {
        p: "Depending on the circumstances, these safeguards may include contractual protections, recognised transfer mechanisms, adequacy arrangements or other legally permitted measures.",
      },
    ],
  },
  {
    title: "10. Data Retention",
    blocks: [
      {
        p: "We retain personal data only for as long as reasonably necessary for the purposes for which it was collected, including providing the Platform, maintaining account records, meeting legal obligations, resolving disputes and protecting our services.",
      },
      { p: "Our general approach is:" },
      {
        ul: [
          "Account information is retained while your account remains active.",
          "User-generated content is retained as necessary to provide the features you use and maintain your account.",
          "Transaction and payment records may be retained for applicable financial, tax, audit and legal requirements.",
          "Security logs and technical records may be retained for periods reasonably necessary for security, troubleshooting and fraud prevention.",
          "Communication and marketing records may be retained as necessary to manage communications, preferences and compliance with applicable requirements.",
        ],
      },
      {
        p: "If you request account deletion, we will take reasonable steps to delete or anonymise personal data associated with your account, subject to information we are legally required or otherwise permitted to retain.",
      },
      {
        p: "Some information may remain temporarily in secure backups or records maintained by service providers until those systems complete their ordinary deletion cycles.",
      },
    ],
  },
  {
    title: "11. Your Data Protection Rights",
    blocks: [
      {
        p: "Subject to applicable law and any lawful limitations, you may have the right to:",
      },
      {
        ul: [
          "**Be informed:** Understand how and why your personal data is processed.",
          "**Access:** Request confirmation of whether we process your personal data and obtain a copy.",
          "**Rectification:** Request correction of inaccurate or incomplete information.",
          "**Erasure:** Request deletion of personal data where the law permits.",
          "**Restriction:** Request that certain processing activities be restricted.",
          "**Object:** Object to processing carried out on certain lawful grounds, including certain direct marketing activities.",
          "**Data portability:** Request a copy of certain personal data in a structured, commonly used format where applicable.",
          "**Withdraw consent:** Withdraw consent where processing is based on consent.",
          "**Complain:** Lodge a complaint with the relevant data protection authority.",
        ],
      },
      { p: "To exercise your rights, contact **support@mycampushut.com**." },
      {
        p: "We may need to verify your identity before acting on a request. We will respond within the timeframe required by applicable law.",
      },
    ],
  },
  {
    title: "12. Cookies, SDKs and Similar Technologies",
    blocks: [
      {
        p: "Our website and application may use cookies, software development kits (SDKs), pixels, local storage and similar technologies.",
      },
      { p: "These technologies may be used to:" },
      {
        ul: [
          "Keep the Platform functioning.",
          "Maintain user sessions and preferences.",
          "Understand website and application usage.",
          "Monitor performance and diagnose errors.",
          "Measure advertising effectiveness.",
          "Support relevant marketing activities.",
        ],
      },
      {
        p: "Some technologies are necessary for the Platform to function, while others may be optional.",
      },
      {
        p: "Where required by law, we will seek your consent before using non-essential cookies or similar tracking technologies. You may be able to manage certain preferences through your browser, device settings or available consent controls.",
      },
      {
        p: "Disabling some technologies may affect the availability or performance of certain features.",
      },
    ],
  },
  {
    title: "13. Data Security",
    blocks: [
      {
        p: "We implement reasonable technical and organisational measures intended to protect personal data against unauthorised access, loss, misuse, alteration, disclosure or destruction.",
      },
      {
        p: "These measures may include access controls, authentication safeguards, secure communications, system monitoring, service-provider controls and other security practices appropriate to the nature of the information processed.",
      },
      {
        p: "No internet-based service or electronic storage system can be guaranteed to be completely secure. We therefore cannot promise absolute security, but we work to protect information and address identified risks.",
      },
    ],
  },
  {
    title: "14. Personal Data Breaches",
    blocks: [
      {
        p: "If we become aware of a personal data breach affecting information under our control, we will assess the incident and take appropriate steps to contain, investigate and address it.",
      },
      {
        p: "Where notification is required, we will notify the relevant data protection authority and affected individuals in accordance with applicable law and within the applicable timeframes.",
      },
    ],
  },
  {
    title: "15. Children and Young Users",
    blocks: [
      { p: "CampusHut is intended for users aged 16 and above." },
      {
        p: "We do not knowingly collect personal data from children below the minimum age permitted to use the Platform. If we become aware that an account has been created by a person below the permitted age, we may take steps to restrict the account and delete the relevant information where appropriate.",
      },
      {
        p: "Users under 18 should obtain any parent or legal guardian permission required by applicable law before using the Platform.",
      },
      {
        p: "If you believe a child has provided personal data to CampusHut in breach of this Policy, please contact us at support@mycampushut.com.",
      },
    ],
  },
  {
    title: "16. Third-Party Websites and Services",
    blocks: [
      {
        p: "The Platform may contain links to third-party websites, applications or services.",
      },
      {
        p: "Those third parties operate independently and have their own privacy policies and practices. CampusHut is not responsible for the privacy, security or content practices of third-party services that we do not control.",
      },
      {
        p: "We encourage you to review the relevant privacy policy before providing personal data to a third party.",
      },
    ],
  },
  {
    title: "17. Users in Ghana and Other Countries",
    blocks: [
      {
        p: "CampusHut serves users in different countries, including Nigeria and Ghana.",
      },
      {
        p: "Where the personal data of users in another country is protected by local data protection legislation, we will apply the requirements that legally apply to the relevant processing activity.",
      },
      {
        p: "Nothing in this Policy is intended to remove or restrict any mandatory privacy or data protection rights available to users under applicable local law.",
      },
    ],
  },
  {
    title: "18. Changes to This Privacy Policy",
    blocks: [
      {
        p: "We may update this Privacy Policy from time to time to reflect changes in our services, technology, data-processing practices or legal requirements.",
      },
      {
        p: "The latest version will be published on our website with an updated “Last Updated” date.",
      },
      {
        p: "Where a material change affects how we process personal data, we will take reasonable steps to notify users or obtain consent where required by law.",
      },
    ],
  },
  {
    title: "19. Contact and Complaints",
    blocks: [
      {
        p: "If you have questions, concerns or requests relating to this Privacy Policy or the way CampusHut handles your personal data, contact:",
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
      {
        p: "If you are not satisfied with our response, you may also lodge a complaint with the relevant data protection authority in your country, including the Nigeria Data Protection Commission where applicable.",
      },
    ],
  },
];

const PrivacyPolicy = () => (
  <LegalDocument
    title="Privacy Policy"
    effectiveDate="17 December 2026"
    lastUpdated="17 December 2026"
    sections={sections}
  />
);

export default PrivacyPolicy;
