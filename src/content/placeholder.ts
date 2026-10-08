// ponytail: stand-in content, delete once Payload serves these collections
export type Entry = { label: string; href?: string; description: string }

export const projects: Entry[] = [
    {
        label: 'Tracking',
        href: 'https://github.com/frisson-supply/tracker',
        description: 'habit & time tracking',
    },
    { label: 'Racket Tuning', description: 'precision stringing platform' },
    { label: 'Mai', description: 'portfolio & agency site' },
]

export const posts: Entry[] = [
    { label: 'Why we build slowly', description: 'coming soon' },
    {
        label: 'Notes on motion that feels physical',
        description: 'coming soon',
    },
    { label: 'Picking a stack you can live with', description: 'coming soon' },
]

export const notes: Entry[] = [
    { label: 'Racket Tuning: first sketches', description: 'coming soon' },
    { label: 'A new home for Frisson', description: 'coming soon' },
]
