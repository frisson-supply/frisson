import type { Metadata } from 'next'

import styles from '@/app/page.module.css'
import { PageHeader } from '@/components/page-header'

export const metadata: Metadata = { title: 'About · Frisson' }

const AboutPage = () => (
    <main className={styles.page}>
        <PageHeader page="About" />
        <p className={styles.statement}>
            A few people, good tools, and the patience to keep going until
            something feels right.
        </p>
        <div className={styles.columns}>
            <p>
                Small by choice, not by apology. We take on a handful of
                projects at a time, so each one gets our full attention.
            </p>
            <p className={styles.muted}>
                <em>Frisson</em>, noun: the shiver of something done exactly
                right. It is what we chase in every layout, every transition,
                every line of code.
            </p>
        </div>
    </main>
)

export default AboutPage
