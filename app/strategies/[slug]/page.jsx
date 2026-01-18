'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, TrendingUp, AlertTriangle } from 'lucide-react';
import { strategies } from '@/data/strategies';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Disclaimer } from '@/components/disclaimer';

/**
 * Strategy detail page component
 * Displays comprehensive information about a specific strategy
 */
export default function StrategyDetail() {
  const params = useParams();
  const strategy = strategies.find((s) => s.slug === params.slug);

  if (!strategy) {
    return (
      <div className="min-h-screen py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Strategy Not Found</h1>
          <p className="text-muted-foreground mb-8">
            The strategy you're looking for doesn't exist.
          </p>
          <Link href="/strategies">
            <Button variant="primary">Back to Strategies</Button>
          </Link>
        </div>
      </div>
    );
  }

  const riskColors = {
    Low: 'success',
    Medium: 'warning',
    High: 'danger',
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link href="/strategies">
          <Button variant="ghost" className="mb-8 group">
            <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-smooth" />
            Back to Strategies
          </Button>
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-wrap gap-3 mb-4">
            <Badge variant="info">{strategy.market}</Badge>
            <Badge variant={riskColors[strategy.risk]}>{strategy.risk} Risk</Badge>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">{strategy.name}</h1>
          <p className="text-xl text-muted-foreground mb-8">
            {strategy.description}
          </p>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground mb-1">Timeframe</div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2 text-blue-600" />
                  <span className="font-semibold">{strategy.timeframe}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground mb-1">Win Rate</div>
                <div className="flex items-center">
                  <TrendingUp className="h-4 w-4 mr-2 text-green-600" />
                  <span className="font-semibold text-green-600">
                    {strategy.winRate}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground mb-1">Risk Level</div>
                <div className="flex items-center">
                  <AlertTriangle className="h-4 w-4 mr-2 text-yellow-600" />
                  <span className="font-semibold">{strategy.risk}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground mb-1">Market</div>
                <span className="font-semibold">{strategy.market}</span>
              </CardContent>
            </Card>
          </div>
        </motion.div>

        {/* Disclaimer */}
        <div className="mb-12">
          <Disclaimer />
        </div>

        {/* Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Strategy Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {strategy.fullDescription}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Key Points */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Key Implementation Points</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {strategy.keyPoints.map((point, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span className="text-muted-foreground">{point}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        {/* Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Recommended Indicators</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {strategy.indicators.map((indicator) => (
                  <Badge key={indicator} variant="default">
                    {indicator}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Best Markets */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Best Markets to Apply</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {strategy.bestMarkets.map((market) => (
                  <Badge key={market} variant="info">
                    {market}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
