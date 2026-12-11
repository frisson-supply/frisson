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
                            // biome-ignore lint/performance/noImgElement: svg wordmarks, not photos
                            <img
                                alt={label}
                                className={styles['client-logo']}
                                data-client={label}
                                src={logo}
                            />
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
