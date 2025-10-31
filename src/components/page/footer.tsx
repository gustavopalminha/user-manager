export default function Footer({ className = "" }: { className?: string }) {
    const currentYear = new Date().getFullYear();
    return (
        <footer className={`w-full border-t py-4 text-center text-sm text-muted-foreground ${className}`}>
            Back-Office: User Management © {currentYear}
        </footer>
    );
}