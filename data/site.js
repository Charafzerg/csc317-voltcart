// team + FAQ text used by the about and faq pages
const team = [
  { name: 'Elmahdi Zergoune', role: 'Front-end / Pug templates' },
  { name: 'Abdul Sameekhan', role: 'Design / CSS' }
];

const faqs = [
  { id: 'shipping', topic: 'Shipping', questions: [
    { q: 'How long does shipping take?', a: 'Orders ship in 1-2 business days. Delivery takes 3-5 days.' },
    { q: 'How do I track my order?', a: 'Go to My Profile > Order History. Each order shows its status and a tracking number once it ships.' }
  ] },
  { id: 'returns', topic: 'Returns', questions: [
    { q: 'What is your return policy?', a: 'You can return any item within 30 days for a full refund. It just needs to be in good condition.' },
    { q: 'Do products come with a warranty?', a: 'Yes, every product has a 1-year VoltCart warranty against defects.' }
  ] },
  { id: 'payment', topic: 'Payment', questions: [
    { q: 'Is my payment safe?', a: 'This site is a class project so checkout is only a mock. No real card is ever charged or saved.' },
    { q: 'What payment methods do you take?', a: 'Credit/debit cards and PayPal (demo only).' }
  ] },
  { id: 'account', topic: 'Account', questions: [
    { q: 'Do I need an account to buy?', a: 'No, you can check out as a guest. With an account your address is filled in for you and you can see past orders.' },
    { q: 'I forgot my password, what do I do?', a: 'Click "Forgot password?" on the login page and we will email you a reset link.' }
  ] }
];

module.exports = { team, faqs };
