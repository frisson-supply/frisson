import type { Metadata } from 'next'

import styles from '@/app/page.module.css'
import { PageHeader } from '@/components/page-header'

export const metadata: Metadata = { title: 'Contact · Frisson' }

// ponytail: placeholder address, swap for the real inbox
const EMAIL = 'hello@frisson.supply'

const ContactPage = () => (
    <main className={styles.page}>
        <PageHeader page="Contact" />
        <div className={styles.stack}>
            <p className={styles.lead}>
                Have a project worth the time? Tell us what you want to make,
                roughly when, and why it matters to you.
            </p>
            <a className={styles.email} href={`mailto:${EMAIL}`}>
                {EMAIL}
            </a>
            <p className={styles.small}>
                We read everything and reply within a few days.
            </p>
        </div>
    </main>
)

export default ContactPage
