import Link from 'next/link'

import { paths } from '@/config/paths'

import styles from './footer.module.css'

// ponytail: made-up handles, swap for the real accounts
const socials = [
    { label: 'Instagram', href: 'https://www.instagram.com/frisson.supply' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/frisson' },
]

// ponytail: there's no newsletter yet, so that card points at the journal
const cards = [
    {
        title: 'Start a project',
        sub: 'hello@frisson.supply',
        href: 'mailto:hello@frisson.supply',
        tone: 'deep',
    },
    {
        title: 'Newsletter',
        sub: 'A few notes a year',
        href: paths.journal.getHref(),
        tone: 'bright',
    },
] as const

const Footer = () => (
    <footer className={styles.footer}>
        <div className={styles.main}>
            <div className={styles.brand}>
                <p className={styles.wordmark}>Frisson</p>
            </div>
            <ul className={styles.socials}>
                {socials.map(({ label, href }) => (
                    <li key={label}>
                        <a
                            className={styles.social}
                            href={href}
                            rel="noopener noreferrer"
                            target="_blank"
                        >
                            {label}
                        </a>
                    </li>
                ))}
            </ul>
            <ul className={styles.cards}>
                {cards.map(({ title, sub, href, tone }) => (
                    <li key={title}>
                        <Link
                            className={`${styles.card} ${styles[tone]}`}
                            href={href}
                        >
                            <span aria-hidden className={styles.badge}>
                                ↗
                            </span>
                            <span>
                                <span className={styles['card-title']}>
                                    {title}
                                </span>
                                <span className={styles['card-sub']}>
                                    {sub}
                                </span>
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
        <p className={styles.small}>© 2026 Frisson</p>
    </footer>
)

export default Footer
