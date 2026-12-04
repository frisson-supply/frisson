import type { Metadata } from 'next'
import Link from 'next/link'

import { PageHeader } from '@/components/page-header'
import { paths } from '@/config/paths'

import styles from './page.module.css'

export const metadata: Metadata = { title: 'Not found · Frisson' }

const NotFound = () => (
    <main className={styles.page}>
        <PageHeader page="Not found" />
        <div className={styles.stack}>
            <p className={styles.lead}>
                There&apos;s nothing at this address. The page moved, or it was
                never here.
            </p>
            <p aria-label="404" className={styles['not-found']} role="img">
                <span aria-hidden>4</span>
                <span aria-hidden className={styles.zero} />
                <span aria-hidden>4</span>
            </p>
            <p>
                <Link className={styles.link} href={paths.home.getHref()}>
                    Back to the homepage
                </Link>
            </p>
        </div>
    </main>
)

export default NotFound
