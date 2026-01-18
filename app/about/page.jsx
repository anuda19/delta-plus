'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Target, Brain, Shield, BookOpen, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

/**
 * About page component
 * Displays trader journey, philosophy, and teaching approach
 */
export default function About() {
  const journey = [
    {
      year: '2016',
      title: 'Started Trading Journey',
      description: 'Began learning technical analysis and market fundamentals.',
    },
    {
      year: '2018',
      title: 'First Consistent Profits',
      description: 'Developed systematic approach and strict risk management.',
    },
    {
      year: '2020',
      title: 'Started Teaching',
      description: 'Launched educational content to help others avoid common mistakes.',
    },
    {
      year: '2022',
      title: 'Built Community',
      description: 'Created thriving community of disciplined traders.',
    },
    {
      year: '2024',
      title: 'Platform Launch',
      description: 'Launched comprehensive trading education platform.',
    },
  ];

  const principles = [
    {
      icon: Shield,
      title: 'Risk First',
      description:
        'Every strategy begins with risk management. Protecting capital is the foundation of long-term success.',
    },
    {
      icon: Brain,
      title: 'Psychology Matters',
      description:
        'Technical skills are only 30% of trading. Master your emotions and develop the right mindset.',
    },
    {
      icon: Target,
      title: 'Consistency Over Excitement',
      description:
        'Boring, systematic approaches outperform flashy tactics. Focus on repeatable processes.',
    },
    {
      icon: BookOpen,
      title: 'Continuous Learning',
      description:
        'Markets evolve. Successful traders never stop learning and adapting their strategies.',
    },
    {
      icon: TrendingUp,
      title: 'Data-Driven Decisions',
      description:
        'Rely on statistics, backtests, and probabilities rather than gut feelings or emotions.',
    },
    {
      icon: Users,
      title: 'Community Support',
      description:
        'Trading can be isolating. A supportive community provides accountability and motivation.',
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold mb-6">About DeltaPlus</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Built by traders, for traders. Our mission is to provide honest,
            data-driven trading education without the hype.
          </p>
        </motion.div>

        {/* Philosophy */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Trading Philosophy</h2>
            <p className="text-lg text-muted-foreground">
              My approach to trading is built on these core principles:
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {principles.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-smooth">
                    <CardContent className="p-6">
                      <div className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg w-fit mb-4">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">
                        {principle.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {principle.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Journey Timeline */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">My Trading Journey</h2>
            <p className="text-lg text-muted-foreground">
              From complete beginner to helping thousands learn systematic trading.
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-purple-600" />

            <div className="space-y-12">
              {journey.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full transform -translate-x-1/2 z-10" />

                  {/* Content */}
                  <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} pl-16 md:pl-0`}>
                    <Card className="glass-card">
                      <CardContent className="p-6">
                        <div className="text-sm font-bold text-blue-600 mb-1">
                          {item.year}
                        </div>
                        <h3 className="text-xl font-semibold mb-2">
                          {item.title}
                        </h3>
                        <p className="text-muted-foreground">
                          {item.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Teaching Approach */}
        <section className="mt-20 glass-card p-8 rounded-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-6">My Teaching Approach</h2>
            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                <strong className="text-foreground">
                  I believe in radical transparency.
                </strong>{' '}
                Trading is hard, and I won't sell you a dream. My content focuses on
                realistic expectations, proper risk management, and the psychological
                discipline required for long-term success.
              </p>
              <p>
                <strong className="text-foreground">Start with risk, not rewards.</strong>{' '}
                Most traders lose money because they focus on potential profits instead
                of protecting their capital. I teach defense before offense.
              </p>
              <p>
                <strong className="text-foreground">
                  Systems over predictions.
                </strong>{' '}
                Nobody can predict the market consistently. Instead, I teach systematic
                approaches with defined rules, tested over hundreds of trades.
              </p>
              <p>
                <strong className="text-foreground">Psychology is everything.</strong>{' '}
                The best strategy in the world fails if you can't execute it
                consistently. I spend as much time on mindset as I do on technical
                analysis.
              </p>
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
}
