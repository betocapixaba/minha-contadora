export default function VoiceButton({ isListening, isProcessing, onClick, disabled }) {
  const label = isProcessing ? 'Pensando...' : isListening ? 'Ouvindo...' : 'Toque e fale'

  return (
    <div className="flex flex-col items-center gap-3">
      <button
        onClick={onClick}
        disabled={disabled || isProcessing}
        aria-label={label}
        className={`relative flex h-24 w-24 items-center justify-center rounded-full transition-all duration-300
          ${isListening ? 'bg-coral-500 scale-105' : 'bg-gradient-to-br from-violet-500 to-violet-700'}
          shadow-glow disabled:opacity-50 active:scale-95`}
      >
        {isListening && (
          <>
            <span className="absolute inset-0 rounded-full bg-coral-500/60 animate-pulseRing" />
            <span className="absolute inset-0 rounded-full bg-coral-500/60 animate-pulseRing [animation-delay:0.4s]" />
          </>
        )}
        {isProcessing ? (
          <svg className="h-9 w-9 animate-spin text-white" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
          </svg>
        ) : (
          <svg className="h-9 w-9 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 15a3 3 0 003-3V6a3 3 0 10-6 0v6a3 3 0 003 3z" />
            <path d="M19 11a7 7 0 01-14 0M12 19v3" strokeLinecap="round" />
          </svg>
        )}
      </button>
      <span className="text-sm font-medium text-white/70">{label}</span>
    </div>
  )
}
