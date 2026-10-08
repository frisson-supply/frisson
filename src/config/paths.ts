export const paths = {
    home: {
        getHref: () => '/',
    },
    work: {
        getHref: () => '/work',
    },
    blog: {
        getHref: () => '/blog',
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
