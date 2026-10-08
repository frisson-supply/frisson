import type { Metadata } from 'next'

import styles from '@/app/page.module.css'
import { Container } from '@/components/container'

export const metadata: Metadata = { title: 'Contact · Frisson' }

// ponytail: placeholder address, swap for the real inbox
const EMAIL = 'hello@frisson.supply'

const ContactPage = () => (
    <main>
        <Container>
            <section className={styles.intro}>
                <h1 className={styles.title}>Contact</h1>
                <p className={styles.lead}>
                    Have a project worth the time? Let&apos;s talk. Tell us what
                    you want to make, roughly when, and why it matters to you.
                </p>
                <p className={styles.lead}>
                    <a className={styles.link} href={`mailto:${EMAIL}`}>
                        {EMAIL}
                    </a>
                </p>
                <p className={styles.def}>
                    We read everything and reply within a few days.
                </p>
            </section>
        </Container>
    </main>
)

export default ContactPage
