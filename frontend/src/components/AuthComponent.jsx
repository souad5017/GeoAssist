

export default function AuthComponent({ children }) {
    return (
        <div class="bg-light-background text-light-on-surface font-body antialiased min-h-1024px flex flex-col justify-center items-center p-gutter-lg"
            data-stitch-vh="min-h-[1024px]===min-h-screen">
            <div className="min-h-screen w-full flex flex-col items-center justify-center gap-gutter-lg px-4">
                <div className="flex flex-col items-center gap-2 text-center">

                    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                        <rect width="32" height="32" rx="8" fill="#E53935"></rect>
                        <path d="M16 7C12.134 7 9 10.134 9 14C9 19.25 16 25.5 16 25.5C16 25.5 23 19.25 23 14C23 10.134 19.866 7 16 7Z" fill="#FFFFFF"></path>
                        <circle cx="16" cy="14" r="3" fill="#E53935"></circle>
                    </svg>
                    <span data-design-text-token="headline-md" className="font-headline text-headline-md text-light-on-surface">GeoAssist</span>

                    <span data-design-text-token="label-sm" className="font-label text-label-sm px-2.5 py-0.5 rounded-full bg-sidebar-bg border border-sidebar-hover text-sidebar-text">Enterprise Maintenance Portal</span>
                </div>
                <section className="bg-light-surface border border-light-border rounded-lg p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
                    <header className="flex flex-col gap-1">
                        <h1 data-design-text-token="headline-md" className="font-headline text-headline-md text-light-on-surface">Welcome back</h1>
                        <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-text-secondary">Sign in to manage sites, interventions, and sector operations.</p>
                    </header>
                    {children}
                    <footer className="pt-gutter-md border-t border-light-border text-center">
                        <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-text-secondary">
                            New to GeoAssist?
                            <a href="../auth-register/Register.html" data-design-text-token="label-lg" className="font-label text-label-lg text-orange-deep hover:underline ml-1">Create an account</a>
                        </p>
                    </footer>
                </section>
            </div>
        </div>
    )
}