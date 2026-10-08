import type { Metadata } from 'next'

import styles from '@/app/page.module.css'
import { Container } from '@/components/container'
import { List } from '@/components/list'
import { posts } from '@/content/placeholder'

export const metadata: Metadata = { title: 'Blog · Frisson' }

const BlogPage = () => (
    <main>
        <Container>
            <section className={styles.intro}>
                <h1 className={styles.title}>Blog</h1>
                <p className={styles.lead}>
                    Longer pieces on design, development and motion: how we
                    work, and why.
                </p>
                <List items={posts} />
            </section>
        </Container>
    </main>
)

export default BlogPage
