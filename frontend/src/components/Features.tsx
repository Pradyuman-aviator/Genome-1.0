'use client';

import { motion } from 'framer-motion';

const features = [
    {
        icon: '🔐',
        title: 'Encrypted Storage',
        description: 'Your genetic data is encrypted with AES-256 using your wallet signature. Only you can decrypt it.',
        color: 'from-blue-500 to-cyan-500',
    },
    {
        icon: '🎨',
        title: 'NFT Ownership',
        description: 'Mint your genome as an ERC-721 NFT on Polygon. True ownership of your genetic data.',
        color: 'from-purple-500 to-pink-500',
    },
    {
        icon: '🤖',
        title: 'AI Analysis',
        description: 'Our AI agent answers queries about your DNA without ever exposing the raw sequence.',
        color: 'from-orange-500 to-red-500',
    },
    {
        icon: '💰',
        title: 'Earn Rewards',
        description: 'Respond to research bounties and earn crypto. Researchers pay for insights, not data.',
        color: 'from-green-500 to-emerald-500',
    },
    {
        icon: '🔬',
        title: 'ZK Proofs',
        description: 'Zero-knowledge proofs ensure researchers get verified answers without seeing your genome.',
        color: 'from-indigo-500 to-purple-500',
    },
    {
        icon: '⚡',
        title: 'Low Cost',
        description: 'Built on Polygon for near-zero gas fees. Science should be accessible to everyone.',
        color: 'from-yellow-500 to-orange-500',
    },
];

export default function Features() {
    return (
        <section id="features" className="py-24 px-6">
            <div className="container mx-auto">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4">
                        How <span className="gradient-text">HelixVault</span> Works
                    </h2>
                    <p className="text-gray-400 max-w-xl mx-auto">
                        A new paradigm for genetic data ownership. Privacy-first, decentralized, and financially rewarding.
                    </p>
                </motion.div>

                {/* Feature grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass rounded-2xl p-6 card-hover"
                        >
                            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-2xl mb-4`}>
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                            <p className="text-gray-400 text-sm">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Process flow */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-24"
                >
                    <h3 className="text-2xl font-bold text-center mb-12">The Process</h3>
                    <div className="flex flex-wrap justify-center gap-4">
                        {[
                            { step: 1, title: 'Upload', icon: '📤' },
                            { step: 2, title: 'Encrypt', icon: '🔐' },
                            { step: 3, title: 'Mint NFT', icon: '🎨' },
                            { step: 4, title: 'Get Paid', icon: '💰' },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15 }}
                                className="flex items-center"
                            >
                                <div className="glass rounded-xl p-6 text-center min-w-[140px]">
                                    <div className="text-3xl mb-2">{item.icon}</div>
                                    <div className="text-xs text-gray-500 mb-1">Step {item.step}</div>
                                    <div className="font-semibold">{item.title}</div>
                                </div>
                                {i < 3 && (
                                    <div className="w-8 h-0.5 bg-gradient-helix mx-2 hidden md:block"></div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
