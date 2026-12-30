import { Outlet } from "react-router-dom"
import { useEffect } from 'react'
import { useAppStore } from '../../stores/useAppStore'

import Header from "./Header"
import Footer from "./Footer"

export default function Layout() {

    const isDark = useAppStore((state) => state.isDark)
    
    useEffect(() => {
        document.documentElement.dataset.theme = isDark
            ? 'light'
            : 'dark'
    }, [isDark])
    
    return (
        <>
            <Header />

            <main className="mx-auto max-w-6xl px-6 py-8 pt-1 pb-2">
                <Outlet />
            </main>

            <Footer />
        </>
    )
} 
