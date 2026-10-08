import '@/styles/globals.css'

import { GeistSans } from 'geist/font/sans'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { Navbar } from '@/components/navbar'

export const metadata: Metadata = {
    title: 'Frisson',
    description:
        'Frisson is a small, independent design & development workshop. Every project is built with intention: nothing accidental, nothing generic.',
    icons: {
        icon: '/favicon.svg',
    },
}

const RootLayout = ({ children }: { children: ReactNode }) => (
    <html lang="en" className={GeistSans.variable}>
        <body>
            {children}
            <Navbar />
        </body>
    </html>
)

export default RootLayout
