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
        <header className="mx-auto max-w-6xl px-6 py-8">
            <div className="mx-auto container px-6 py-7 border-b border-line">
                <div className="flex justify-between items-center">
                    <CodeIcon className="size-8 text-primary" />

                    <div className="flex items-center gap-3 ">
                        <nav className="  hidden items-center gap-3 sm:flex">
                            {navigation.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    className={({ isActive }) =>
                                        isActive
                                            ? 'font-semibold text-primary'
                                            : 'text-muted'
                                    }>
                                    {item.name}
                                </NavLink>
                            ))}
                            <button
                                type="button"
                                onClick={toggleTheme}
                                className="cursor-pointer text-muted transition-colors hover:text-primary"
                                aria-label={isDark ? 'Activar modo claro' : 'Activar modo oscuro'}
                            >
                                {isDark ? (
                                    <SunIcon className="size-6" />
                                ) : (
                                    <MoonIcon className="size-6" />
                                )}
                            </button>
                        </nav>
                    </div>
                </div>
            </div>
        </header >
    )
}