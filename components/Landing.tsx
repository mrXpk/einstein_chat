import React from 'react';

interface LandingProps {
	onStart: () => void;
}

export const Landing: React.FC<LandingProps> = ({ onStart }) => {
	return (
		<section className="flex-1 flex items-center justify-center px-6 py-10">
			<div className="max-w-3xl mx-auto text-center animate-[fadeIn_320ms_ease-out]">
				<div className="mx-auto mb-6 w-28 h-28 rounded-full overflow-hidden ring-2 ring-white/30 shadow-md">
					{/* Placeholder portrait: simple gradient circle; replace with image if available */}
					<div className="w-full h-full" style={{ background: 'radial-gradient(60% 60% at 40% 35%, #e6e6e6, #cfcfcf 60%, #b9b9b9)' }} />
				</div>
				<h1 className="serif-elegant text-3xl md:text-4xl font-bold mb-3">Chat with Einstein</h1>
				<p className="serif-elegant text-lg md:text-xl opacity-90 mb-6">
					“Imagination is more important than knowledge.”
				</p>
				<p className="sans-modern text-sm md:text-base opacity-80 max-w-2xl mx-auto mb-8">
					Step into a cosmic salon of ideas. Ask about relativity, creativity, or the nature of reality—then enjoy a conversation with a familiar mind across space and time.
				</p>
				<button
					onClick={onStart}
					className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full send-button focus:outline-none focus:ring-2 focus:ring-blue-400"
				>
					Start Chatting
				</button>
			</div>
		</section>
	);
};

