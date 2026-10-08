import { Container } from '@/components/container'
import { List } from '@/components/list'
import { projects } from '@/content/placeholder'

import styles from './page.module.css'

const HomePage = () => (
    <main>
        <Container>
            <section className={styles.intro}>
                <h1 className={styles.title}>Frisson</h1>
                <p className={styles.def}>
                    noun: that involuntary shiver of aesthetic pleasure; the
                    chill of something done exactly right.
                </p>

                <h2 className={styles.lead}>
                    A small, independent design &amp; development workshop.
                    Every project is built with intention: nothing accidental,
                    nothing generic. Find us on{' '}
                    <a
                        className={styles.link}
                        href="https://github.com/frisson-supply"
                        rel="noopener noreferrer"
                        target="_blank"
                    >
                        GitHub
                    </a>
                    .
                </h2>

                <h2 className={styles.lead}>On the bench</h2>
                <List items={projects} />

                <p className={styles.def}>Made in the Frisson workshop.</p>
            </section>
        </Container>
    </main>
)

export default HomePage
