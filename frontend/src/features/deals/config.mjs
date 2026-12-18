export default {
  name: "ClientNest",
  heading: "Sales pipeline",
  blurb:
    "Organize client contacts, schedule follow-ups and track deals through the sales pipeline.",
  parent: "contact",
  item: "deal",
  P: "contacts",
  I: "deals",
  groupFields: {
    title: "Amina Ali",
    company: "Orchid Studio",
    email: "amina@example.com",
  },
  fields: {
    title: "Website redesign",
    amount: "1200.00",
    followUp: "2026-11-10",
    notes: "Send a revised proposal.",
  },
  states: ["Lead", "Qualified", "Proposal", "Won", "Lost"],
  question: "Which opportunities should I follow up on?",
};
