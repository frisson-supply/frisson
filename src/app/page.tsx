import { LogoWall } from '@/components/logo-wall'
import { PageHeader } from '@/components/page-header'
import { paths } from '@/config/paths'
import { clients } from '@/content/placeholder'

import styles from './page.module.css'

const logos = clients.flatMap(({ label, logo, slug }) =>
    logo
        ? [
              {
                  label,
                  src: logo,
                  href: slug ? paths.workDetail.getHref(slug) : undefined,
              },
          ]
        : []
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
