// ponytail: stand-in content, delete once Payload serves these collections
export type Entry = {
    label: string
    href?: string
    slug?: string
    description: string
    // monochrome mark in /public
    logo?: string
}

export const projects: Entry[] = [
    {
        label: 'Tracking',
        href: 'https://github.com/frisson-supply/tracker',
        description: 'habit & time tracking',
    },
    {
        label: 'Racket Tuning',
        slug: 'racket-tuning',
        description: 'precision stringing platform',
    },
    { label: 'Mai', slug: 'mai', description: 'portfolio & agency site' },
]

export type Case = {
    slug: string
    label: string
    description: string
    // hero background, fades to the page background on scroll
    colour: string
    lede: string
    facts: [term: string, value: string][]
    href?: string
    brief: { statement: string; body: string[] }
    // captions: the tall image, then the two stacked beside it
    gallery: [string, string, string]
    approach: { statement: string; quote: string }
    principles: { title: string; body: string }[]
    detail: string
    quote: { text: string; by: string }
    result: { statement: string; stats: { value: string; label: string }[] }
}

// ponytail: Racket Tuning is the copy from the Figma case, Mai is made up so
// "next project" has somewhere to go. quotes and numbers are invented
export const cases: Case[] = [
    {
        slug: 'racket-tuning',
        label: 'Racket Tuning',
        description: 'Precision stringing platform',
        colour: '#832510',
        lede: 'A precision stringing platform for players, coaches and the stringers who keep them on court.',
        facts: [
            ['Client', 'Racket Tuning'],
            ['Year', '2026'],
            ['Scope', 'Product design, development'],
            ['Stack', 'Next.js, Payload'],
        ],
        brief: {
            statement:
                'Stringers keep tension, gauge and string type on paper tags and in their heads. Players feel it when something is off, but rarely know why.',
            body: [
                'Racket Tuning came to us with a simple ask: one record for every racket, so a player can walk into any shop and get the same feel back.',
                'That meant software for people who work standing up, with both hands busy, somewhere between a clamp and a customer.',
            ],
        },
        gallery: [
            'The job sheet, first thing a stringer sees.',
            'Tension history for a single racket.',
            'The string catalogue, sorted by what shops actually stock.',
        ],
        approach: {
            statement:
                'We started at the counter, not the screen. A few weeks of watching stringers work set the order of every field.',
            quote: 'If the stringer has to think about the app, the app is wrong.',
        },
        principles: [
            {
                title: 'One job, one record',
                body: 'Every restring logs tension, string, knots and who did it. The next stringer starts where the last one stopped.',
            },
            {
                title: 'Built for the bench',
                body: 'Big targets, few fields, nothing that needs two hands. It works with a racket still in the clamp.',
            },
            {
                title: 'Players stay in the loop',
                body: 'A short link after every job shows what went into the frame, so the next visit starts with facts, not guesses.',
            },
        ],
        detail: 'Logging a restring, start to finish.',
        quote: {
            text: '“The first tool we have used that works the way the bench does.”',
            by: 'Owner, Racket Tuning',
        },
        result: {
            statement:
                'One record per racket, shared between shops. Stringers spend their time on the frame, not the paperwork.',
            stats: [
                {
                    value: '1',
                    label: 'record per racket, readable in any shop',
                },
                { value: '0', label: 'paper tags left on the bench' },
                { value: '2 min', label: 'to log a restring, start to finish' },
            ],
        },
    },
    {
        slug: 'mai',
        label: 'Mai',
        description: 'Portfolio & agency site',
        colour: '#541207',
        lede: 'A portfolio and agency site for a studio that would rather show the work than talk about it.',
        facts: [
            ['Client', 'Mai'],
            ['Year', '2025'],
            ['Scope', 'Design, development'],
            ['Stack', 'Next.js, Payload'],
        ],
        brief: {
            statement:
                'Mai had ten years of work spread over three old sites and a folder of PDFs. New clients found the folder first.',
            body: [
                'The ask was one place for all of it, simple enough that the studio could add a project on a Friday afternoon.',
                'That meant a site that steps back, and a CMS shaped around how they already write up a project.',
            ],
        },
        gallery: [
            'The project index, newest first.',
            'A case page, mostly pictures.',
            'Adding a project in Payload.',
        ],
        approach: {
            statement:
                'We started with the archive, not the homepage. Sorting ten years of projects told us what the site had to hold.',
            quote: 'The work does the talking, the site keeps the lights on.',
        },
        principles: [
            {
                title: 'Pictures first',
                body: 'Every case opens on the work. The story sits underneath for whoever wants it.',
            },
            {
                title: 'One way to add a project',
                body: 'A single template in the CMS, so the tenth case looks as considered as the first.',
            },
            {
                title: 'Fast on a bad connection',
                body: 'Images load in the order you see them, so a phone on a train still gets the point.',
            },
        ],
        detail: 'A case page on a phone.',
        quote: {
            text: '“We add projects now. We used to put it off for months.”',
            by: 'Founder, Mai',
        },
        result: {
            statement:
                'Ten years of work in one place, and a studio that keeps it up to date without being asked.',
            stats: [
                { value: '40', label: 'projects moved over from three sites' },
                { value: '1', label: 'template for every case' },
                { value: '5 min', label: 'to publish a new project' },
            ],
        },
    },
]

// ponytail: descriptions are still blank. drafts are the clients that have no
// case yet, so the logo wall has somewhere to link
export type CaseDraft = {
    slug: string
    label: string
    description: string
    colour: string
    logo?: string
}

export const clients: Entry[] = [
    {
        label: 'PostNL',
        slug: 'postnl',
        description: 'TODO: Fabrice to write',
        logo: '/logos/postnl.svg',
    },
    {
        label: 'Auping',
        slug: 'auping',
        description: 'TODO: Fabrice to write',
        logo: '/logos/auping.svg',
    },
    {
        label: 'Booking.com',
        slug: 'booking',
        description: 'TODO: Fabrice to write',
        logo: '/logos/booking.svg',
    },
    {
        label: 'Fairphone',
        slug: 'fairphone',
        description: 'TODO: Fabrice to write',
        logo: '/logos/fairphone.svg',
    },
    {
        label: 'Kingspan',
        slug: 'kingspan',
        description: 'TODO: Fabrice to write',
        logo: '/logos/kingspan.svg',
    },
    {
        label: 'Racket Tuning',
        slug: 'racket-tuning',
        description: 'TODO: Fabrice to write',
        logo: '/logos/racket-tuning.placeholder.svg',
    },
    {
        label: 'Mai',
        slug: 'mai',
        description: 'TODO: Fabrice to write',
        logo: '/logos/mai.placeholder.svg',
    },
]

const draftColour = '#3a0803'

export const caseDrafts: CaseDraft[] = clients.flatMap((client) => {
    if (!client.slug || cases.some((item) => item.slug === client.slug)) {
        return []
    }

    return [
        {
            slug: client.slug,
            label: client.label,
            description: 'Case study coming soon.',
            colour: draftColour,
            logo: client.logo,
        },
    ]
})

export const notes: Entry[] = [
    { label: 'Racket Tuning: first sketches', description: 'coming soon' },
    { label: 'A new home for Frisson', description: 'coming soon' },
]
