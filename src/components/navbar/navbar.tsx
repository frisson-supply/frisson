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
    { href: paths.intent.getHref(), label: 'Intent' },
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
        aria-current={usePathname() === href ? 'page' : undefined}
        className={
            outer
                ? `${styles['nav-link']} ${styles['nav-link-outer']}`
                : styles['nav-link']
        }
        href={href}
    >
        <span className={styles['nav-link-bg']} />
        <span className={styles['nav-link-mask']}>
            <span className={styles['nav-link-text']}>{label}</span>
        </span>
    </Link>
)

// shared by the mobile toggle and the desktop link; isLink flips which label is announced
const MenuLabel = ({ isLink }: { isLink?: boolean }) => (
    <span className={styles['menu-button-inner']}>
        <span className={styles['menu-button-box']}>
            <span className={styles['menu-button-bg']} />
            <span className={styles['menu-button-icon']} />
            <span className={styles['menu-button-clip']}>
                <span
                    aria-hidden={isLink}
                    className={styles['menu-button-text']}
                >
                    Menu
                </span>
                <span
                    aria-hidden={!isLink}
                    className={`${styles['menu-button-text']} ${styles['menu-button-text-alt']}`}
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
            className={styles['lang-switch']}
            onClick={() => setLang(lang === 'en' ? 'nl' : 'en')}
            type="button"
        >
            <span className={styles['nav-link-bg']} />
            <span className={styles['nav-link-mask']}>
                <span className={styles['nav-link-text']}>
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
                <div className={styles['nav-wrapper']}>
                    <NavLink {...links[1]} outer />
                    <NavLink {...links[2]} />
                    <button
                        className={`${styles['menu-button']} ${styles['menu-toggle']}`}
                        popoverTarget={DRAWER_ID}
                        type="button"
                    >
                        <MenuLabel />
                    </button>
                    <Link
                        aria-current={
                            pathname === links[0].href ? 'page' : undefined
                        }
                        className={`${styles['menu-button']} ${styles['menu-link']}`}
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
                        className={styles['drawer-close']}
                        popoverTarget={DRAWER_ID}
                        popoverTargetAction="hide"
                        type="button"
                    >
                        Close
                    </button>
                    <div className={styles['drawer-links']}>
                        {links.map(({ href, label }) => (
                            <Link
                                aria-current={
                                    pathname === href ? 'page' : undefined
                                }
                                className={styles['drawer-link']}
                                href={href}
                                key={href}
                                onClick={closeDrawer}
                            >
                                <span className={styles['drawer-mask']}>
                                    <span className={styles['drawer-text']}>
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
