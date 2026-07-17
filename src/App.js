import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, TrendingUp, Users, DollarSign, Shield, Zap, BookOpen, Users2 } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const AMKAWebsite = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [workerCount, setWorkerCount] = useState(0);

  // Animated counter effect
  useEffect(() => {
    const target = 400000000; // 400M workers
    const interval = setInterval(() => {
      setWorkerCount(prev => {
        const increment = Math.floor(target / 100);
        const newCount = prev + increment;
        return newCount >= target ? target : newCount;
      });
    }, 30);
    return () => clearInterval(interval);
  }, []);

  // Financial data
  const financialData = [
    { year: '2026', revenue: 5.5, profit: 1.5, users: 50 },
    { year: '2027', revenue: 82, profit: 47, users: 200 },
    { year: '2028', revenue: 475, profit: 325, users: 1000 },
    { year: '2029', revenue: 1200, profit: 600, users: 5000 },
    { year: '2030', revenue: 3000, profit: 1500, users: 20000 },
  ];

  const productData = [
    {
      name: 'AMKA Credit',
      subtitle: 'Lending',
      icon: DollarSign,
      revenue: '200M+',
      description: 'WhatsApp-based lending powered by verified transaction data',
      color: '#1F4788',
      benefits: ['0.5-2% per loan', 'R100M-R2B+ scale', 'Bank partnerships'],
    },
    {
      name: 'AMKA Save',
      subtitle: 'Savings',
      icon: TrendingUp,
      revenue: '150M+',
      description: 'Safe savings circles with AI trust verification',
      color: '#00D084',
      benefits: ['4% interest margin', 'R5B-R20B deposits', 'Community growth'],
    },
    {
      name: 'AMKA Invest',
      subtitle: 'Wealth',
      icon: Zap,
      revenue: '50M+',
      description: 'Micro-investment products for wealth building',
      color: '#FF6B6B',
      benefits: ['1% platform fee', 'Business Growth Fund', 'Network effects'],
    },
    {
      name: 'AMKA Insure',
      subtitle: 'Protection',
      icon: Shield,
      revenue: '30M+',
      description: 'Microinsurance designed for informal economy',
      color: '#4ECDC4',
      benefits: ['30-40% margin', 'Income + Equipment + Health', 'Claims verified by tracking'],
    },
    {
      name: 'AMKA Connect',
      subtitle: 'Supply Chain',
      icon: Users2,
      revenue: '20M+',
      description: 'Verify traders, enable supplier credit',
      color: '#FFD93D',
      benefits: ['1-2% fees', 'R200M-R5B facilitated', 'Supplier verified access'],
    },
    {
      name: 'AMKA Academy',
      subtitle: 'Education',
      icon: BookOpen,
      revenue: '10M+',
      description: 'Financial literacy + business skills on WhatsApp',
      color: '#A78BFA',
      benefits: ['Freemium model', '10K-1M students', 'Verified learning impact'],
    },
    {
      name: 'AMKA Collective',
      subtitle: 'Community Power',
      icon: Users,
      revenue: '15M+',
      description: 'Organize traders for collective bargaining power',
      color: '#FB923C',
      benefits: ['3% management fees', 'Bulk buying power', 'Political voice'],
    },
  ];

  const roadmapData = [
    {
      quarter: 'Q1 2026',
      phase: 'Foundation',
      items: ['AMKA Credit Launch', 'Bank Partnerships', 'R10M+ Loans', '10K Users'],
    },
    {
      quarter: 'Q2 2026',
      phase: 'Validation',
      items: ['Presidential Award', 'Series Seed (R5-10M)', 'R25M Loans', '20K Users'],
    },
    {
      quarter: 'Q3 2026',
      phase: 'Expansion',
      items: ['AMKA Save Launch', 'R100M Deposits', 'R50M Loans', '50K Users'],
    },
    {
      quarter: 'Q4 2026',
      phase: 'Scale',
      items: ['Insurance + Investment', 'AMKA Collective Pilot', 'R50M AUM', 'Multi-city'],
    },
    {
      quarter: 'Q1 2027',
      phase: 'Growth',
      items: ['Academy + Connect', 'Government Partnerships', 'R200M Supply', '100K Users'],
    },
    {
      quarter: 'Q2 2027',
      phase: 'Series A',
      items: ['Series A (R50-100M)', 'Regional Expansion', 'Full Team', '200K Users'],
    },
    {
      quarter: 'Q3 2027',
      phase: 'Platform',
      items: ['All 7 Products Live', 'Multiple Countries', 'Profitability Path', '500K Users'],
    },
    {
      quarter: 'Q4 2027',
      phase: 'Movement',
      items: ['AMKA Collective', 'Government Relations', 'Political Force', 'Pan-African'],
    },
  ];

  const comparisonMetrics = [
    { label: 'Users', 2026: '50K', 2027: '200K', 2028: '1M', 2030: '20M+' },
    { label: 'Revenue (R)', 2026: '5.5M', 2027: '82M', 2028: '475M', 2030: '3B+' },
    { label: 'Profit (R)', 2026: '1.5M', 2027: '47M', 2028: '325M', 2030: '1.5B+' },
    { label: 'Loans (R)', 2026: '100M', 2027: '500M', 2028: '2B+', 2030: '10B+' },
  ];

  return (
    <div className="bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 bg-white border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#1F4788] to-[#D4A574] rounded-lg"></div>
              <span className="text-xl font-bold text-[#1F4788]">AMKA Finance</span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <a href="#hero" className="text-gray-700 hover:text-[#1F4788] font-medium">Home</a>
              <a href="#problem" className="text-gray-700 hover:text-[#1F4788] font-medium">Vision</a>
              <a href="#products" className="text-gray-700 hover:text-[#1F4788] font-medium">Products</a>
              <a href="#projections" className="text-gray-700 hover:text-[#1F4788] font-medium">Projections</a>
              <a href="#roadmap" className="text-gray-700 hover:text-[#1F4788] font-medium">Roadmap</a>
            </div>

            <div className="hidden md:flex space-x-4">
              <button className="px-6 py-2 border-2 border-[#1F4788] text-[#1F4788] rounded-lg font-semibold hover:bg-[#1F4788] hover:text-white transition">
                Investor Login
              </button>
              <button className="px-6 py-2 bg-[#00D084] text-white rounded-lg font-semibold hover:bg-[#00B86D] transition">
                Join AMKA
              </button>
            </div>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              <a href="#hero" className="block py-2 text-gray-700 hover:text-[#1F4788]">Home</a>
              <a href="#problem" className="block py-2 text-gray-700 hover:text-[#1F4788]">Vision</a>
              <a href="#products" className="block py-2 text-gray-700 hover:text-[#1F4788]">Products</a>
              <a href="#projections" className="block py-2 text-gray-700 hover:text-[#1F4788]">Projections</a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative overflow-hidden bg-gradient-to-br from-[#1F4788] via-[#2E5C8A] to-[#1F4788] text-white py-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00D084] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#D4A574] rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-6">
                <span className="text-[#00D084] font-semibold text-sm tracking-widest uppercase">Wake Up Your Money</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Financial Freedom for 400 Million Informal Workers
              </h1>
              <p className="text-xl text-gray-100 mb-8 leading-relaxed">
                AMKA transforms how Africa's informal economy accesses wealth. From transaction tracking to lending, savings, investment, insurance, and political power—all via WhatsApp.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-[#00D084] text-[#1F4788] rounded-lg font-bold text-lg hover:bg-white transition">
                  Explore the Vision
                </button>
                <button className="px-8 py-4 border-2 border-white text-white rounded-lg font-bold text-lg hover:bg-white hover:text-[#1F4788] transition">
                  Watch Demo
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="text-center">
                  <div className="text-6xl font-bold text-[#00D084] mb-2">
                    {Math.floor(workerCount / 1000000).toLocaleString()}M+
                  </div>
                  <p className="text-xl text-gray-100">Invisible Workers to Transform</p>
                  
                  <div className="mt-8 grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-[#D4A574]">R2T+</div>
                      <p className="text-sm text-gray-100 mt-1">Annual Economy</p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-[#00D084]">0%</div>
                      <p className="text-sm text-gray-100 mt-1">Bank Access</p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-[#FFD93D]">30+</div>
                      <p className="text-sm text-gray-100 mt-1">Countries (2030)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#1F4788] mb-6">The Core Problem</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-6 h-6 bg-[#FF6B6B] rounded-full mt-1"></div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">Financial Invisibility</h3>
                    <p className="text-gray-700">400M informal workers generate R2+ trillion annually but are completely invisible to formal financial systems.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-6 h-6 bg-[#FF6B6B] rounded-full mt-1"></div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">Zero Credit Access</h3>
                    <p className="text-gray-700">Banks demand proof of income (bank statements, tax records). Informal workers can't provide this, so they're locked out.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-6 h-6 bg-[#FF6B6B] rounded-full mt-1"></div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">Economic Entrapment</h3>
                    <p className="text-gray-700">Traders earn enough to scale but can't access capital. Growth is blocked. Loan sharks charge 45%+ rates (predatory).</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-6 h-6 bg-[#FF6B6B] rounded-full mt-1"></div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">No Risk Mitigation</h3>
                    <p className="text-gray-700">No insurance. One accident = family devastation. No savings. No investment. No wealth building pathways.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-[#FF6B6B]">
              <div className="text-5xl font-bold text-[#FF6B6B] mb-4">R45%</div>
              <p className="text-gray-700 mb-6">Interest rate from loan sharks—the only option currently available to informal workers who need capital.</p>
              
              <div className="bg-gray-50 rounded-lg p-6">
                <p className="font-semibold text-gray-900 mb-4">Example: Maria (Street Vendor)</p>
                <p className="text-sm text-gray-700 mb-3">• Earns R500/day (R150K/year)</p>
                <p className="text-sm text-gray-700 mb-3">• Needs R10K to expand stock</p>
                <p className="text-sm text-gray-700 mb-3">• Banks say "no" (no bank account)</p>
                <p className="text-sm text-gray-700 mb-3">• Loan shark charges R4,500/year (45%)</p>
                <p className="text-sm font-bold text-[#FF6B6B] mt-4">Result: Maria stays small. Her family doesn't progress. Wealth can't be built.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1F4788] mb-4">The AMKA Solution</h2>
            <p className="text-xl text-gray-700">A complete financial ecosystem powered by WhatsApp and AI</p>
          </div>

          <div className="bg-gradient-to-br from-[#1F4788] to-[#2E5C8A] text-white rounded-2xl p-12">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl mb-3">📱</div>
                <h3 className="font-bold mb-2">Step 1: Track</h3>
                <p className="text-sm text-gray-100">Users text AMKA their daily income/expenses on WhatsApp (already in their pocket)</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">🤖</div>
                <h3 className="font-bold mb-2">Step 2: Verify</h3>
                <p className="text-sm text-gray-100">Fine-tuned AI recognizes transactions, extracts amounts, builds 30-day income history</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">🏦</div>
                <h3 className="font-bold mb-2">Step 3: Connect</h3>
                <p className="text-sm text-gray-100">AMKA presents verified data to banks. Banks approve loans based on real income proof</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">🚀</div>
                <h3 className="font-bold mb-2">Step 4: Scale</h3>
                <p className="text-sm text-gray-100">Worker gets better rates (18% vs 45%), business expands, wealth builds</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1F4788] mb-4">7 Powerful Products</h2>
            <p className="text-xl text-gray-700">Complete financial ecosystem for informal workers</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productData.map((product, idx) => {
              const Icon = product.icon;
              return (
                <div key={idx} className="bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden border-t-4" style={{ borderTopColor: product.color }}>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{product.name}</h3>
                        <p className="text-sm text-gray-600">{product.subtitle}</p>
                      </div>
                      <Icon size={32} style={{ color: product.color }} />
                    </div>

                    <p className="text-gray-700 mb-4 text-sm">{product.description}</p>

                    <div className="mb-4 p-3 rounded-lg" style={{ backgroundColor: product.color + '20' }}>
                      <p className="text-xs text-gray-600">Year 3 Revenue</p>
                      <p className="text-lg font-bold" style={{ color: product.color }}>{product.revenue}</p>
                    </div>

                    <div className="space-y-2">
                      {product.benefits.map((benefit, bidx) => (
                        <div key={bidx} className="flex items-center space-x-2 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: product.color }}></div>
                          <span className="text-gray-700">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 p-8 bg-white rounded-xl border-2 border-[#00D084]">
            <h3 className="text-2xl font-bold text-[#1F4788] mb-4">Why This Works Together</h3>
            <p className="text-gray-700 mb-4">Each product feeds the others:</p>
            <div className="space-y-2 text-sm text-gray-700">
              <p><strong>Tracking (AMKA)</strong> → enables Credit (banks trust data)</p>
              <p><strong>Credit</strong> → enables Savings (deposits fund lending)</p>
              <p><strong>Savings</strong> → enables Collective (groups save together)</p>
              <p><strong>Collective</strong> → enables Supply Finance (bulk power)</p>
              <p><strong>Tracking + Credit</strong> → enables Insurance (data verifies claims)</p>
              <p><strong>All products</strong> → require Academy (financial literacy)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Financial Projections */}
      <section id="projections" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1F4788] mb-4">Financial Projections</h2>
            <p className="text-xl text-gray-700">Path to sustainable profitability and scale</p>
          </div>

          <div className="bg-gray-50 rounded-xl p-8 mb-8">
            <div className="flex justify-around text-center mb-12">
              {comparisonMetrics.map((metric, idx) => (
                <div key={idx} className="flex-1">
                  <p className="font-bold text-gray-900 mb-4">{metric.label}</p>
                  <div className="space-y-2">
                    <div className="text-sm"><span className="text-gray-600">2026:</span> <span className="font-bold text-[#1F4788]">{metric['2026']}</span></div>
                    <div className="text-sm"><span className="text-gray-600">2027:</span> <span className="font-bold text-[#00D084]">{metric['2027']}</span></div>
                    <div className="text-sm"><span className="text-gray-600">2028:</span> <span className="font-bold text-[#FF6B6B]">{metric['2028']}</span></div>
                    <div className="text-sm"><span className="text-gray-600">2030:</span> <span className="font-bold text-[#D4A574]">{metric['2030']}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-bold text-[#1F4788] mb-4">Revenue Growth</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={financialData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="revenue" stroke="#1F4788" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-bold text-[#1F4788] mb-4">User Growth</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={financialData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="users" fill="#00D084" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#1F4788] to-[#2E5C8A] text-white rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-6">Key Metrics by Year 3 (2028)</h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div>
                <p className="text-gray-200 mb-2">Active Users</p>
                <p className="text-4xl font-bold">1M</p>
              </div>
              <div>
                <p className="text-gray-200 mb-2">Annual Revenue</p>
                <p className="text-4xl font-bold">R475M</p>
              </div>
              <div>
                <p className="text-gray-200 mb-2">Annual Profit</p>
                <p className="text-4xl font-bold">R325M</p>
              </div>
              <div>
                <p className="text-gray-200 mb-2">Profitability</p>
                <p className="text-4xl font-bold">68%</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1F4788] mb-4">24-Month Roadmap to Scale</h2>
            <p className="text-xl text-gray-700">Clear path from MVP to profitable platform</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {roadmapData.map((milestone, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 border-l-4" style={{ borderLeftColor: idx % 2 === 0 ? '#1F4788' : '#00D084' }}>
                <p className="font-bold text-gray-600 text-sm mb-1">{milestone.quarter}</p>
                <h3 className="text-lg font-bold text-[#1F4788] mb-4">{milestone.phase}</h3>
                <ul className="space-y-2">
                  {milestone.items.map((item, iidx) => (
                    <li key={iidx} className="flex items-start space-x-2 text-sm">
                      <ChevronRight size={16} className="flex-shrink-0 mt-0.5" style={{ color: idx % 2 === 0 ? '#1F4788' : '#00D084' }} />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competitive Advantages */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-[#1F4788] mb-12 text-center">6 Defensible Moats</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-[#1F4788]/10 to-[#D4A574]/10 rounded-xl p-8 border-l-4 border-[#1F4788]">
              <h3 className="font-bold text-[#1F4788] mb-3">1. Data Moat</h3>
              <p className="text-gray-700">AMKA has 30-day verified transaction data on millions of users. Nobody else can build this in 5 years. It's the foundation for everything.</p>
            </div>

            <div className="bg-gradient-to-br from-[#00D084]/10 to-[#4ECDC4]/10 rounded-xl p-8 border-l-4 border-[#00D084]">
              <h3 className="font-bold text-[#00D084] mb-3">2. Trust Moat</h3>
              <p className="text-gray-700">WhatsApp already in their pocket. Proven product working today. Genuine commitment to informal workers. Can't be replicated.</p>
            </div>

            <div className="bg-gradient-to-br from-[#FF6B6B]/10 to-[#FFD93D]/10 rounded-xl p-8 border-l-4 border-[#FF6B6B]">
              <h3 className="font-bold text-[#FF6B6B] mb-3">3. Network Effects</h3>
              <p className="text-gray-700">Each product makes others more valuable. Credit → Savings → Collective → Supply Finance. Platform grows stronger over time.</p>
            </div>

            <div className="bg-gradient-to-br from-[#A78BFA]/10 to-[#4ECDC4]/10 rounded-xl p-8 border-l-4 border-[#A78BFA]">
              <h3 className="font-bold text-[#A78BFA] mb-3">4. Regulatory Moat</h3>
              <p className="text-gray-700">First-mover advantage. Regulated early. Most competitors won't be able to enter. Government partnerships create policy tailwind.</p>
            </div>

            <div className="bg-gradient-to-br from-[#FB923C]/10 to-[#D4A574]/10 rounded-xl p-8 border-l-4 border-[#FB923C]">
              <h3 className="font-bold text-[#FB923C] mb-3">5. Founder-Market Fit</h3>
              <p className="text-gray-700">You lived the problem, not studied it. Understand the language, have community's trust, won't compromise on impact for exit.</p>
            </div>

            <div className="bg-gradient-to-br from-[#4ECDC4]/10 to-[#00D084]/10 rounded-xl p-8 border-l-4 border-[#4ECDC4]">
              <h3 className="font-bold text-[#4ECDC4] mb-3">6. Infrastructure Moat</h3>
              <p className="text-gray-700">Fine-tuned AI + WhatsApp integration + Financial products. Complex, integrated system creates high switching cost.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision 2030 */}
      <section className="py-20 bg-gradient-to-br from-[#1F4788] to-[#2E5C8A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-12 text-center">The Vision: 2030</h2>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="text-3xl">✅</div>
                <div>
                  <h3 className="font-bold text-lg mb-2">100M+ Users</h3>
                  <p className="text-gray-100">Across 30+ African countries, all with access to financial services</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="text-3xl">✅</div>
                <div>
                  <h3 className="font-bold text-lg mb-2">R10B+ Annual Revenue</h3>
                  <p className="text-gray-100">Diversified across 7 products, sustainable and growing</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="text-3xl">✅</div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Licensed Bank Status</h3>
                  <p className="text-gray-100">Africa's first informal economy bank, regulated and trusted</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="text-3xl">✅</div>
                <div>
                  <h3 className="font-bold text-lg mb-2">R300B+ Loans Facilitated</h3>
                  <p className="text-gray-100">Real capital flowing to informal workers, enabling growth</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="text-3xl">✅</div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Political Force</h3>
                  <p className="text-gray-100">500K organized traders with collective bargaining power</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="text-3xl">✅</div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Unicorn Valuation</h3>
                  <p className="text-gray-100">R40-60B valuation, aligned founder, decade-long compounding</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center p-8 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
            <p className="text-xl mb-4">By 2030, AMKA will be:</p>
            <h3 className="text-3xl font-bold">
              The Financial Operating System of Africa's Informal Economy
            </h3>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-[#1F4788] mb-12 text-center">Building the Team</h2>

          <div className="bg-gray-50 rounded-xl p-8 mb-8">
            <h3 className="font-bold text-[#1F4788] mb-6 text-lg">Year 1 Hiring Plan</h3>
            <div className="grid md:grid-cols-5 gap-6">
              <div className="text-center">
                <div className="text-4xl mb-3">👤</div>
                <p className="font-bold text-gray-900">You</p>
                <p className="text-sm text-gray-600">CEO/Founder</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">🏗️</div>
                <p className="font-bold text-gray-900">VP Product</p>
                <p className="text-sm text-gray-600">Product Roadmap</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">⚙️</div>
                <p className="font-bold text-gray-900">VP Engineering</p>
                <p className="text-sm text-gray-600">Tech Infrastructure</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">💰</div>
                <p className="font-bold text-gray-900">VP Finance</p>
                <p className="text-sm text-gray-600">Banking & Compliance</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">📈</div>
                <p className="font-bold text-gray-900">Head of Growth</p>
                <p className="text-sm text-gray-600">Marketing & Partnerships</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#1F4788] to-[#2E5C8A] text-white rounded-xl p-8">
            <h3 className="font-bold text-lg mb-4">Immediate Next Steps</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <span className="text-[#00D084] font-bold">1.</span>
                <span>Complete Presidential Submission by June 30, 2026</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-[#00D084] font-bold">2.</span>
                <span>Recruit banking expert advisor (legitimacy with financial institutions)</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-[#00D084] font-bold">3.</span>
                <span>Start Series Seed fundraising (R5-10M target)</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-[#00D084] font-bold">4.</span>
                <span>Launch AMKA Credit pilot with first bank partners</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#00D084] to-[#00B86D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Join the Movement</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            We're building the financial operating system for 400 million informal workers. Whether you're an investor, partner, or future team member—there's a place for you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-[#00D084] rounded-lg font-bold text-lg hover:bg-gray-100 transition">
              📧 Investor Pitch Deck
            </button>
            <button className="px-8 py-4 border-2 border-white text-white rounded-lg font-bold text-lg hover:bg-white/10 transition">
              🤝 Partnership Inquiries
            </button>
            <button className="px-8 py-4 bg-[#1F4788] text-white rounded-lg font-bold text-lg hover:bg-[#2E5C8A] transition">
              💼 Join Our Team
            </button>
          </div>

          <div className="mt-12 text-white/80 text-sm">
            <p>AMKA Finance | Building financial freedom across Africa</p>
            <p>📧 hello@amkafinance.com | 🔗 GitHub: github.com/Muller007/amka-ai</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1F4788] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white">AMKA Credit</a></li>
                <li><a href="#" className="hover:text-white">AMKA Save</a></li>
                <li><a href="#" className="hover:text-white">AMKA Invest</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Vision</a></li>
                <li><a href="#" className="hover:text-white">Press</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white">Documentation</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">FAQs</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Connect</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white">Twitter</a></li>
                <li><a href="#" className="hover:text-white">LinkedIn</a></li>
                <li><a href="#" className="hover:text-white">GitHub</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-sm text-gray-300 text-center">
            <p>&copy; 2026 AMKA Finance. All rights reserved. | Making 400M invisible workers visible and creditworthy.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AMKAWebsite;