import React, { useState, useEffect } from 'react';
import { Menu, X, CheckCircle, Target, ArrowRight } from 'lucide-react';

const AMKAWebsite = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [workerCount, setWorkerCount] = useState(0);

  // Animated counter
  useEffect(() => {
    const target = 400000000;
    const interval = setInterval(() => {
      setWorkerCount(prev => {
        const increment = Math.floor(target / 100);
        const newCount = prev + increment;
        return newCount >= target ? target : newCount;
      });
    }, 30);
    return () => clearInterval(interval);
  }, []);

  const phases = [
    {
      phase: 'Phase 1',
      title: 'VERIFICATION & DATA COLLECTION',
      timeline: 'Months 1-12',
      focus: 'Building Verified Financial Profiles',
      description: 'We help informal workers understand and track their finances honestly. This is NOT about lending yet.',
      color: '#1F4788',
      bgColor: '#E8F0FF',
      what_we_do: [
        '✅ Daily transaction tracking via WhatsApp',
        '✅ AI-powered fraud detection',
        '✅ Baseline income expectations for each business type',
        '✅ Bank data integration & comparison (verify honesty)',
        '✅ Supplier verification networks',
        '✅ Financial insights & spending analysis',
      ],
      what_we_dont_do: [
        '❌ Offer loans (not yet)',
        '❌ Promise returns',
        '❌ Collect lender commissions',
        '❌ Take credit risk',
      ],
      user_benefits: [
        'Understand your business deeply',
        'See spending patterns & waste',
        'Build verified income history',
        'Prepare for future opportunities',
        'Completely free service',
      ],
      success_metrics: [
        '50K+ verified users',
        '95%+ data accuracy (vs bank data)',
        '90%+ fraud detection rate',
        'Banks ready to partner',
      ],
    },
    {
      phase: 'Phase 2',
      title: 'VERIFIED LENDING',
      timeline: 'Months 13-24',
      focus: 'Lending Based on Verified Data',
      description: 'Only after Phase 1 proves the data is trustworthy, we start lending. With bank partnerships, not AMKA capital.',
      color: '#00D084',
      bgColor: '#E8F9F5',
      what_we_do: [
        '✅ Originate loans to verified users only',
        '✅ Use bank-verified income data',
        '✅ Partner with banks (they fund loans)',
        '✅ AMKA takes 1% origination fee',
        '✅ Monitor defaults & continuously improve',
        '✅ Add AMKA Save product (savings circles)',
      ],
      what_we_dont_do: [
        '❌ Lend our own money',
        '❌ Take unsecured lending risk',
        '❌ Offer loans to unverified users',
        '❌ Rush to scaling before defaults are low',
      ],
      user_benefits: [
        'Access to capital at 18% (vs 45% loan shark)',
        'Banks approve in 1-2 hours',
        'Start building wealth via loans',
        'Earn 12% on savings',
        'Multiple financial products',
      ],
      success_metrics: [
        '200K active users',
        '5-10% default rate (low risk)',
        '10+ bank partnerships active',
        'R500M+ loans originated',
        'R30-40M annual profit',
      ],
    },
    {
      phase: 'Phase 3',
      title: 'FULL ECOSYSTEM AT SCALE',
      timeline: 'Months 25+',
      focus: 'Continental Impact',
      description: 'Scale across Africa with full product suite. By this point, the model is proven, profitable, and expanding to multiple countries.',
      color: '#FF6B6B',
      bgColor: '#FFE8E8',
      what_we_do: [
        '✅ All 7 products live (Credit, Save, Invest, Insure, Connect, Academy, Collective)',
        '✅ Operating in 10+ African countries',
        '✅ Organizing traders politically (AMKA Collective)',
        '✅ Government partnerships for financial inclusion',
        '✅ Massive supplier networks',
        '✅ Continuous product innovation',
      ],
      what_we_dont_do: [
        '❌ Stop verifying (verification is always core)',
        '❌ Lower standards for expansion',
        '❌ Compromise on fraud detection',
        '❌ Rush into markets without proof',
      ],
      user_benefits: [
        '1M+ traders in ecosystem',
        'Complete financial platform',
        'Collective bargaining power',
        'Political representation',
        'Generational wealth building',
      ],
      success_metrics: [
        '1M+ active users (2028)',
        '20M+ users (2030 target)',
        'R3B+ annual revenue (2030)',
        'Profitable at continental scale',
        'Government partnerships in 5+ countries',
      ],
    },
  ];

  const fraudPrevention = [
    {
      method: 'Intelligent Onboarding',
      description: 'We understand your business type, location, experience, and hours. This creates baseline expectations that we use to spot fraud immediately.',
      icon: '📋',
    },
    {
      method: 'Real-Time Anomaly Detection',
      description: 'Every transaction is analyzed. If you suddenly report 3x your normal income with no explanation, we flag it and ask questions.',
      icon: '🚨',
    },
    {
      method: 'Profit Margin Reality Checks',
      description: 'If your spending doesn\'t match your income claims, we catch it. Impossible profit margins get flagged automatically.',
      icon: '🔍',
    },
    {
      method: 'Bank Data Verification',
      description: 'You can connect your bank account. We compare your WhatsApp reports to actual deposits. Liars get caught immediately.',
      icon: '🏦',
    },
    {
      method: 'Supplier Verification',
      description: 'We verify purchases with your suppliers. Independent confirmation eliminates self-reported fraud.',
      icon: '✓',
    },
    {
      method: 'Multi-Source Triangulation',
      description: 'Bank data + Supplier records + Community references + Government tax data must all align. Impossible to fake.',
      icon: '🎯',
    },
  ];

  const whyPhaseOne = [
    {
      title: 'Most Fintechs Rush Into Lending',
      problem: 'They promise loans immediately, skip verification, then crash when defaults spike to 30%+',
      solution: 'We build verified data first. By the time we lend, we know who\'s honest.',
      icon: '⚠️',
    },
    {
      title: 'Banks Don\'t Trust Unverified Data',
      problem: 'If we just said "trust WhatsApp reports," banks would refuse to partner.',
      solution: 'We prove data accuracy. Banks WANT to partner with verified profiles.',
      icon: '🤝',
    },
    {
      title: 'Users Need Financial Awareness First',
      problem: 'Users who don\'t understand their own business won\'t use credit wisely.',
      solution: 'Phase 1 builds financial literacy. Users become better business operators.',
      icon: '📚',
    },
    {
      title: 'Government Support Requires Proof',
      problem: 'Governments won\'t regulate or fund unproven systems.',
      solution: 'Phase 1 data proves we\'re bringing informal economy into formal system.',
      icon: '🏛️',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed w-full bg-white border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold text-blue-900">🌍 AMKA</div>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <div className="hidden md:flex gap-8">
              <a href="#phases" className="text-gray-700 hover:text-blue-900">Phases</a>
              <a href="#verification" className="text-gray-700 hover:text-blue-900">Verification</a>
              <a href="#why" className="text-gray-700 hover:text-blue-900">Why Phase 1</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Financial Visibility for Africa's Invisible Workers
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
            {workerCount.toLocaleString()} informal workers generating R2+ trillion annually, but completely invisible to the financial system.
          </p>
          <p className="text-lg text-blue-100 mb-12">
            AMKA is building the verified data layer that will change everything.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-green-400 text-blue-900 font-bold rounded-lg hover:bg-green-300">
              Start Tracking (Free)
            </button>
            <button className="px-8 py-3 border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-blue-900">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* The Three Phases */}
      <section id="phases" className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">The Three Phases</h2>
          <p className="text-center text-gray-700 mb-16 max-w-2xl mx-auto">
            AMKA is built on one principle: <strong>Build trust first, scale later.</strong> Here's our honest roadmap.
          </p>

          <div className="space-y-12">
            {phases.map((phase, index) => (
              <div key={index} className="rounded-xl overflow-hidden shadow-lg border-l-4" style={{ borderLeftColor: phase.color }}>
                <div style={{ backgroundColor: phase.bgColor }} className="p-8">
                  {/* Phase Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="text-4xl font-bold" style={{ color: phase.color }}>
                      {phase.phase}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{phase.title}</h3>
                      <p className="text-sm text-gray-600">{phase.timeline}</p>
                    </div>
                  </div>

                  <p className="text-lg font-semibold text-gray-800 mb-2">{phase.focus}</p>
                  <p className="text-gray-700 mb-8">{phase.description}</p>

                  {/* What We Do */}
                  <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <div>
                      <h4 className="font-bold text-lg text-gray-900 mb-4">✅ What We Do</h4>
                      <ul className="space-y-2">
                        {phase.what_we_do.map((item, i) => (
                          <li key={i} className="text-gray-700 text-sm">{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-gray-900 mb-4">❌ What We DON'T Do (Yet/Ever)</h4>
                      <ul className="space-y-2">
                        {phase.what_we_dont_do.map((item, i) => (
                          <li key={i} className="text-gray-700 text-sm">{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* User Benefits & Metrics */}
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-white bg-opacity-60 p-6 rounded-lg">
                      <h4 className="font-bold text-lg text-gray-900 mb-4">User Benefits</h4>
                      <ul className="space-y-2">
                        {phase.user_benefits.map((benefit, i) => (
                          <li key={i} className="text-gray-700 flex items-start gap-2">
                            <CheckCircle size={16} className="mt-1 flex-shrink-0" style={{ color: phase.color }} />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-white bg-opacity-60 p-6 rounded-lg">
                      <h4 className="font-bold text-lg text-gray-900 mb-4">Success Metrics</h4>
                      <ul className="space-y-2">
                        {phase.success_metrics.map((metric, i) => (
                          <li key={i} className="text-gray-700 flex items-start gap-2">
                            <Target size={16} className="mt-1 flex-shrink-0" style={{ color: phase.color }} />
                            <span>{metric}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Phase Flow */}
          <div className="mt-16 text-center">
            <p className="text-gray-700 mb-8">
              <strong>The Flow:</strong> Phase 1 builds verified data <ArrowRight className="inline" /> Banks want to partner <ArrowRight className="inline" /> Phase 2 starts lending <ArrowRight className="inline" /> Phase 3 scales continent-wide
            </p>
          </div>
        </div>
      </section>

      {/* Fraud Prevention */}
      <section id="verification" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-6 text-gray-900">How We Prevent Fraud</h2>
          <p className="text-center text-gray-700 mb-16 max-w-2xl mx-auto">
            Phase 1 is all about verification. We don't promise loans to anyone. We build trust through data.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {fraudPrevention.map((item, index) => (
              <div key={index} className="p-6 border-2 border-blue-200 rounded-lg hover:border-blue-400 transition">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{item.method}</h3>
                <p className="text-gray-700">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-blue-50 border-2 border-blue-200 rounded-lg p-8">
            <h3 className="font-bold text-xl text-gray-900 mb-4">The Reality of Fraud Prevention</h3>
            <ul className="space-y-3 text-gray-700">
              <li>✅ <strong>Users who lie:</strong> Get caught by our AI, asked to explain, or removed from system</li>
              <li>✅ <strong>Users who are honest:</strong> Get verified immediately, build strong profiles, prepare for lending</li>
              <li>✅ <strong>Banks:</strong> Get verified data they can trust, want to partner, fund loans confidently</li>
              <li>✅ <strong>Government:</strong> Gets financial visibility into informal economy, can collect taxes, regulate fairly</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Why Phase 1 Matters */}
      <section id="why" className="py-20 px-4 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Why We're Spending Year 1 on Verification</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {whyPhaseOne.map((item, index) => (
              <div key={index} className="bg-gray-700 bg-opacity-50 p-8 rounded-lg border-l-4 border-green-400">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-xl mb-3">{item.title}</h3>
                <p className="mb-3 text-gray-200"><strong>The Problem:</strong> {item.problem}</p>
                <p className="text-green-300"><strong>Our Solution:</strong> {item.solution}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-green-900 bg-opacity-30 border-2 border-green-400 rounded-lg p-8">
            <h3 className="text-2xl font-bold mb-4">The Long-Term Play</h3>
            <p className="text-lg mb-4">
              Most fintech startups try to go fast. They promise loans immediately, take high fraud risk, and crash when defaults spike.
            </p>
            <p className="text-lg">
              <strong>AMKA is different.</strong> We're building slowly, carefully, honestly. In 12 months, we'll have 50K verified, trusted users. Banks will WANT to partner. Phase 2 lending will work because we've done the hard work first.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-blue-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-gray-900">Ready to Join Phase 1?</h2>
          <p className="text-xl text-gray-700 mb-4">
            Start tracking your income and expenses for free. Build a verified financial profile. Prepare for the future.
          </p>
          <p className="text-lg text-gray-600 mb-12">
            No promises. No loans yet. Just honest tracking and real insight into your business.
          </p>
          <button className="px-12 py-4 bg-blue-900 text-white font-bold text-lg rounded-lg hover:bg-blue-800">
            Start Your AMKA Journey
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="mb-4">
            <strong>AMKA: Wake Up Your Money</strong>
          </p>
          <p className="text-gray-400 mb-8">
            Building financial visibility for Africa's informal economy, one verified user at a time.
          </p>
          <div className="flex justify-center gap-8 mb-8">
            <a href="https://github.com/Muller007/amka-ai" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">GitHub</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">Twitter</a>
            <button onClick={() => alert('Contact: hello@amkafinance.com')} className="text-gray-400 hover:text-white cursor-pointer">Contact</button>
          </div>
          <p className="text-gray-500 text-sm">
            Phase 1 • Verification First • 2026-2027
          </p>
        </div>
      </footer>
    </div>
  );
};

export default AMKAWebsite;