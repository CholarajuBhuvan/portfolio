import React, { useState, useEffect, useCallback } from 'react';
import Section from './Section';
import { LeetCodeIcon, ExternalLinkIcon, RefreshIcon } from './icons/Icons';
import { SOCIAL_LINKS } from '../constants';
import type { LeetCodeStats } from '../types';

const LeetCode: React.FC = () => {
    const [stats, setStats] = useState<LeetCodeStats | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchStats = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch('https://leetcode-stats-api.herokuapp.com/cholarajubhuvan');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            if (data.status !== 'success') {
                throw new Error(data.message || 'Failed to fetch stats.');
            }
            setStats({
                totalSolved: data.totalSolved,
                easySolved: data.easySolved,
                mediumSolved: data.mediumSolved,
                hardSolved: data.hardSolved,
                ranking: data.ranking,
                contributionPoints: data.contributionPoints,
            });
        } catch (e) {
            const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
            setError(`Failed to fetch LeetCode stats. Please try again later. (${errorMessage})`);
            console.error(e);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchStats();
    }, [fetchStats]);

    const StatCard: React.FC<{ value: string | number; label: string }> = ({ value, label }) => (
        <div className="p-4 bg-primary rounded-lg">
            {loading ? (
                <div className="h-9 bg-secondary rounded animate-pulse w-24 mx-auto mb-1"></div>
            ) : (
                <p className="text-3xl font-bold text-accent">{value}</p>
            )}
            <p className="text-slate-400">{label}</p>
        </div>
    );

    return (
        <Section id="leetcode" title="LeetCode">
            <div className="max-w-4xl mx-auto bg-secondary p-8 rounded-lg shadow-xl hover:shadow-accent/20 transition-shadow duration-300">
                <div className="flex flex-col sm:flex-row items-center justify-between mb-6">
                    <div className="flex items-center gap-4 mb-4 sm:mb-0">
                        <LeetCodeIcon className="w-10 h-10 text-yellow-400" />
                        <h3 className="text-2xl font-bold text-light">cholarajubhuvan</h3>
                    </div>
                     <div className="flex items-center gap-4">
                        <button onClick={fetchStats} disabled={loading} className="p-2 rounded-full bg-primary text-light hover:bg-accent hover:text-primary disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-300">
                            <RefreshIcon className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                        </button>
                        <a 
                            href={SOCIAL_LINKS.leetcode}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-primary text-light font-semibold py-2 px-4 rounded-lg hover:bg-accent hover:text-primary transition-colors duration-300"
                        >
                            View Profile <ExternalLinkIcon className="w-5 h-5" />
                        </a>
                    </div>
                </div>

                {error ? (
                     <div className="text-center text-red-400 bg-primary p-4 rounded-lg">
                        <p>{error}</p>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-center">
                            <StatCard value={stats?.totalSolved ?? '...'} label="Total Solved" />
                            <StatCard value={stats?.contributionPoints ?? '...'} label="Contribution" />
                             <div className="col-span-2 md:col-span-1">
                                <StatCard value={stats?.ranking.toLocaleString() ?? '...'} label="Global Rank" />
                            </div>
                        </div>
                        
                        <div className="mt-6">
                            <p className="text-lg font-semibold text-center text-light mb-3">Solved Problems by Difficulty</p>
                            {loading || !stats ? (
                                <div className="h-8 bg-primary rounded-full animate-pulse"></div>
                            ) : (
                                <div className="flex justify-between items-center bg-primary rounded-full p-1 text-xs sm:text-sm font-medium">
                                   <div className="text-center text-green-400 rounded-full bg-green-900/50 px-3 py-1" style={{ width: `${(stats.easySolved/stats.totalSolved)*100}%`}}>
                                       Easy: {stats.easySolved}
                                   </div>
                                   <div className="text-center text-yellow-400 rounded-full bg-yellow-900/50 px-3 py-1" style={{ width: `${(stats.mediumSolved/stats.totalSolved)*100}%`}}>
                                       Medium: {stats.mediumSolved}
                                   </div>
                                   <div className="text-center text-red-400 rounded-full bg-red-900/50 px-3 py-1" style={{ width: `${(stats.hardSolved/stats.totalSolved)*100}%`}}>
                                       Hard: {stats.hardSolved}
                                   </div>
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>
        </Section>
    );
};

export default LeetCode;