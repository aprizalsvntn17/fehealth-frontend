/**
 * ChatMessage Component
 * Displays individual chat messages (user or bot)
 */
function ChatMessage({ message }) {
    const { text, isBot, timestamp, intent, confidence } = message

    return (
        <div
            className={`flex ${isBot ? 'justify-start' : 'justify-end'} animate-fade-in`}
        >
            <div
                className={`message-bubble ${isBot ? 'message-bot' : 'message-user'} 
          ${isBot
                        ? 'bg-white/15 text-white'
                        : 'bg-gradient-to-r from-cyan-500 to-cyan-600 text-white'
                    } 
          rounded-2xl px-4 py-3 shadow-lg`}
            >
                {/* Avatar for bot */}
                {isBot && (
                    <div className="flex items-center gap-2 mb-2 pb-2 border-b border-white/10">
                        <div className="w-6 h-6 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-full flex items-center justify-center">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4 text-white"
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
                        <span className="text-xs text-cyan-300 font-medium">Health Assistant</span>
                    </div>
                )}

                {/* Message Text - with proper formatting */}
                <div className="text-sm leading-relaxed whitespace-pre-wrap">
                    {text.split('\n').map((line, index) => (
                        <p key={index} className={index > 0 ? 'mt-2' : ''}>
                            {line}
                        </p>
                    ))}
                </div>

                {/* Timestamp and metadata */}
                <div className={`flex items-center gap-2 mt-2 pt-2 border-t ${isBot ? 'border-white/10' : 'border-white/20'}`}>
                    <span className="text-xs opacity-60">{timestamp}</span>
                    {isBot && intent && intent !== 'fallback' && (
                        <span className="text-xs bg-white/10 px-2 py-0.5 rounded-full opacity-60">
                            {intent}
                        </span>
                    )}
                    {isBot && confidence && (
                        <span className={`text-xs px-2 py-0.5 rounded-full ${confidence > 0.7
                                ? 'bg-green-500/20 text-green-300'
                                : confidence > 0.4
                                    ? 'bg-yellow-500/20 text-yellow-300'
                                    : 'bg-red-500/20 text-red-300'
                            }`}>
                            {Math.round(confidence * 100)}%
                        </span>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ChatMessage
