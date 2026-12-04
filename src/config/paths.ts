export const paths = {
    home: {
        getHref: () => '/',
    },
    work: {
        getHref: () => '/work',
    },
    workDetail: {
        getHref: (slug: string) => `/work/${slug}`,
    },
    intent: {
        getHref: () => '/intent',
    },
    about: {
        getHref: () => '/about',
    },
    contact: {
        getHref: () => '/contact',
    },
    journal: {
        getHref: () => '/journal',
    },
} as const
