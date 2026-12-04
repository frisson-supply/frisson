import type { Metadata } from 'next'
import Link from 'next/link'

import styles from '@/app/page.module.css'
import { PageHeader } from '@/components/page-header'
import { paths } from '@/config/paths'
import { projects } from '@/content/placeholder'

export const metadata: Metadata = { title: 'Work · Frisson' }

const WorkPage = () => (
    <main className={`${styles.page} ${styles.flow}`}>
        <PageHeader page="Work" />
        <p className={styles.statement}>
            A handful of projects at a time, each seen through from first sketch
            to final commit.
        </p>
        <ul className={styles['work-grid']}>
            {projects.map(({ label, href, slug, description }) => (
                <li className={styles['work-tile']} key={label}>
                    {/* ponytail: grey block until projects have images */}
                    <div className={styles['work-image']} />
                    <div className={styles['work-meta']}>
                        {href && (
                            <a
                                className={styles.link}
                                href={href}
                                rel="noopener noreferrer"
                                target="_blank"
                            >
                                {label}
                            </a>
                        )}
                        {slug && (
                            <Link
                                className={styles.link}
                                href={paths.workDetail.getHref(slug)}
                            >
                                {label}
                            </Link>
                        )}
                        {!(href || slug) && <span>{label}</span>}
                        <span className={styles.small}>{description}</span>
                    </div>
                </li>
            ))}
            <li className={styles['work-more']}>More on the way.</li>
        </ul>
    </main>
)

export default WorkPage
