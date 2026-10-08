import type { Metadata } from 'next'

import styles from '@/app/page.module.css'
import { Container } from '@/components/container'

export const metadata: Metadata = { title: 'About · Frisson' }

const AboutPage = () => (
    <main>
        <Container>
            <section className={styles.intro}>
                <h1 className={styles.title}>About</h1>
                <p className={styles.lead}>
                    Frisson is a workshop. A few people, good tools, and the
                    patience to keep going until something feels right. We
                    design and build websites, products, and platforms for
                    people who care about the details as much as we do.
                </p>
                <p className={styles.lead}>
                    Small by choice, not by apology. We take on a handful of
                    projects at a time, so each one gets our full attention.
                </p>
                <p className={styles.def}>
                    <em>Frisson</em>, noun: the shiver of something done exactly
                    right. It is what we chase in every layout, every
                    transition, every line of code.
                </p>
            </section>
        </Container>
    </main>
)

export default AboutPage
