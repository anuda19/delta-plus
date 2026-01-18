'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { educationRoadmap } from '@/data/education';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

/**
 * Topic accordion component
 */
function TopicItem({ topic, index }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <Card className="mb-4">
        <CardHeader
          className="cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <CardTitle className="text-lg">{topic.title}</CardTitle>
              </div>
              <CardDescription>{topic.description}</CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <div className="text-sm text-muted-foreground">
                  <Clock className="inline h-4 w-4 mr-1" />
                  {topic.duration}
                </div>
                <div className="text-sm text-muted-foreground">
                  {topic.lessons} lessons
                </div>
              </div>
              {isOpen ? (
                <ChevronUp className="h-5 w-5 text-muted-foreground" />
              ) : (
                <ChevronDown className="h-5 w-5 text-muted-foreground" />
              )}
            </div>
          </div>
        </CardHeader>
        {isOpen && (
          <CardContent>
            <div className="pt-4 border-t">
              <p className="text-muted-foreground mb-4">
                This module covers essential concepts and practical applications.
                You'll learn through video lessons, practical examples, and exercises.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="info">
                  <BookOpen className="h-3 w-3 mr-1" />
                  {topic.lessons} Lessons
                </Badge>
                <Badge variant="default">
                  <Clock className="h-3 w-3 mr-1" />
                  {topic.duration}
                </Badge>
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    </motion.div>
  );
}

/**
 * Education page component
 * Displays learning roadmap from beginner to advanced
 */
export default function Education() {
  const [activeLevel, setActiveLevel] = useState('beginner');

  const levels = ['beginner', 'intermediate', 'advanced'];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-6">Trading Education</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A structured path from complete beginner to advanced trader. Master each
            level before moving forward.
          </p>
        </motion.div>

        {/* Level Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row justify-center gap-4 mb-12"
        >
          {levels.map((level) => {
            const levelData = educationRoadmap[level];
            return (
              <Button
                key={level}
                variant={activeLevel === level ? 'primary' : 'outline'}
                size="lg"
                onClick={() => setActiveLevel(level)}
                className="flex-1 max-w-xs"
              >
                <div className="text-left w-full">
                  <div className="font-bold capitalize">{levelData.title}</div>
                  <div className="text-xs opacity-80">{levelData.description}</div>
                </div>
              </Button>
            );
          })}
        </motion.div>

        {/* Topics */}
        <div>
          {educationRoadmap[activeLevel].topics.map((topic, index) => (
            <TopicItem key={topic.id} topic={topic} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 text-center glass-card p-8 rounded-2xl"
        >
          <h2 className="text-2xl font-bold mb-4">Ready to Start Learning?</h2>
          <p className="text-muted-foreground mb-6">
            Join our community and get access to comprehensive trading education.
          </p>
          <Button variant="primary" size="lg">
            Get Started Today
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
