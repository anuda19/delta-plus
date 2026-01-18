'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

/**
 * Strategy card component for displaying trading strategies
 * @param {Object} props
 * @param {Object} props.strategy - Strategy data
 */
export function StrategyCard({ strategy }) {
  const riskColors = {
    Low: 'success',
    Medium: 'warning',
    High: 'danger',
  };

  return (
    <Card hover className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-start justify-between">
          <Badge variant="info" className="mb-2">
            {strategy.market}
          </Badge>
          <Badge variant={riskColors[strategy.risk]}>
            {strategy.risk} Risk
          </Badge>
        </div>
        <CardTitle className="text-xl">{strategy.name}</CardTitle>
        <CardDescription>{strategy.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Timeframe:</span>
            <span className="font-medium">{strategy.timeframe}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Win Rate:</span>
            <span className="font-medium text-green-500">{strategy.winRate}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Link href={`/strategies/${strategy.slug}`} className="w-full">
          <Button variant="outline" className="w-full group">
            Learn More
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-smooth" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
