'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Activity, BarChart3 } from 'lucide-react';
import { tradeExamples, performanceStats } from '@/data/performance';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Disclaimer } from '@/components/disclaimer';

/**
 * Performance page component
 * Displays educational trade examples and stats (not real-time signals)
 */
export default function Performance() {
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
          <h1 className="text-5xl font-bold mb-6">Performance & Examples</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Educational trade breakdowns showing strategy application. These are past
            examples for learning purposes, not live trading signals.
          </p>
        </motion.div>

        {/* Disclaimer */}
        <div className="mb-12">
          <Disclaimer />
        </div>

        {/* Performance Stats */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h2 className="text-3xl font-bold mb-2">Overall Statistics</h2>
            <p className="text-muted-foreground">
              Aggregate performance across all strategies (Educational Sample Data)
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(performanceStats).map(([key, value], index) => {
              const labels = {
                totalTrades: 'Total Trades',
                winRate: 'Win Rate',
                profitFactor: 'Profit Factor',
                avgWin: 'Avg Win',
                avgLoss: 'Avg Loss',
                bestTrade: 'Best Trade',
                worstTrade: 'Worst Trade',
                avgHoldTime: 'Avg Hold Time',
              };

              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-sm text-muted-foreground mb-1">
                        {labels[key]}
                      </div>
                      <div className="text-2xl font-bold">
                        {key === 'winRate' && (
                          <TrendingUp className="inline h-5 w-5 mr-1 text-green-600" />
                        )}
                        {key === 'profitFactor' && (
                          <BarChart3 className="inline h-5 w-5 mr-1 text-blue-600" />
                        )}
                        {value}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Trade Examples */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h2 className="text-3xl font-bold mb-2">Trade Breakdowns</h2>
            <p className="text-muted-foreground">
              Detailed analysis of example trades showing strategy application
            </p>
          </motion.div>

          <div className="space-y-6">
            {tradeExamples.map((trade, index) => (
              <motion.div
                key={trade.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-smooth">
                  <CardHeader>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <CardTitle className="text-2xl">{trade.asset}</CardTitle>
                          {trade.result === 'Win' ? (
                            <Badge variant="success" className="text-sm">
                              <TrendingUp className="h-3 w-3 mr-1" />
                              Win
                            </Badge>
                          ) : (
                            <Badge variant="danger" className="text-sm">
                              <TrendingDown className="h-3 w-3 mr-1" />
                              Loss
                            </Badge>
                          )}
                        </div>
                        <CardDescription>
                          {trade.strategy} • {trade.date}
                        </CardDescription>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">P&L</div>
                        <div
                          className={`text-2xl font-bold ${
                            trade.result === 'Win'
                              ? 'text-green-600'
                              : 'text-red-600'
                          }`}
                        >
                          {trade.profit}
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">Entry</div>
                        <div className="font-semibold">{trade.entry}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">Exit</div>
                        <div className="font-semibold">{trade.exit}</div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2 flex items-center">
                          <Activity className="h-4 w-4 mr-2 text-blue-600" />
                          Trade Analysis
                        </h4>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {trade.analysis}
                        </p>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-2">Setup</h4>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {trade.setup}
                        </p>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-2">Risk Management</h4>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {trade.management}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Educational Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12"
        >
          <Card className="glass-card border-blue-500/50">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-3 flex items-center">
                <Activity className="h-5 w-5 mr-2 text-blue-600" />
                Educational Purpose Only
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                These trade examples are provided for educational purposes to illustrate
                strategy application, risk management, and trade analysis. Past
                performance does not guarantee future results. Every trader's experience
                will vary based on their execution, risk tolerance, and market
                conditions. Use these examples to learn, not to blindly copy.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
