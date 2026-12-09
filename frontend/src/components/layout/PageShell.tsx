import Navbar from './Navbar';

interface PageShellProps {
    children: React.ReactNode;
    siteName?: string;
    phpUrl?: string;
}

export default function PageShell({ children, siteName, phpUrl }: PageShellProps) {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar siteName={siteName} phpUrl={phpUrl} />
            {children}
        </div>
    );
}
