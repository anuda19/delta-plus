import { AlertTriangle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

/**
 * Trading disclaimer component
 * Used across pages to display risk warning
 */
export function Disclaimer() {
  return (
    <Card className="border-yellow-500/50 bg-yellow-500/10">
      <CardContent className="p-4">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5 flex-shrink-0" />
          <div className="space-y-1">
            <h4 className="font-semibold text-sm">Trading Risk Disclaimer</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Trading stocks, cryptocurrencies, and other financial instruments involves
              substantial risk and may result in loss of capital. The information provided
              on this website is for educational purposes only and should not be construed
              as financial advice. Past performance is not indicative of future results.
              Always conduct your own research and consult with a qualified financial
              advisor before making investment decisions.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
