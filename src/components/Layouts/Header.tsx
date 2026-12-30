import { NavLink } from "react-router-dom";
import { CodeIcon, MoonIcon, SunIcon } from '../icons/iconsHeader'
import { useAppStore } from "../../stores/useAppStore"

const navigation = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Resume', path: '/resume' },
    { name: 'Projects', path: '/projects' },
]

export default function Header() {

    const isDark = useAppStore((state) => state.isDark)
    const toggleTheme = useAppStore((state) => state.toggleTheme)


    return (
        <header className="mx-auto max-w-6xl px-6 py-5 sm:py-8">
            <div className="mx-auto container border-b border-line pb-2 sm:px-6 sm:py-7">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <CodeIcon className="size-8 text-primary" />

                    <nav
                        aria-label="Navegación principal"
                        className="order-last flex w-full flex-wrap items-center justify-between gap-x-2 text-sm sm:order-none sm:ml-auto sm:w-auto sm:gap-3 sm:text-base"
                    >
                        {navigation.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) =>
                                    `inline-flex min-h-11 items-center hover:text-primary sm:min-h-0 ${isActive ? 'font-semibold text-primary' : 'text-muted'}`
                                }
                            >
                                {item.name}
                            </NavLink>
                        ))}
                    </nav>

                    <button
                        type="button"
                        onClick={toggleTheme}
                        className="flex size-11 cursor-pointer items-center justify-center text-muted transition-colors hover:text-primary sm:size-6"
                        aria-label={isDark ? 'Activar modo claro' : 'Activar modo oscuro'}
                    >
                        {isDark ? (
                            <SunIcon className="size-6" />
                        ) : (
                            <MoonIcon className="size-6" />
                        )}
                    </button>
                </div>
            </div>
        </header >
    )
}
