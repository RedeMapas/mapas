import { UserCircleIcon } from '@heroicons/react/24/outline';

interface NavbarProps {
    siteName?: string;
    phpUrl?: string;
}

export default function Navbar({ siteName = 'Rede Mapas', phpUrl = '' }: NavbarProps) {
    return (
        <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between h-14">
                <a href="/" className="text-xl font-bold text-[#0056c8] no-underline">
                    {siteName}
                </a>
                <nav className="flex items-center gap-2">
                    <a
                        href="/entidades"
                        className="text-sm font-semibold text-[#0056c8] hover:text-[#004aa0] px-3 py-1.5 rounded-md hover:bg-[#0056c8]/5"
                    >
                        Explorar
                    </a>
                    <a
                        href="/meu-painel"
                        className="text-sm font-semibold text-gray-600 hover:text-gray-900 px-3 py-1.5 rounded-md hover:bg-gray-100"
                    >
                        Meu painel
                    </a>
                    <a
                        href="/auth/login"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold bg-[#0056c8] text-white px-4 py-1.5 rounded-md hover:bg-[#004aa0]"
                    >
                        <UserCircleIcon className="w-4 h-4" />
                        Entrar
                    </a>
                    {phpUrl && (
                        <a
                            href={phpUrl}
                            className="text-sm text-gray-500 hover:text-gray-700 px-3 py-1.5"
                        >
                            Portal ↗
                        </a>
                    )}
                </nav>
            </div>
        </header>
    );
}
