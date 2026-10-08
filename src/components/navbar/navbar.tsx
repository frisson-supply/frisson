'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

import { paths } from '@/config/paths'

import styles from './navbar.module.css'

const DRAWER_ID = 'nav-drawer'

// ponytail: Work lives in the bar's middle button on desktop, so the bar skips links[0]
const links = [
    { href: paths.work.getHref(), label: 'Work' },
    { href: paths.blog.getHref(), label: 'Blog' },
    { href: paths.about.getHref(), label: 'About' },
    { href: paths.contact.getHref(), label: 'Contact' },
    { href: paths.journal.getHref(), label: 'Journal' },
]

// Client-side navigation keeps the layout mounted, so the popover would stay open.
const closeDrawer = () => document.getElementById(DRAWER_ID)?.hidePopover()

const NavLink = ({
    href,
    label,
    outer,
}: {
    href: string
    label: string
    outer?: boolean
}) => (
    <Link
        className={
            outer ? `${styles.navLink} ${styles.navLinkOuter}` : styles.navLink
        }
        href={href}
    >
        <span className={styles.navLinkBg} />
        <span className={styles.navLinkMask}>
            <span className={styles.navLinkText}>{label}</span>
        </span>
    </Link>
)

// shared by the mobile toggle and the desktop link; isLink flips which label is announced
const MenuLabel = ({ isLink }: { isLink?: boolean }) => (
    <span className={styles.menuButtonInner}>
        <span className={styles.menuButtonBox}>
            <span className={styles.menuButtonBg} />
            <span className={styles.menuButtonIcon} />
            <span className={styles.menuButtonClip}>
                <span aria-hidden={isLink} className={styles.menuButtonText}>
                    Menu
                </span>
                <span
                    aria-hidden={!isLink}
                    className={`${styles.menuButtonText} ${styles.menuButtonTextAlt}`}
                >
                    All our work
                </span>
            </span>
        </span>
    </span>
)

// ponytail: state only, wire to locale routing once translations exist
const LanguageSwitch = () => {
    const [lang, setLang] = useState<'en' | 'nl'>('en')

    return (
        <button
            className={styles.langSwitch}
            onClick={() => setLang(lang === 'en' ? 'nl' : 'en')}
            type="button"
        >
            <span className={styles.navLinkBg} />
            <span className={styles.navLinkMask}>
                <span className={styles.navLinkText}>
                    {lang === 'en' ? 'Switch to Dutch' : 'Switch to English'}
                </span>
            </span>
        </button>
    )
}

const Navbar = () => {
    const pathname = usePathname()

    return (
        <div className={styles.wrapper}>
            <nav className={styles.nav}>
                <div className={styles.navWrapper}>
                    <NavLink {...links[1]} outer />
                    <NavLink {...links[2]} />
                    <button
                        className={`${styles.menuButton} ${styles.menuToggle}`}
                        popoverTarget={DRAWER_ID}
                        type="button"
                    >
                        <MenuLabel />
                    </button>
                    <Link
                        className={`${styles.menuButton} ${styles.menuLink}`}
                        href={links[0].href}
                    >
                        <MenuLabel isLink />
                    </Link>
                    <NavLink {...links[3]} />
                    <NavLink {...links[4]} outer />
                    <LanguageSwitch />
                </div>
                <div className={styles.drawer} id={DRAWER_ID} popover="auto">
                    <button
                        className={styles.drawerClose}
                        popoverTarget={DRAWER_ID}
                        popoverTargetAction="hide"
                        type="button"
                    >
                        Close
                    </button>
                    <div className={styles.drawerLinks}>
                        {links.map(({ href, label }) => (
                            <Link
                                aria-current={
                                    pathname === href ? 'page' : undefined
                                }
                                className={styles.drawerLink}
                                href={href}
                                key={href}
                                onClick={closeDrawer}
                            >
                                <span className={styles.drawerMask}>
                                    <span className={styles.drawerText}>
                                        {label}
                                    </span>
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Navbar
