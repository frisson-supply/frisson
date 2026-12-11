import { LogoWall } from '@/components/logo-wall'
import { PageHeader } from '@/components/page-header'
import { clients } from '@/content/placeholder'

import styles from './page.module.css'

const logos = clients.flatMap(({ label, logo }) =>
    logo ? [{ label, src: logo }] : []
)

const HomePage = () => (
    <main className={styles.page}>
        <PageHeader />
        <p className={styles.statement}>
            A small, independent design &amp; development workshop.
        </p>
        <section className={styles.clients}>
            <h2 className={styles.small}>Worked with</h2>
            <LogoWall logos={logos} />
        </section>
    </main>
)

export default HomePage
