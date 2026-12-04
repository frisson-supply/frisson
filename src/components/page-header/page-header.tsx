import Link from 'next/link'

import { paths } from '@/config/paths'

import styles from './page-header.module.css'

// the page name is the h1; on the homepage there's no page, so the brand is.
// with pageHref the page name links up a level instead (detail pages bring
// their own h1). onColour is for deep or bright sections, where the grey page
// name would vanish
const PageHeader = ({
    page,
    pageHref,
    onColour,
}: {
    page?: string
    pageHref?: string
    onColour?: boolean
}) => (
    <header
        className={
            onColour ? `${styles.header} ${styles['on-colour']}` : styles.header
        }
    >
        {page ? (
            <>
                <Link className={styles.brand} href={paths.home.getHref()}>
                    Frisson
                </Link>
                <span aria-hidden className={styles.separator} />
                {pageHref ? (
                    <Link className={styles.page} href={pageHref}>
                        {page}
                    </Link>
                ) : (
                    <h1 className={styles.page}>{page}</h1>
                )}
            </>
        ) : (
            <h1 className={styles.brand}>Frisson</h1>
        )}
    </header>
)

export default PageHeader
