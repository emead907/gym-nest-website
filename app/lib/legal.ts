/**
 * The words on the Privacy Policy and Text Message Terms pages.
 * Phone carriers check these when they approve the gym to text. Don't remove the sentences about
 * opt-in data and consent not being shared, or the STOP, HELP, rates and frequency wording.
 * Update LEGAL_UPDATED whenever the wording changes.
 */
export const LEGAL_UPDATED = "December 31, 2026";

export type LegalSection = { title: string | null; text: string[]; list: string[] };

export const PRIVACY: LegalSection[] = [
  {
    "title": "Who we are",
    "text": [
      "This policy explains what The Gym Nest Nampa (“we” or “us”) collects when you use thegymnestnampa.com, ask about our programs or sign up, and what we do with it. The Gym Nest Activity Center has gyms in Nampa and Eagle, Idaho. This site is for our Nampa gym."
    ],
    "list": []
  },
  {
    "title": "What we collect",
    "text": [
      "We collect what you give us in our website forms, by phone, by email or text, or in person:"
    ],
    "list": [
      "Your name, email, phone number and zip code",
      "Your child’s name, birthday and the class or program you’re interested in",
      "Party and event details, and anything you write in a message",
      "Whether you agreed to get text messages",
      "For job applicants: contact details, age, availability and experience",
      "If you register: the details you enter in Jackrabbit, our class registration system, including payment information. We don’t collect card numbers on this website"
    ]
  },
  {
    "title": "How we use it",
    "text": [
      "We use this information to:"
    ],
    "list": [
      "Answer your questions and set up classes, waitlists, parties, camps and events",
      "Send confirmations, reminders and follow-ups by phone, email or text",
      "Keep children safe, including reaching you or an emergency contact",
      "Share news and offers with you. You can unsubscribe from marketing emails at any time",
      "Review job applications, run our business and meet legal requirements"
    ]
  },
  {
    "title": "Text messages",
    "text": [
      "We only text you if you agree to it, for example by checking the optional box on a form. You never have to agree to texts to sign up for a class. When you agree, we keep your mobile number and a record of your choice so we can send the messages you asked for.",
      "No mobile opt-in or text message consent will be shared with third parties or affiliates for marketing purposes. We don't sell, rent or trade mobile numbers, opt-in data or consent.",
      "Message frequency varies. Message and data rates may apply. Reply STOP to any text to opt out, or HELP for help. The full details are in our Text Message Terms."
    ],
    "list": []
  },
  {
    "title": "Who we share it with",
    "text": [
      "We don't sell your personal information. We share it only with:"
    ],
    "list": [
      "Companies that help us run our gym, such as our website host, Jackrabbit (our class registration system), form and email tools, and the phone and text messaging services that deliver our own messages (such as RingCentral, Twilio or Brevo). They may use it only to do that work for us.",
      "Emergency responders or medical staff, if a child needs care",
      "Government agencies or others, when the law requires it or to protect someone’s safety",
      "A new owner, if the business is sold or reorganized"
    ]
  },
  {
    "title": null,
    "text": [
      "All the above categories exclude text messaging originator opt-in data and consent; this information won't be shared with any third parties."
    ],
    "list": []
  },
  {
    "title": "Children’s information",
    "text": [
      "Our website is meant for parents and guardians, not for children to use on their own. We collect children’s information from their parent or guardian so we can place them in the right class and keep them safe. If you think a child has sent us information without a parent’s permission, contact us and we’ll delete it."
    ],
    "list": []
  },
  {
    "title": "Cookies and similar tools",
    "text": [
      "We don’t use advertising cookies on this site. Our website host keeps basic technical logs, such as IP addresses. Our contact page and home page show a Google map, and links to Jackrabbit, Google, Instagram and Facebook take you to sites with their own privacy policies."
    ],
    "list": []
  },
  {
    "title": "How we keep it",
    "text": [
      "We take reasonable steps to protect your information and limit who can see it, though no website or system is completely secure. We keep it for as long as we need it to serve your family, run our business and meet legal requirements."
    ],
    "list": []
  },
  {
    "title": "Your choices",
    "text": [
      "You can ask to see, correct or delete the information we have about you or your child. Some records, like signed waivers and payment records, may need to be kept. You can also unsubscribe using the link in any marketing email, or reply STOP to any text. To make a request, call 208-278-2011 or email thegymnestnampa@gmail.com."
    ],
    "list": []
  },
  {
    "title": "Changes to this policy",
    "text": [
      "If we change this policy, we’ll post the new version here and update the date at the top."
    ],
    "list": []
  },
  {
    "title": "Contact us",
    "text": [
      "Questions about your privacy? Call 208-278-2011 or email thegymnestnampa@gmail.com."
    ],
    "list": [
      "The Gym Nest Activity Center, 849 S. Rising Sun Dr, Nampa, ID 83686",
      "Phone: 208-278-2011",
      "Email: thegymnestnampa@gmail.com"
    ]
  }
];

export const TEXT_TERMS: LegalSection[] = [
  {
    "title": "The program",
    "text": [
      "The Gym Nest Nampa Text Messages. If you agree to get texts from The Gym Nest Nampa, we may send you the types of messages you agreed to:"
    ],
    "list": [
      "Messages about your request, such as class openings, first-day confirmations, reminders and follow-ups",
      "Replies to questions you text or ask us",
      "Promotions and special offers, only if you have agreed to get promotional texts"
    ]
  },
  {
    "title": "How you sign up",
    "text": [
      "You agree by checking the optional text message box on one of our forms, or by telling us in writing that you’d like texts. The box is never checked for you. Agreeing to texts is not required to sign up for a class or buy anything."
    ],
    "list": []
  },
  {
    "title": "How often we text",
    "text": [
      "Message frequency varies. It depends on your request and what’s coming up for your family."
    ],
    "list": []
  },
  {
    "title": "Cost",
    "text": [
      "Message and data rates may apply, depending on your mobile plan. We don’t charge for texts."
    ],
    "list": []
  },
  {
    "title": "How to stop",
    "text": [
      "Reply STOP to any text to opt out. You may get one last message confirming it, and then we won’t text you again unless you sign back up."
    ],
    "list": []
  },
  {
    "title": "How to get help",
    "text": [
      "Reply HELP to any text, or call 208-278-2011 or email thegymnestnampa@gmail.com."
    ],
    "list": []
  },
  {
    "title": "Delivery",
    "text": [
      "Mobile carriers aren’t responsible for delayed or undelivered messages. Please don’t rely on texts in an emergency."
    ],
    "list": []
  },
  {
    "title": "Your privacy",
    "text": [
      "No mobile opt-in or text message consent will be shared with third parties or affiliates for marketing purposes. Our Privacy Policy explains how we handle your information."
    ],
    "list": []
  },
  {
    "title": "Who we are",
    "text": [
      "The Gym Nest Nampa"
    ],
    "list": [
      "The Gym Nest Activity Center, 849 S. Rising Sun Dr, Nampa, ID 83686",
      "Phone: 208-278-2011",
      "Email: thegymnestnampa@gmail.com"
    ]
  }
];
