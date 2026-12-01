'use client'
import Logo from '@/components/Logo'
import { PressButton } from '@/components/ui/press-button'
import { useUserProfile } from '@/hooks/useUserProfile'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export function MarketingHeader() {
    const { data: user } = useUserProfile()
    const [open, setOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    // lock body scroll while the mobile menu is open
    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : ''
        return () => {
            document.body.style.overflow = ''
        }
    }, [open])

    return (
        <header
            className={cn(
                'sticky top-0 z-50 border-b transition-all',
                scrolled
                    ? 'border-line bg-background/80 shadow-[0_8px_30px_-12px_rgba(27,8,81,0.2)] backdrop-blur-md'
                    : 'border-transparent bg-background/40 backdrop-blur-sm',
            )}
        >
            <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-18 lg:px-10">
                {/* Brand */}
                <div className="flex items-center gap-2.5 sm:gap-3 pt-2 md:pt-3" onClick={() => setOpen(false)}>
                    <Logo />
                    <div>
                        <div className="font-kobita text-2xl leading-none text-primary sm:text-[28px] dark:text-brand">
                            অনুশীলন
                        </div>
                        <div className="mt-1 hidden text-[11px] tracking-wide text-muted-foreground min-[380px]:block">
                            সফলতার নির্ভরযোগ্য সূত্র
                        </div>
                    </div>
                </div>
                {/* Right actions */}
                <div className="flex items-center gap-2 sm:gap-3">
                    <PressButton variant="primary" className="px-5">
                        <Link href="/dashboard">{user ? "ড্যাশবোর্ড" : "লগ ইন"}</Link>
                    </PressButton>
                </div>
            </nav>
        </header>
    )
}