import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const MockChart = () => (
    <svg viewBox="0 0 400 120" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
        <defs>
            <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
            </linearGradient>
        </defs>
        <motion.path
            d="M0,100 Q40,90 80,60 T160,80 T240,40 T320,50 T400,20 V120 H0 Z"
            fill="url(#chartGrad)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, delay: 0.5 }}
        />
        <motion.path
            d="M0,100 Q40,90 80,60 T160,80 T240,40 T320,50 T400,20"
            fill="none"
            stroke="#8B5CF6"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.5 }}
        />
        <motion.circle
            cx="240"
            cy="40"
            r="5"
            fill="#fff"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 2, type: 'spring' }}
        />
    </svg>
);

const ProductSection = () => {
    const [isMobile, setIsMobile] = React.useState(false);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    React.useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 1024);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    return (
        <section id="product" className="section" style={{ background: 'linear-gradient(180deg, #030014 0%, #0c0a20 100%)' }}>
            <div ref={ref} style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <div className="section-header">
                    <motion.span
                        className="section-tag"
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                    >
                        Product Demo
                    </motion.span>
                    <motion.h2
                        className="section-title"
                        initial={{ y: 30, opacity: 0 }}
                        animate={isInView ? { y: 0, opacity: 1 } : {}}
                        transition={{ delay: 0.1 }}
                    >
                        The Interface
                    </motion.h2>
                </div>

                {/* Mock Interface Container */}
                <motion.div
                    initial={{ scale: 0.85, opacity: 0, y: 40 }}
                    animate={isInView ? { scale: 1, opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, type: "spring", delay: 0.2 }}
                    style={{
                        background: '#0F172A',
                        borderRadius: '16px',
                        border: '1px solid #334155',
                        boxShadow: '0 30px 80px -20px rgba(0,0,0,0.6)',
                        display: 'grid',
                        gridTemplateColumns: isMobile ? '1fr' : '180px 1fr 220px',
                        gridTemplateRows: isMobile ? 'auto' : '50px 1fr',
                        overflow: 'hidden',
                        flex: isMobile ? 'none' : 1,
                        maxHeight: isMobile ? 'none' : 'calc(100vh - 200px)',
                        marginBottom: isMobile ? '2rem' : '0'
                    }}
                >
                    {/* Header */}
                    <div style={{
                        gridColumn: '1 / -1',
                        borderBottom: '1px solid #1E293B',
                        display: 'flex',
                        alignItems: 'center',
                        padding: '0 1.25rem',
                        gap: isMobile ? '0.75rem' : '1.5rem',
                        background: '#0F172A',
                        height: '50px'
                    }}>
                        <div style={{ fontWeight: 800, fontSize: isMobile ? '0.8rem' : '1rem', color: '#fff' }}>QUANTTRA</div>
                        <div style={{ display: 'flex', gap: isMobile ? '0.75rem' : '1.5rem', fontSize: isMobile ? '0.7rem' : '0.8rem', color: '#94A3B8' }}>
                            <span style={{ color: '#fff' }}>Dashboard</span>
                            {!isMobile && (
                                <>
                                    <span>Markets</span>
                                    <span>Scanner</span>
                                </>
                            )}
                        </div>
                        <div style={{ marginLeft: 'auto', width: '24px', height: '24px', borderRadius: '50%', background: '#334155' }}></div>
                    </div>

                    {/* Sidebar */}
                    <div style={{ borderRight: '1px solid #1E293B', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', background: '#0B1120' }}>
                        <div style={{ fontSize: '0.7rem', color: '#64748B', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Watchlist</div>
                        {['NIFTY 50', 'BANKNIFTY', 'RELIANCE', 'HDFCBANK'].map((item, i) => (
                            <motion.div
                                key={item}
                                initial={{ x: -20, opacity: 0 }}
                                animate={isInView ? { x: 0, opacity: 1 } : {}}
                                transition={{ delay: 0.5 + i * 0.1 }}
                                style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    color: '#E2E8F0',
                                    padding: '0.5rem 0.6rem',
                                    borderRadius: '6px',
                                    background: item === 'BANKNIFTY' ? 'rgba(56, 189, 248, 0.1)' : 'transparent',
                                    fontSize: '0.8rem'
                                }}
                            >
                                <span>{item}</span>
                                <span style={{ color: '#10B981' }}>+0.5%</span>
                            </motion.div>
                        ))}
                    </div>

                    {/* Main Chart Area */}
                    <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                            <div>
                                <h3 style={{ fontSize: '1.20rem', fontWeight: 600 }}>BANKNIFTY Fut</h3>
                                <span style={{ color: '#94A3B8', fontSize: '0.8rem' }}>Expiry: 29 Jan</span>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={isInView ? { opacity: 1 } : {}}
                                    transition={{ delay: 0.8 }}
                                    style={{ fontSize: '1.2rem', fontWeight: 600, color: '#10B981' }}
                                >
                                    48,200.50
                                </motion.div>
                                <span style={{ color: '#10B981', fontSize: '0.8rem' }}>+240.00 (0.50%)</span>
                            </div>
                        </div>
                        <div style={{ flex: 1, background: '#020617', borderRadius: '10px', border: '1px solid #1E293B', padding: '0.75rem', display: 'flex', alignItems: 'flex-end', minHeight: '150px' }}>
                            <MockChart />
                        </div>
                        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.75rem' }}>
                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                animate={isInView ? { y: 0, opacity: 1 } : {}}
                                transition={{ delay: 1 }}
                                style={{ flex: 1, background: '#1E293B', borderRadius: '8px', padding: '0.75rem' }}
                            >
                                <div style={{ fontSize: '0.7rem', color: '#94A3B8' }}>RSI (14)</div>
                                <div style={{ fontSize: '1.1rem', fontWeight: 600, color: '#fff' }}>62.4</div>
                            </motion.div>
                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                animate={isInView ? { y: 0, opacity: 1 } : {}}
                                transition={{ delay: 1.1 }}
                                style={{ flex: 1, background: '#1E293B', borderRadius: '8px', padding: '0.75rem' }}
                            >
                                <div style={{ fontSize: '0.7rem', color: '#94A3B8' }}>VWAP</div>
                                <div style={{ fontSize: '1.1rem', fontWeight: 600, color: '#fff' }}>48,105</div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Right Panel */}
                    <div style={{ borderLeft: '1px solid #1E293B', padding: '1rem', background: '#0B1120', display: 'flex', flexDirection: 'column' }}>
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={isInView ? { scale: 1, opacity: 1 } : {}}
                            transition={{ delay: 0.6, type: 'spring' }}
                            style={{
                                background: 'linear-gradient(135deg, #EC4899, #8B5CF6)',
                                color: 'white',
                                padding: '0.9rem',
                                borderRadius: '8px',
                                textAlign: 'center',
                                fontWeight: 700,
                                marginBottom: '1.25rem',
                                boxShadow: '0 4px 20px rgba(236, 72, 153, 0.3)',
                                fontSize: '0.9rem'
                            }}
                        >
                            BUY CALL
                        </motion.div>

                        <div style={{ fontSize: '0.8rem', marginBottom: '0.75rem', color: '#fff', fontWeight: 600 }}>Market Depth</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', flex: 1 }}>
                            {[1, 2, 3, 4, 5].map((i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: 10 }}
                                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                                    transition={{ delay: 0.8 + i * 0.05 }}
                                    style={{ display: 'flex', fontSize: '0.75rem' }}
                                >
                                    <div style={{ flex: 1, background: 'rgba(16, 185, 129, 0.1)', padding: '4px', color: '#10B981', borderRadius: '3px 0 0 3px' }}>48,20{i}</div>
                                    <div style={{ flex: 1, background: 'rgba(239, 68, 68, 0.1)', padding: '4px', color: '#EF4444', textAlign: 'right', borderRadius: '0 3px 3px 0' }}>48,21{i}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ProductSection;
