'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface QuerySectionProps {
    wallet: string | null;
}

const availableTraits = [
    { id: 'eye_color', name: 'Eye Color', icon: '👁️', description: 'Predict your likely eye color' },
    { id: 'lactose_tolerance', name: 'Lactose Tolerance', icon: '🥛', description: 'Can you digest dairy?' },
    { id: 'muscle_type', name: 'Muscle Type', icon: '💪', description: 'Power vs endurance tendency' },
    { id: 'caffeine_metabolism', name: 'Caffeine', icon: '☕', description: 'Fast or slow metabolizer' },
    { id: 'bitter_taste', name: 'Bitter Taste', icon: '🥬', description: 'Are you a supertaster?' },
    { id: 'cilantro_taste', name: 'Cilantro', icon: '🌿', description: 'Soapy or delicious?' },
];

const demoResults: Record<string, any> = {
    eye_color: { prediction: 'Blue Eyes', confidence: 85, emoji: '🔵' },
    lactose_tolerance: { prediction: 'Likely Tolerant', confidence: 72, emoji: '✅' },
    muscle_type: { prediction: 'Power Athlete', confidence: 90, emoji: '⚡' },
    caffeine_metabolism: { prediction: 'Fast Metabolizer', confidence: 78, emoji: '🚀' },
    bitter_taste: { prediction: 'Supertaster', confidence: 65, emoji: '👅' },
    cilantro_taste: { prediction: 'Tastes Great!', confidence: 80, emoji: '😋' },
};

export default function QuerySection({ wallet }: QuerySectionProps) {
    const [selectedTrait, setSelectedTrait] = useState<string | null>(null);
    const [isQuerying, setIsQuerying] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [queryHistory, setQueryHistory] = useState<any[]>([]);

    const handleQuery = async (traitId: string) => {
        setSelectedTrait(traitId);
        setIsQuerying(true);
        setResult(null);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        const queryResult = {
            ...demoResults[traitId],
            trait: traitId,
            timestamp: new Date().toLocaleTimeString(),
            proof: '0x' + Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
        };

        setResult(queryResult);
        setQueryHistory(prev => [queryResult, ...prev.slice(0, 4)]);
        setIsQuerying(false);
    };

    return (
        <section className="min-h-screen pt-24 px-6 pb-12">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl font-bold mb-4">
                        Query Your <span className="gradient-text">Genome</span>
                    </h1>
                    <p className="text-gray-400 max-w-xl mx-auto">
                        Discover insights about your genetic traits. Your raw DNA is never revealed—only
                        the prediction and a zero-knowledge proof.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Trait Selection */}
                    <div className="lg:col-span-2">
                        <h3 className="text-lg font-semibold mb-4">Select a Trait</h3>
                        <div className="grid sm:grid-cols-2 gap-4">
                            {availableTraits.map((trait, index) => (
                                <motion.button
                                    key={trait.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    onClick={() => handleQuery(trait.id)}
                                    disabled={isQuerying}
                                    className={`glass rounded-xl p-5 text-left transition-all card-hover ${selectedTrait === trait.id ? 'ring-2 ring-purple-500' : ''
                                        } ${isQuerying && selectedTrait === trait.id ? 'animate-pulse' : ''}`}
                                >
                                    <div className="text-3xl mb-2">{trait.icon}</div>
                                    <h4 className="font-semibold mb-1">{trait.name}</h4>
                                    <p className="text-sm text-gray-400">{trait.description}</p>
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    {/* Results Panel */}
                    <div className="space-y-6">
                        {/* Current Result */}
                        <div className="glass rounded-xl p-6">
                            <h3 className="text-lg font-semibold mb-4">Result</h3>

                            {isQuerying && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="text-center py-8"
                                >
                                    <div className="text-4xl animate-spin mb-4">🧬</div>
                                    <p className="text-gray-400">Analyzing...</p>
                                </motion.div>
                            )}

                            {!isQuerying && result && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                >
                                    <div className="text-center mb-6">
                                        <div className="text-5xl mb-3">{result.emoji}</div>
                                        <h4 className="text-2xl font-bold gradient-text">{result.prediction}</h4>
                                        <p className="text-gray-400">{result.confidence}% confidence</p>
                                    </div>

                                    <div className="w-full bg-gray-700 rounded-full h-2 mb-4">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${result.confidence}%` }}
                                            className="bg-gradient-helix h-2 rounded-full"
                                        />
                                    </div>

                                    <div className="glass rounded-lg p-3">
                                        <p className="text-xs text-gray-400 mb-1">ZK Proof</p>
                                        <p className="font-mono text-xs truncate">{result.proof}</p>
                                    </div>
                                </motion.div>
                            )}

                            {!isQuerying && !result && (
                                <div className="text-center py-8 text-gray-500">
                                    <div className="text-4xl mb-4">🔍</div>
                                    <p>Select a trait to query</p>
                                </div>
                            )}
                        </div>

                        {/* Query History */}
                        {queryHistory.length > 0 && (
                            <div className="glass rounded-xl p-6">
                                <h3 className="text-sm font-semibold text-gray-400 mb-4">Recent Queries</h3>
                                <div className="space-y-3">
                                    {queryHistory.map((q, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.1 }}
                                            className="flex items-center gap-3 text-sm"
                                        >
                                            <span className="text-xl">{q.emoji}</span>
                                            <div className="flex-1">
                                                <p className="font-medium">{q.prediction}</p>
                                                <p className="text-xs text-gray-500">{q.timestamp}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Demo notice */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-12 glass rounded-xl p-4 text-center"
                >
                    <p className="text-sm text-gray-400">
                        🔬 <strong>Demo Mode:</strong> Results shown are from sample data.
                        Mint your own genome to see your real traits!
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
