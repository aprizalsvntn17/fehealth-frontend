/**
 * Header Component
 * Top navigation bar with logo and title
 */
function Header() {
    return (
        <header className="mb-4">
            <div className="flex items-center justify-center gap-4 py-4">
                {/* Logo Icon */}
                <div className="relative">
                    <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg animate-pulse-glow">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-8 w-8 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                            />
                        </svg>
                    </div>
                    {/* Status indicator */}
                    <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-slate-900"></span>
                </div>

                {/* Title */}
                <div>
                    <h1 className="text-2xl font-bold gradient-text">
                        Health Assistant
                    </h1>
                    <p className="text-white/60 text-sm">
                        Layanan Edukasi Kesehatan 24/7
                    </p>
                </div>
            </div>
        </header>
    )
}

export default Header
