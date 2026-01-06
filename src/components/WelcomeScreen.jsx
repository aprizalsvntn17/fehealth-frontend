/**
 * WelcomeScreen Component
 * Initial screen with quick action buttons
 */
function WelcomeScreen({ onQuickAction }) {
    const quickActions = [
        { text: 'Saya sakit kepala', icon: '🤕', color: 'from-red-400 to-red-500' },
        { text: 'Saya demam', icon: '🤒', color: 'from-orange-400 to-orange-500' },
        { text: 'Saya batuk pilek', icon: '🤧', color: 'from-yellow-400 to-yellow-500' },
        { text: 'Sakit perut', icon: '😣', color: 'from-green-400 to-green-500' },
        { text: 'Info obat', icon: '💊', color: 'from-blue-400 to-blue-500' },
        { text: 'Bantuan', icon: '❓', color: 'from-purple-400 to-purple-500' },
    ]

    return (
        <div className="flex flex-col items-center justify-center h-full py-8 animate-fade-in">
            {/* Welcome Icon */}
            <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 via-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-2xl mb-6 animate-pulse-glow">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-14 w-14 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                    />
                </svg>
            </div>

            {/* Welcome Text */}
            <h2 className="text-2xl font-bold text-white mb-2">
                Selamat Datang! 👋
            </h2>
            <p className="text-white/60 text-center max-w-md mb-8">
                Saya adalah asisten kesehatan virtual yang siap membantu Anda dengan informasi
                seputar gejala, penanganan, dan obat-obatan.
            </p>

            {/* Disclaimer */}
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 mb-8 max-w-md">
                <div className="flex items-start gap-3">
                    <span className="text-xl">⚠️</span>
                    <p className="text-amber-200/80 text-sm">
                        <strong>Perhatian:</strong> Chatbot ini hanya memberikan informasi edukasi.
                        Untuk diagnosis dan pengobatan, selalu konsultasi dengan dokter.
                    </p>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="w-full max-w-lg">
                <p className="text-white/40 text-sm text-center mb-4">
                    Atau pilih keluhan umum:
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {quickActions.map((action) => (
                        <button
                            key={action.text}
                            onClick={() => onQuickAction(action.text)}
                            className={`bg-gradient-to-r ${action.color} bg-opacity-20 
                hover:bg-opacity-30 text-white rounded-xl px-4 py-3
                border border-white/10 hover:border-white/20
                transition-all duration-300 hover:scale-105 hover:shadow-lg
                flex items-center justify-center gap-2 text-sm font-medium`}
                        >
                            <span>{action.icon}</span>
                            <span>{action.text}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Features */}
            <div className="mt-8 flex flex-wrap justify-center gap-4 text-white/40 text-xs">
                <div className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>45+ Topik Kesehatan</span>
                </div>
                <div className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Bahasa Indonesia</span>
                </div>
                <div className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>24/7 Tersedia</span>
                </div>
            </div>
        </div>
    )
}

export default WelcomeScreen
