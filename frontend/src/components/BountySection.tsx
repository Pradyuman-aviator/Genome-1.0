'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface BountySectionProps {
    wallet: string | null;
}

interface Bounty {
    id: string;
    title: string;
    description: string;
    reward: number;
    maxResponses: number;
    responseCount: number;
    category: string;
    expiresIn: string;
    icon: string;
}

const demoBounties: Bounty[] = [
    {
        id: 'bounty_001',
        title: 'Blue Eye Gene Study',
        description: 'Looking for individuals with the rs12913832 GG variant',
        reward: 0.05,
        maxResponses: 100,
        responseCount: 23,
        category: 'Traits',
        expiresIn: '7 days',
        icon: '👁️',
    },
    {
        id: 'bounty_002',
        title: 'Lactose Intolerance Research',
        description: 'Studying lactose intolerance gene prevalence',
        reward: 0.03,
        maxResponses: 200,
        responseCount: 87,
        category: 'Health',
        expiresIn: '14 days',
        icon: '🥛',
    },
    {
        id: 'bounty_003',
        title: 'Athletic Performance Study',
        description: 'Researching ACTN3 gene for sports genetics',
        reward: 0.08,
        maxResponses: 50,
        responseCount: 12,
        category: 'Fitness',
        expiresIn: '30 days',
        icon: '💪',
    },
    {
        id: 'bounty_004',
        title: 'Caffeine Metabolism Study',
        description: 'How genetics affect caffeine processing',
        reward: 0.04,
        maxResponses: 150,
        responseCount: 45,
        category: 'Health',
        expiresIn: '10 days',
        icon: '☕',
    },
];

export default function BountySection({ wallet }: BountySectionProps) {
    const [bounties, setBounties] = useState<Bounty[]>(demoBounties);
    const [selectedBounty, setSelectedBounty] = useState<Bounty | null>(null);
    const [isChecking, setIsChecking] = useState(false);
    const [matchResult, setMatchResult] = useState<boolean | null>(null);
    const [earnings, setEarnings] = useState(0);
    const [filter, setFilter] = useState<string>('all');

    const categories = ['all', 'Traits', 'Health', 'Fitness'];

    const filteredBounties = filter === 'all'
        ? bounties
        : bounties.filter(b => b.category === filter);

    const handleCheckMatch = async (bounty: Bounty) => {
        setSelectedBounty(bounty);
        setIsChecking(true);
        setMatchResult(null);

        await new Promise(resolve => setTimeout(resolve, 2000));

        // Randomly determine match for demo
        const matches = Math.random() > 0.3;
        setMatchResult(matches);
        setIsChecking(false);
    };

    const handleRespond = async () => {
        if (!selectedBounty || !matchResult) return;

        setIsChecking(true);
        await new Promise(resolve => setTimeout(resolve, 1500));

        setEarnings(prev => prev + selectedBounty.reward);

        // Update bounty count
        setBounties(prev => prev.map(b =>
            b.id === selectedBounty.id
                ? { ...b, responseCount: b.responseCount + 1 }
                : b
        ));

        setSelectedBounty(null);
        setMatchResult(null);
        setIsChecking(false);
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
                        Research <span className="gradient-text">Bounties</span>
                    </h1>
                    <p className="text-gray-400 max-w-xl mx-auto">
                        Researchers post bounties for specific genetic queries. Match their criteria and
                        earn crypto—your raw DNA is never exposed.
                    </p>
                </motion.div>

                {/* Stats Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass rounded-xl p-6 mb-8"
                >
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        <div>
                            <div className="text-3xl font-bold gradient-text">{bounties.length}</div>
                            <div className="text-sm text-gray-400">Active Bounties</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-green-400">
                                {bounties.reduce((sum, b) => sum + (b.maxResponses - b.responseCount) * b.reward, 0).toFixed(2)} MATIC
                            </div>
                            <div className="text-sm text-gray-400">Available Rewards</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-purple-400">
                                {bounties.reduce((sum, b) => sum + b.responseCount, 0)}
                            </div>
                            <div className="text-sm text-gray-400">Total Responses</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-yellow-400">{earnings.toFixed(2)} MATIC</div>
                            <div className="text-sm text-gray-400">Your Earnings</div>
                        </div>
                    </div>
                </motion.div>

                {/* Category Filter */}
                <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                    {categories.map((cat) => (
                        <motion.button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${filter === cat
                                    ? 'bg-gradient-helix text-white'
                                    : 'glass text-gray-400 hover:text-white'
                                }`}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {cat === 'all' ? 'All Categories' : cat}
                        </motion.button>
                    ))}
                </div>

                {/* Bounty Grid */}
                <div className="grid md:grid-cols-2 gap-6">
                    {filteredBounties.map((bounty, index) => (
                        <motion.div
                            key={bounty.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="glass rounded-xl p-6 card-hover"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-helix flex items-center justify-center text-2xl">
                                        {bounty.icon}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold">{bounty.title}</h3>
                                        <span className="text-xs px-2 py-1 rounded-full bg-white/10 text-gray-400">
                                            {bounty.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-lg font-bold text-green-400">{bounty.reward} MATIC</div>
                                    <div className="text-xs text-gray-500">per response</div>
                                </div>
                            </div>

                            <p className="text-sm text-gray-400 mb-4">{bounty.description}</p>

                            <div className="flex items-center justify-between mb-4">
                                <div className="text-xs text-gray-500">
                                    <span className="text-white font-medium">{bounty.responseCount}</span>/{bounty.maxResponses} responses
                                </div>
                                <div className="text-xs text-gray-500">
                                    Expires: {bounty.expiresIn}
                                </div>
                            </div>

                            <div className="w-full bg-gray-700 rounded-full h-1.5 mb-4">
                                <div
                                    className="bg-gradient-helix h-1.5 rounded-full transition-all"
                                    style={{ width: `${(bounty.responseCount / bounty.maxResponses) * 100}%` }}
                                />
                            </div>

                            <motion.button
                                onClick={() => handleCheckMatch(bounty)}
                                disabled={isChecking}
                                className="w-full py-3 glass rounded-lg font-medium hover:bg-white/10 transition-colors disabled:opacity-50"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Check If You Match
                            </motion.button>
                        </motion.div>
                    ))}
                </div>

                {/* Match Result Modal */}
                {selectedBounty && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
                        onClick={() => !isChecking && setSelectedBounty(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="glass rounded-2xl p-8 max-w-md w-full"
                            onClick={e => e.stopPropagation()}
                        >
                            {isChecking && (
                                <div className="text-center py-8">
                                    <div className="text-5xl animate-spin mb-4">🧬</div>
                                    <h3 className="text-xl font-semibold mb-2">Checking Your Genome...</h3>
                                    <p className="text-gray-400">Running analysis with ZK proofs</p>
                                </div>
                            )}

                            {!isChecking && matchResult === true && (
                                <div className="text-center">
                                    <div className="text-6xl mb-4">🎉</div>
                                    <h3 className="text-2xl font-bold gradient-text mb-2">You Match!</h3>
                                    <p className="text-gray-400 mb-6">
                                        You qualify for this bounty. Submit your response to earn{' '}
                                        <span className="text-green-400 font-bold">{selectedBounty.reward} MATIC</span>
                                    </p>
                                    <motion.button
                                        onClick={handleRespond}
                                        className="w-full py-4 bg-gradient-helix rounded-xl font-semibold glow-button"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        💰 Claim Reward
                                    </motion.button>
                                </div>
                            )}

                            {!isChecking && matchResult === false && (
                                <div className="text-center">
                                    <div className="text-6xl mb-4">😔</div>
                                    <h3 className="text-2xl font-semibold mb-2">No Match</h3>
                                    <p className="text-gray-400 mb-6">
                                        Your genome doesn't match this bounty's criteria. Try other bounties!
                                    </p>
                                    <motion.button
                                        onClick={() => setSelectedBounty(null)}
                                        className="w-full py-4 glass rounded-xl font-semibold"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        Browse More Bounties
                                    </motion.button>
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </div>
        </section>
    );
}
