'use client';

import { motion } from 'framer-motion';

interface HeaderProps {
    wallet: string | null;
    onConnect: () => void;
    activeSection: string;
    onSectionChange: (section: string) => void;
}

export default function Header({ wallet, onConnect, activeSection, onSectionChange }: HeaderProps) {
    const navItems = [
        { id: 'home', label: 'Home' },
        { id: 'mint', label: 'Mint' },
        { id: 'query', label: 'Query' },
        { id: 'bounties', label: 'Bounties' },
    ];

    const truncateAddress = (address: string) => {
        return `${address.slice(0, 6)}...${address.slice(-4)}`;
    };

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 right-0 z-50 glass"
        >
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <motion.div
                        className="flex items-center gap-3 cursor-pointer"
                        onClick={() => onSectionChange('home')}
                        whileHover={{ scale: 1.05 }}
                    >
                        <div className="w-10 h-10 rounded-xl bg-gradient-helix flex items-center justify-center">
                            <span className="text-2xl">🧬</span>
                        </div>
                        <span className="text-xl font-bold gradient-text">HelixVault</span>
                    </motion.div>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navItems.map((item) => (
                            <motion.button
                                key={item.id}
                                onClick={() => onSectionChange(item.id)}
                                className={`relative px-4 py-2 text-sm font-medium transition-colors ${activeSection === item.id
                                        ? 'text-white'
                                        : 'text-gray-400 hover:text-white'
                                    }`}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                {item.label}
                                {activeSection === item.id && (
                                    <motion.div
                                        layoutId="activeNav"
                                        className="absolute inset-0 bg-white/10 rounded-lg -z-10"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                            </motion.button>
                        ))}
                    </nav>

                    {/* Wallet Button */}
                    <motion.button
                        onClick={onConnect}
                        className={`px-6 py-2.5 rounded-xl font-medium text-sm transition-all ${wallet
                                ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                                : 'bg-gradient-helix text-white glow-button'
                            }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {wallet ? (
                            <span className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                {truncateAddress(wallet)}
                            </span>
                        ) : (
                            'Connect Wallet'
                        )}
                    </motion.button>
                </div>
            </div>
        </motion.header>
    );
}
