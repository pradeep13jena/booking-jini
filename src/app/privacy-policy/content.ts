import type { LegalSection } from "@/components/reusable/LegalPage";

// Client-supplied legal copy (verbatim). Edit wording only with the client's approval.
export const UPDATED = "2022";

export const SECTIONS: LegalSection[] = [
  {
    blocks: [
      "This privacy policy has been compiled to better serve those who are concerned with how their ‘Personally identifiable information’ (PII) is being used online. PII, as used in US privacy law and information security, is information that can be used on its own or with other information to identify, contact, or locate a single person, or to identify an individual in context. Please read our privacy policy carefully to get a clear understanding of how we collect, use, protect or otherwise handle your Personally Identifiable Information in accordance with our website.",
    ],
  },
  {
    heading: "What personal information do we collect from the people that visit our blog, website or app?",
    blocks: [
      "When ordering or registering on our site, as appropriate, you may be asked to enter your name, email address, mailing address, phone number, credit card information or other details to help you with your experience.",
    ],
  },
  {
    heading: "When do we collect information?",
    blocks: [
      "We collect information from you when you register on our site, place an order, subscribe to a newsletter, fill out a form or enter information on our site.",
    ],
  },
  {
    heading: "How do we use your information?",
    blocks: [
      "We may use the information we collect from you when you register, make a purchase, sign up for our newsletter, respond to a survey or marketing communication, surf the website, or use certain other site features in the following ways:",
      {
        list: [
          "To personalize user’s experience and to allow us to deliver the type of content and product offerings in which you are most interested.",
          "To allow us to better service you in responding to your customer service requests.",
          "To quickly process your transactions.",
        ],
      },
    ],
  },
  {
    heading: "How do we protect visitor information?",
    blocks: [
      "Our website is scanned on a regular basis for security holes and known vulnerabilities in order to make your visit to our site as safe as possible.",
      "We use regular Malware Scanning.",
      "We do not use cookies for tracking purposes. You can choose to have your computer warn you each time a cookie is being sent, or you can choose to turn off all cookies. You do this through your browser (like Internet Explorer) settings. Each browser is a little different, so look at your browser’s Help menu to learn the correct way to modify your cookies. If you disable cookies off, some features will be disabled that make your site experience more efficient and some of our services will not function properly. However, you can still place orders.",
    ],
  },
  {
    heading: "Third Party Disclosure",
    blocks: ["We do not sell, trade, or otherwise transfer to outside parties your personally identifiable information."],
  },
  {
    heading: "Third party links",
    blocks: ["We do not include or offer third party products or services on our website."],
  },
  {
    heading: "Google",
    blocks: [
      "Google’s advertising requirements can be summed up by Google’s Advertising Principles. They are put in place to provide a positive experience for users. https://support.google.com/adwordspolicy/answer/1316548?hl=en We have not enabled Google AdSense on our site but we may do so in the future.",
    ],
  },
  {
    heading: "How does our site handle do not track signals?",
    blocks: [
      "We honor do not track signals and do not track, plant cookies, or use advertising when a Do Not Track (DNT) browser mechanism is in place.",
    ],
  },
  {
    heading: "Does our site allow third party behavioral tracking?",
    blocks: [
      "It’s also important to note that we allow third party behavioral tracking.",
      "In order to be in line with Fair Information Practices we will take the following responsive action, should a data breach occur:",
      {
        list: [
          "We will notify the users via email within 1 business day.",
          "We will notify the users via in site notification within 1 business day.",
        ],
      },
      "We also agree to the individual redress principle, which requires that individuals have a right to pursue legally enforceable rights against data collectors and processors who fail to adhere to the law. This principle requires not only that individuals have enforceable rights against data users, but also that individuals have recourse to courts or a government agency to investigate and/or prosecute non-compliance by data processors.",
      "If at any time you would like to unsubscribe from receiving future emails, you can email us and we will promptly remove you from all correspondence.",
    ],
  },
  {
    heading: "Contact us",
    blocks: [
      "If there are any questions regarding this privacy policy you may contact us using the information below. www.bookingjini.com, info@bookingjini.com",
    ],
  },
];
