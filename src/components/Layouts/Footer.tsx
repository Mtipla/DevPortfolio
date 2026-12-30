import { socialLinks } from "../../data/portfolio";

const currentYear = new Date().getFullYear()

export default function Footer() {

    return (
        <footer className="mx-auto max-w-6xl px-6 py-13">
            <div className="mx-auto container ">
                <div className="flex justify-between items-center px-6 py-7 border-b border-t border-line">
                    <div className='flex flex-col '>
                        <span className="text-xl font-semibold">
                            Diego Plaza
                        </span>
                        <span className='font-semibold text-muted'>
                            Ingeniero Informático
                        </span>
                    </div>

                    <nav className="hidden items-center gap-3 sm:flex">
                        {socialLinks.map(({ name, icon: Icon }) => (
                            <Icon
                                key={name}
                                className="size-7 text-muted"
                            />
                        ))}
                    </nav>

                </div>
                <div className='flex justify-between items-center px-6 pt-4'>
                    <span className='font-semibold text-muted'>
                        © {currentYear} Diego Plaza
                    </span>
                    <span className='font-semibold text-muted'>
                        Desarrollado con React y TypeScript
                    </span>
                </div>
            </div>
        </footer >
    )
}