import type { Metadata } from 'next'

import styles from '@/app/page.module.css'
import { Container } from '@/components/container'
import { List } from '@/components/list'
import { notes } from '@/content/placeholder'

export const metadata: Metadata = { title: 'Journal · Frisson' }

const JournalPage = () => (
    <main>
        <Container>
            <section className={styles.intro}>
                <h1 className={styles.title}>Journal</h1>
                <p className={styles.lead}>
                    Short notes from the workshop: progress, sketches, and
                    things we learned along the way.
                </p>
                <List items={notes} />
            </section>
        </Container>
    </main>
)

export default JournalPage
