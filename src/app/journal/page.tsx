import type { Metadata } from 'next'

import styles from '@/app/page.module.css'
import { PageHeader } from '@/components/page-header'
import { notes } from '@/content/placeholder'

export const metadata: Metadata = { title: 'Journal · Frisson' }

const JournalPage = () => (
    <main className={styles.page}>
        <div className={styles.top}>
            <PageHeader page="Journal" />
            <p className={styles.small}>Notes, loosely pinned.</p>
        </div>
        <ul className={styles.notes}>
            {notes.map(({ label, description }) => (
                <li className={styles.note} key={label}>
                    <span className={styles['note-title']}>{label}</span>
                    <span className={styles['note-meta']}>{description}</span>
                </li>
            ))}
        </ul>
    </main>
)

export default JournalPage
