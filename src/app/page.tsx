import type { CSSProperties } from 'react'

import { PageHeader } from '@/components/page-header'
import { clients } from '@/content/placeholder'

import styles from './page.module.css'

const HomePage = () => (
    <main className={styles.page}>
        <PageHeader />
        <p className={styles.statement}>
            A small, independent design &amp; development workshop.
        </p>
        <section className={styles.clients}>
            <h2 className={styles.small}>Worked with</h2>
            <ul className={styles['client-grid']}>
                {clients.map(({ label, logo }) => (
                    <li className={styles.client} key={label}>
                        {logo ? (
                            <span
                                className={styles['client-logo']}
                                data-client={label}
                                style={
                                    {
                                        '--logo': `url("${logo}")`,
                                    } as CSSProperties
                                }
                            >
                                {/* biome-ignore lint/performance/noImgElement: sizing box for the mask, the pixels stay hidden */}
                                <img alt={label} src={logo} />
                            </span>
                        ) : (
                            label
                        )}
                    </li>
                ))}
            </ul>
        </section>
    </main>
)

export default HomePage
