import type { Metadata } from 'next'

import styles from '@/app/page.module.css'
import { Container } from '@/components/container'
import { List } from '@/components/list'
import { projects } from '@/content/placeholder'

export const metadata: Metadata = { title: 'Work · Frisson' }

const WorkPage = () => (
    <main>
        <Container>
            <section className={styles.intro}>
                <h1 className={styles.title}>Work</h1>
                <p className={styles.lead}>
                    We take on a handful of projects at a time and see each one
                    through, from first sketch to final commit. Case studies are
                    on their way; for now, here is what we are making.
                </p>
                <List items={projects} />
            </section>
        </Container>
    </main>
)

export default WorkPage
