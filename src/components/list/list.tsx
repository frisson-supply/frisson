import type { Entry } from '@/content/placeholder'

import styles from './list.module.css'

const List = ({ items }: { items: Entry[] }) => (
    <ul className={styles.list}>
        {items.map(({ label, href, description }) => (
            <li key={label} className={styles.item}>
                <span>
                    {href ? (
                        <a
                            className={styles.link}
                            href={href}
                            rel="noopener noreferrer"
                            target="_blank"
                        >
                            {label}
                        </a>
                    ) : (
                        label
                    )}
                </span>
                <span className={styles.desc}>{description}</span>
            </li>
        ))}
    </ul>
)

export default List
