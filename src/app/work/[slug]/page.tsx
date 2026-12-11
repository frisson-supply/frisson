import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { CSSProperties } from 'react'

import { Footer } from '@/components/footer'
import { PageHeader } from '@/components/page-header'
import { paths } from '@/config/paths'
import { type CaseDraft, caseDrafts, cases } from '@/content/placeholder'

import styles from './page.module.css'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export const generateStaticParams = () =>
    [...cases, ...caseDrafts].map(({ slug }) => ({ slug }))

export const generateMetadata = async ({
    params,
}: Props): Promise<Metadata> => {
    const { slug } = await params
    const project = [...cases, ...caseDrafts].find((c) => c.slug === slug)

    return { title: `${project?.label ?? 'Work'} · Frisson` }
}

const nextProject = (slug: string) => {
    const caseIndex = cases.findIndex((item) => item.slug === slug)
    if (caseIndex !== -1) return cases[(caseIndex + 1) % cases.length]

    const draftIndex = caseDrafts.findIndex((item) => item.slug === slug)
    return caseDrafts[draftIndex + 1] ?? cases[0]
}

const NextProject = ({ slug }: { slug: string }) => {
    const next = nextProject(slug)

    return (
        <section className={`${styles.section} ${styles.next}`}>
            <div className={styles['next-text']}>
                <div className={styles['next-title']}>
                    <h2 className={styles.small}>Next project</h2>
                    <p className={styles.display}>{next.label}</p>
                    <p className={`${styles.lede} ${styles.muted}`}>
                        {next.description}
                    </p>
                </div>
                <div className={styles.links}>
                    <Link
                        className={styles.link}
                        href={paths.workDetail.getHref(next.slug)}
                    >
                        View the case
                    </Link>
                    <Link className={styles.link} href={paths.work.getHref()}>
                        All work
                    </Link>
                </div>
            </div>
            <div className={`${styles.image} ${styles['next-image']}`} />
        </section>
    )
}

const DraftCase = ({ draft }: { draft: CaseDraft }) => (
    <>
        <main
            className={styles.case}
            style={{ '--case-colour': draft.colour } as CSSProperties}
        >
            <section className={styles.hero}>
                <PageHeader
                    onColour
                    page="Work"
                    pageHref={paths.work.getHref()}
                />
                <h1
                    className={
                        draft.label.length >= 8
                            ? `${styles.title} ${styles['title-long']}`
                            : styles.title
                    }
                >
                    {draft.label}
                </h1>
                <p className={`${styles.large} ${styles.summary}`}>
                    {draft.description}
                </p>
                <div
                    className={`${styles.image} ${styles['hero-image']} ${styles['hero-mark']}`}
                >
                    {draft.logo ? (
                        // biome-ignore lint/performance/noImgElement: svg wordmark, not a photo
                        <img alt="" src={draft.logo} />
                    ) : null}
                </div>
                <dl className={styles.facts}>
                    <div className={styles.fact}>
                        <dt>Client</dt>
                        <dd>{draft.label}</dd>
                    </div>
                    <div className={styles.fact}>
                        <dt>Status</dt>
                        <dd>Draft</dd>
                    </div>
                </dl>
            </section>
            <NextProject slug={draft.slug} />
        </main>
        <Footer />
    </>
)

// ponytail: grey blocks until cases have images
const Figure = ({ caption, shape }: { caption: string; shape: string }) => (
    <figure className={styles.figure}>
        <div className={`${styles.image} ${styles[shape]}`} />
        <figcaption className={styles.caption}>{caption}</figcaption>
    </figure>
)

const CasePage = async ({ params }: Props) => {
    const { slug } = await params
    const draft = caseDrafts.find((item) => item.slug === slug)
    if (draft) return <DraftCase draft={draft} />

    const index = cases.findIndex((c) => c.slug === slug)
    if (index === -1) notFound()

    const project = cases[index]

    return (
        <>
            <main
                className={styles.case}
                style={{ '--case-colour': project.colour } as CSSProperties}
            >
                <section className={styles.hero}>
                    <PageHeader
                        onColour
                        page="Work"
                        pageHref={paths.work.getHref()}
                    />
                    <h1 className={styles.title}>{project.label}</h1>
                    <p className={`${styles.large} ${styles.summary}`}>
                        {project.lede}
                    </p>
                    <div
                        className={`${styles.image} ${styles['hero-image']}`}
                    />
                    <dl className={styles.facts}>
                        {project.facts.map(([term, value]) => (
                            <div className={styles.fact} key={term}>
                                <dt>{term}</dt>
                                <dd>{value}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <section className={`${styles.section} ${styles.brief}`}>
                    <h2 className={styles.label}>The brief</h2>
                    <p className={styles.statement}>
                        {project.brief.statement}
                    </p>
                    <div className={styles.columns}>
                        {project.brief.body.map((text) => (
                            <p key={text}>{text}</p>
                        ))}
                    </div>
                </section>

                <section className={styles.gallery}>
                    <Figure caption={project.gallery[0]} shape="tall" />
                    <div className={styles.stack}>
                        <Figure caption={project.gallery[1]} shape="wide" />
                        <Figure caption={project.gallery[2]} shape="wide" />
                    </div>
                </section>

                <section className={`${styles.section} ${styles.approach}`}>
                    <div className={styles['approach-text']}>
                        <div className={styles.intro}>
                            <h2 className={styles.label}>The approach</h2>
                            <p className={styles.large}>
                                {project.approach.statement}
                            </p>
                        </div>
                        <p className={`${styles.lede} ${styles.quote}`}>
                            {project.approach.quote}
                        </p>
                    </div>
                    <div
                        className={`${styles.image} ${styles['approach-image']}`}
                    />
                    <ol className={styles.principles}>
                        {project.principles.map(({ title, body }, i) => (
                            <li className={styles.principle} key={title}>
                                <span
                                    aria-hidden
                                    className={`${styles.large} ${styles.number}`}
                                >
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                <div>
                                    <h3 className={styles.heading}>{title}</h3>
                                    <p className={styles.muted}>{body}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </section>

                <figure className={styles.detail}>
                    <div className={`${styles.image} ${styles.cinema}`} />
                    <figcaption className={styles.caption}>
                        {project.detail}
                    </figcaption>
                </figure>

                <figure className={styles.words}>
                    <blockquote className={styles.display}>
                        <p>{project.quote.text}</p>
                    </blockquote>
                    <figcaption>{project.quote.by}</figcaption>
                </figure>

                <section className={`${styles.section} ${styles.result}`}>
                    <div className={styles.intro}>
                        <h2 className={styles.label}>The result</h2>
                        <p className={`${styles.large} ${styles.narrow}`}>
                            {project.result.statement}
                        </p>
                    </div>
                    <ul className={styles.stats}>
                        {project.result.stats.map(({ value, label }) => (
                            <li className={styles.stat} key={label}>
                                <span className={styles.display}>{value}</span>{' '}
                                <span className={styles.muted}>{label}</span>
                            </li>
                        ))}
                    </ul>
                    {project.href && (
                        <a
                            className={styles.link}
                            href={project.href}
                            rel="noopener noreferrer"
                            target="_blank"
                        >
                            Visit the site
                        </a>
                    )}
                </section>

                <NextProject slug={project.slug} />
            </main>
            <Footer />
        </>
    )
}

export default CasePage
