/**
 * All the words in the "Growing together" section of the home page.
 *
 * Edit the text between the quotes and save. Keep the quotes, commas and brackets as
 * they are. To use an apostrophe inside a 'single-quoted' line, write it as \'.
 *
 * Each step has:
 *   status  the small label under the name. Use 'Planned' for anything not offered yet;
 *           planned steps are drawn with striped bars, everything else is solid.
 *   them    what the client gains        us    what Nomad gains
 *   next    what moves them to the next step
 *   size    [client, Nomad] bar lengths from 0 to 100. They show direction, not amounts.
 */
export const journeys = {
  eyebrow: 'Growing together',
  headline: 'How you grow, and how we do.',
  intro:
    'We think you should know what we gain at every step, not just what you gain. This is the whole path, including the parts we have not built yet.',
  themHeading: 'How you grow',
  usHeading: 'How Nomad grows',
  nextLabel: 'Next step when',
  note:
    'Striped bars are planned and not offered today. Some depend on licences we do not yet hold. Completing one step does not guarantee the next, and nothing here is an offer of credit or investment. Bar lengths show direction, not amounts, and the years are a guide.',
  paths: [
    {
      name: 'Businesses',
      intro: 'For growing businesses with real customers and real work, in sectors Africa\'s growth depends on.',
      steps: [
        { name: 'Get scored', when: 'Month 1', status: 'Starting 2027', them: 'An honest picture of your business and its gaps', us: 'A small fee, and a first look at how you work', next: 'you want help closing the gaps', size: [14, 8] },
        { name: 'Get ready', when: 'Year 1', status: 'Starting 2027', them: 'Clean books, basic governance and monthly reports', us: 'A package fee, and a real understanding of your business', next: 'three monthly reports in a row are reliable', size: [28, 18] },
        { name: 'Trade', when: 'Years 2–3', status: 'Planned', them: 'Working capital matched to how your cash moves', us: 'Interest, at a cost you see in full before you sign', next: 'a full season is repaid without a problem', size: [46, 36] },
        { name: 'Build', when: 'Years 4–6', status: 'Planned', them: 'Equipment, storage and room to grow', us: 'Steadier income, and in some cases a small right to own shares', next: 'the business is ready to answer to outside owners', size: [70, 62] },
        { name: 'Own together', when: 'Years 7–15', status: 'Planned', them: 'Growth capital from a partner who already knows you', us: 'A lasting stake that only pays if you do well', next: 'you help the next business up the ladder', size: [100, 100] },
      ],
    },
    {
      name: 'Everyday people',
      intro: 'For anyone who wants to see clearly what they have, and one day own a piece of what Africa builds.',
      steps: [
        { name: 'Tracker', when: 'Year 1', status: 'In pilot', them: 'Everything you own in one view, and a first month of cushion', us: 'Your trust', next: 'you have saved three months in a row', size: [12, 6] },
        { name: 'Herder', when: 'Years 2–4', status: 'Planned', them: 'Investing every month, with returns covering some of your costs', us: 'A small, steady membership fee', next: 'you have an emergency cushion and invest on top of it', size: [30, 20] },
        { name: 'Granary Keeper', when: 'Years 5–8', status: 'Planned', them: 'Scattered savings brought together, and a share in a first deal', us: 'A community that backs African businesses', next: 'you have been through one deal from start to finish', size: [55, 45] },
        { name: 'Rain Reader', when: 'Years 9–14', status: 'Planned', them: 'Steadier income, and protection for your family', us: 'Patient capital that lets us stay with businesses for longer', next: 'your investments cover most of your living costs', size: [78, 72] },
        { name: 'Elder', when: 'Year 15 on', status: 'Planned', them: 'Living off what you built, and choosing what to pass on', us: 'The next generation, if we have earned it', next: 'your children start as Trackers', size: [100, 100] },
      ],
    },
    {
      name: 'Wealthy clients',
      intro: 'For a small number of families and individuals who want order, privacy and a say in where their money works.',
      steps: [
        { name: 'Organise', when: 'Year 1', status: 'Starting 2027', them: 'One balance sheet and one written plan', us: 'A fee agreed in writing before we begin', next: 'you are acting on the plan', size: [18, 12] },
        { name: 'Steward', when: 'Years 1–3', status: 'Planned', them: 'Regular reviews, protection and a succession plan', us: 'A yearly fee, and introductions to people you trust', next: 'you ask where else to invest', size: [36, 30] },
        { name: 'Co-invest', when: 'Years 3–5', status: 'Planned', them: 'A place in selected deals, beside our own money', us: 'The ability to back larger businesses', next: 'two deals are finished and honestly reported', size: [58, 55] },
        { name: 'Anchor', when: 'Years 5–10', status: 'Planned', them: 'A meaningful stake, with a voice', us: 'The confidence that brings other investors in', next: 'you trust us with the family, not just the money', size: [80, 80] },
        { name: 'Legacy', when: 'Year 10 on', status: 'Planned', them: 'Wealth and values handed on in good order', us: 'A relationship that outlives the founders', next: 'the next generation chooses to stay', size: [100, 100] },
      ],
    },
  ],
};
