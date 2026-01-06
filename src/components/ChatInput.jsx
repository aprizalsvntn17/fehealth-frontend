import { useState } from 'react'

/**
 * ChatInput Component
 * Input field for user messages with send button
 */
function ChatInput({ onSend, disabled }) {
    const [message, setMessage] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (message.trim() && !disabled) {
            onSend(message)
            setMessage('')
        }
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSubmit(e)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="p-4 border-t border-white/10">
            <div className="flex gap-3">
                {/* Input Field */}
                <div className="flex-1 relative">
                    <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Ketik keluhan atau pertanyaan kesehatan Anda..."
                        disabled={disabled}
                        className="w-full bg-white/10 text-white placeholder-white/40 rounded-xl px-4 py-3 pr-12
              border border-white/20 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20
              outline-none transition-all duration-300 disabled:opacity-50"
                    />
                    {/* Character count */}
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-white/30">
                        {message.length}/1000
                    </span>
                </div>

                {/* Send Button */}
                <button
                    type="submit"
                    disabled={disabled || !message.trim()}
                    className="bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500
            text-white rounded-xl px-6 py-3 font-medium
            disabled:opacity-50 disabled:cursor-not-allowed
            transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/30
            flex items-center gap-2"
                >
                    <span>Kirim</span>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                        />
                    </svg>
                </button>
            </div>

            {/* Helper text */}
            <p className="text-xs text-white/40 mt-2 text-center">
                Tekan Enter untuk mengirim • Shift + Enter untuk baris baru
            </p>
        </form>
    )
}

export default ChatInput
