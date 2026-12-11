'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

import styles from './logo-wall.module.css'

const VISIBLE = 4
const LOOP_MS = 1500
const DURATION_MS = 900

type Logo = { label: string; src: string; href?: string }

const shuffle = <T,>(list: T[]) => {
    const copy = [...list]
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        const current = copy[i]
        copy[i] = copy[j]
        copy[j] = current
    }
    return copy
}

const Tile = ({
    logo,
    leaving,
    animate,
}: {
    logo: Logo
    leaving: Logo | null
    animate: boolean
}) => {
    const mark = (
        <>
            {leaving ? (
                // biome-ignore lint/performance/noImgElement: svg wordmark, not a photo
                <img alt="" className={styles.leave} src={leaving.src} />
            ) : null}
            {/* biome-ignore lint/performance/noImgElement: svg wordmark, not a photo */}
            <img
                alt={logo.label}
                className={animate ? styles.enter : styles.logo}
                key={logo.src}
                src={logo.src}
            />
        </>
    )

    return (
        <li className={styles.tile}>
            {logo.href ? (
                <Link className={styles.hit} href={logo.href}>
                    {mark}
                </Link>
            ) : (
                <div className={styles.hit}>{mark}</div>
            )}
        </li>
    )
}

const LogoWall = ({ logos }: { logos: Logo[] }) => {
    const count = Math.min(VISIBLE, logos.length)
    const [shown, setShown] = useState(() => logos.slice(0, count))
    const [leaving, setLeaving] = useState<(Logo | null)[]>(() =>
        Array.from({ length: count }, () => null)
    )
    const [reduce, setReduce] = useState(false)
    const [active, setActive] = useState<number | null>(null)
    const rootRef = useRef<HTMLUListElement>(null)

    useEffect(() => {
        const media = window.matchMedia('(prefers-reduced-motion: reduce)')
        const sync = () => setReduce(media.matches)
        sync()
        media.addEventListener('change', sync)
        return () => media.removeEventListener('change', sync)
    }, [])

    useEffect(() => {
        if (reduce || logos.length <= count) return

        const shownNow = logos.slice(0, count)
        const pool = shuffle(logos.slice(count))
        const order = shuffle(
            Array.from({ length: count }, (_, index) => index)
        )
        let step = 0
        let hidden = document.hidden
        let onScreen = true
        const node = rootRef.current
        const observer = new IntersectionObserver(([entry]) => {
            onScreen = entry.isIntersecting
        })
        if (node) observer.observe(node)

        const onVisibility = () => {
            hidden = document.hidden
        }
        document.addEventListener('visibilitychange', onVisibility)

        const timers = new Set<number>()
        const swap = () => {
            if (hidden || !onScreen || pool.length === 0) return
            const slot = order[step % count]
            step += 1
            const incoming = pool.shift()
            if (!incoming) return
            const outgoing = shownNow[slot]
            pool.push(outgoing)
            shownNow[slot] = incoming
            setActive(slot)
            setShown(shownNow.slice())
            setLeaving((current) => {
                const next = current.slice()
                next[slot] = outgoing
                return next
            })
            const timer = window.setTimeout(() => {
                timers.delete(timer)
                setLeaving((current) => {
                    if (current[slot] !== outgoing) return current
                    const next = current.slice()
                    next[slot] = null
                    return next
                })
            }, DURATION_MS)
            timers.add(timer)
        }

        const id = window.setInterval(swap, LOOP_MS)
        return () => {
            window.clearInterval(id)
            for (const timer of timers) window.clearTimeout(timer)
            observer.disconnect()
            document.removeEventListener('visibilitychange', onVisibility)
        }
    }, [count, logos, reduce])

    const items = reduce ? logos : shown

    return (
        <ul className={styles.list} ref={rootRef}>
            {items.map((logo, index) => (
                <Tile
                    animate={!reduce && active === index}
                    key={reduce ? logo.src : index}
                    leaving={reduce ? null : (leaving[index] ?? null)}
                    logo={logo}
                />
            ))}
        </ul>
    )
}

export default LogoWall
