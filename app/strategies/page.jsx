'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { StrategyCard } from '@/components/strategy-card';
import { Disclaimer } from '@/components/disclaimer';
import { strategies } from '@/data/strategies';
import { Button } from '@/components/ui/button';

/**
 * Strategies page component
 * Displays all trading strategies with filtering
 */
export default function Strategies() {
  const [filter, setFilter] = useState('All');

  const markets = ['All', 'Stocks', 'Crypto', 'Forex'];

  const filteredStrategies =
    filter === 'All'
      ? strategies
      : strategies.filter((s) => s.market === filter);

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-6">Trading Strategies</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore proven trading strategies across different markets. Each strategy
            includes detailed breakdowns, risk levels, and implementation guides.
          </p>
        </motion.div>

        {/* Disclaimer */}
        <div className="mb-12">
          <Disclaimer />
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {markets.map((market) => (
            <Button
              key={market}
              variant={filter === market ? 'primary' : 'outline'}
              onClick={() => setFilter(market)}
            >
              {market}
            </Button>
          ))}
        </motion.div>

        {/* Strategies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStrategies.map((strategy, index) => (
            <motion.div
              key={strategy.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <StrategyCard strategy={strategy} />
            </motion.div>
          ))}
        </div>

        {filteredStrategies.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              No strategies found for this market.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
