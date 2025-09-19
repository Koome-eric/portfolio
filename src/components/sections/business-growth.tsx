
'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { TrendingUp, Calculator } from 'lucide-react';
import { Separator } from '../ui/separator';

const BusinessGrowth = () => {
  const [investment, setInvestment] = useState(5000);
  const [monthlyRevenue, setMonthlyRevenue] = useState(1500);
  const [monthlySavings, setMonthlySavings] = useState(500);

  const { annualROI, breakEvenMonths } = useMemo(() => {
    const totalMonthlyGain = monthlyRevenue + monthlySavings;
    const annualGain = totalMonthlyGain * 12;
    const netAnnualProfit = annualGain - investment;

    const calculatedROI = investment > 0 ? (netAnnualProfit / investment) * 100 : 0;
    const calculatedBreakEven = totalMonthlyGain > 0 ? investment / totalMonthlyGain : 0;

    return {
      annualROI: calculatedROI,
      breakEvenMonths: calculatedBreakEven,
    };
  }, [investment, monthlyRevenue, monthlySavings]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <section id="growth" className="container py-24 sm:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="order-2 lg:order-1">
          <Card className="shadow-lg">
            <CardHeader>
                <div className='flex items-center gap-2 mb-2'>
                    <Calculator className="h-8 w-8 text-primary" />
                    <CardTitle className="text-2xl font-bold">Project ROI Calculator</CardTitle>
                </div>
              <CardDescription>
                Estimate the potential return on your investment for a new digital project with this simple tool.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid w-full items-center gap-2.5">
                  <Label htmlFor="investment">Estimated Initial Investment</Label>
                  <Input
                    type="number"
                    id="investment"
                    placeholder="5000"
                    value={investment}
                    onChange={(e) => setInvestment(Number(e.target.value))}
                    className="text-base"
                  />
                </div>
                <div className="grid w-full items-center gap-2.5">
                  <Label htmlFor="monthlyRevenue">Estimated Monthly Revenue Increase</Label>
                  <Input
                    type="number"
                    id="monthlyRevenue"
                    placeholder="1500"
                    value={monthlyRevenue}
                    onChange={(e) => setMonthlyRevenue(Number(e.target.value))}
                    className="text-base"
                  />
                </div>
                <div className="grid w-full items-center gap-2.5">
                  <Label htmlFor="monthlySavings">Estimated Monthly Cost Savings</Label>
                  <Input
                    type="number"
                    id="monthlySavings"
                    placeholder="500"
                    value={monthlySavings}
                    onChange={(e) => setMonthlySavings(Number(e.target.value))}
                    className="text-base"
                  />
                </div>
              </div>
              <Separator className="my-8" />
              <div className="space-y-4 text-center">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <p className="text-sm text-muted-foreground">Estimated Annual ROI</p>
                        <p className="text-3xl font-bold text-primary">{annualROI.toFixed(0)}%</p>
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground">Break-Even Point</p>
                        <p className="text-3xl font-bold text-primary">{breakEvenMonths.toFixed(1)} months</p>
                    </div>
                </div>
                <p className="text-xs text-muted-foreground pt-4">
                  Note: This is a simplified estimation. Actual results may vary based on market conditions and project specifics.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="order-1 lg:order-2">
            <div className="p-3 rounded-full bg-primary/10 mb-4 inline-block">
              <TrendingUp className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl">
                Digitize & Grow Your Business
            </h2>
            <p className="mt-6 text-lg text-muted-foreground max-w-3xl">
                In today's digital landscape, a strong online presence is not just an advantage—it's a necessity. I specialize in transforming business operations through scalable software solutions and user-centric design. From enhancing your digital storefront to automating workflows, my goal is to deliver technology that drives revenue, reduces costs, and positions you for sustainable growth.
            </p>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl">
                Let's build a digital strategy that aligns with your vision and delivers measurable results. Use the calculator to see a glimpse of the potential impact we can create together.
            </p>
        </div>
      </div>
    </section>
  );
};

export default BusinessGrowth;
