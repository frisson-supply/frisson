import type { Metadata } from 'next'
import Link from 'next/link'

import { PageHeader } from '@/components/page-header'
import { Shiver } from '@/components/shiver'
import { paths } from '@/config/paths'

import styles from './page.module.css'

export const metadata: Metadata = { title: 'Intent · Frisson' }

const IntentPage = () => (
    <main>
        <section className={`${styles.section} ${styles.hero}`}>
            <div className={styles['hero-graphic']}>
                <PageHeader onColour page="Intent" />
                <div className={styles.shiver}>
                    <Shiver />
                </div>
            </div>
            <div className={styles.text}>
                <p className={styles.display}>
                    “Nothing accidental, nothing generic.”
                </p>
                <p className={styles.lede}>
                    Most websites are assembled, not made. A template here, a
                    trend there, and something that works well enough ships. It
                    looks like everything else because it was built like
                    everything else.
                </p>
                <p className={styles.lede}>
                    The difference people feel, and rarely name, comes from
                    decisions made on purpose.
                </p>
            </div>
        </section>

        <section className={`${styles.section} ${styles.workshop}`}>
            <div className={styles.text}>
                <h2 className={styles.display}>
                    A workshop, not an agency. A few people, good tools, and the
                    patience to keep going until something feels right.
                </h2>
                <p className={styles.lede}>
                    Small by choice, not by apology. We take on a handful of
                    projects at a time, so each one gets our full attention.
                </p>
            </div>
            {/* ponytail: grey block until there's a real image */}
            <div className={styles['workshop-image']} />
        </section>

        <section className={`${styles.section} ${styles.words}`}>
            <h2 className={styles.label}>In other words</h2>
            <div className={styles.text}>
                <p className={styles.large}>
                    Every decision should have a reason we can say out loud. If
                    we cannot explain why something is there, it comes out.
                </p>
                <p className={styles.large}>
                    We are slow where it matters. That takes patience up front
                    and saves the rework later, and it is how the people you
                    talk to stay the people doing the work.
                </p>
                <p className={`${styles.lede} ${styles.quote}`}>
                    Frisson, noun: the shiver of something done exactly right.
                    It is what we chase in every layout, every transition, every
                    line of code.
                </p>
            </div>
        </section>

        <section className={`${styles.section} ${styles.contact}`}>
            <h2 className={styles.label}>Work with us?</h2>
            <div className={styles.card}>
                <div className={styles['card-image']} />
                <div className={styles['card-text']}>
                    <p className={styles['card-title']}>
                        Have a project worth the time?
                    </p>
                    <div className={styles['card-action']}>
                        <p>
                            Tell us what you want to make, roughly when, and why
                            it matters to you.
                        </p>
                        <Link
                            className={styles.button}
                            href={paths.contact.getHref()}
                        >
                            Start a conversation
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    </main>
)

export default IntentPage
