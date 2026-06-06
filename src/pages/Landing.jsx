import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen, PenTool, Wallet, Users, Crown, Briefcase, Shield, Bot, ChevronDown, ChevronRight, Star, ArrowRight, Check, Zap, TrendingUp, Award } from 'lucide-react';
import { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Avatar from '../components/common/Avatar';
import { mockSuccessStories, mockFAQ } from '../data/mockData';

const fadeUp = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5 } };

const features = [
  { icon: BookOpen, title: 'Learning Hub', desc: 'Access notes, videos, coding tutorials, and an AI study assistant — all free.' },
  { icon: PenTool, title: 'Create & Earn', desc: 'Upload your study content and earn from every download and view.' },
  { icon: Users, title: 'Study Groups', desc: 'Join collaborative study groups with live rooms and discussion feeds.' },
  { icon: Briefcase, title: 'Project Marketplace', desc: 'Get paid freelance projects from real companies while studying.' },
  { icon: Shield, title: 'Verified Profiles', desc: 'Stand out with a college-verified professional profile.' },
  { icon: Bot, title: 'AI Study Assistant', desc: 'Get instant answers and explanations powered by AI.' },
];

const steps = [
  { step: '01', title: 'Sign Up Free', desc: 'Create your account in 30 seconds with your college email.' },
  { step: '02', title: 'Get Verified', desc: 'Upload your college ID to become a verified student.' },
  { step: '03', title: 'Learn & Create', desc: 'Access study materials and upload your own content to earn.' },
  { step: '04', title: 'Get Hired', desc: 'Build your portfolio and get discovered by top recruiters.' },
];

const premiumFeatures = ['Professional Profile', 'Recruiter Visibility', 'Project Marketplace Access', 'Verified Portfolio Badge', 'Priority Applications', 'Analytics Dashboard'];

export default function Landing() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 gradient-bg opacity-5 dark:opacity-10" />
        <div className="absolute top-40 -left-40 w-80 h-80 bg-primary-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -right-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
        
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-950/50 border border-primary-200 dark:border-primary-800 mb-6">
            <Zap className="w-4 h-4 text-primary-500" />
            <span className="text-sm font-medium text-primary-600 dark:text-primary-400">Join 50,000+ students across India</span>
          </div>
          <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-extrabold text-surface-900 dark:text-white leading-tight mb-6">
            Learn. Create. Earn.{' '}
            <span className="gradient-text">Get Hired.</span>
          </h1>
          <p className="text-xl text-surface-500 dark:text-surface-400 max-w-2xl mx-auto mb-10">
            India's largest verified student ecosystem. Build your portfolio, earn from your knowledge, and get discovered by top recruiters.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/signup"><Button size="lg" icon={ArrowRight}>Join Free</Button></Link>
            <a href="#features"><Button variant="secondary" size="lg">Explore Features</Button></a>
          </div>

          <div className="mt-16 flex items-center justify-center gap-8 flex-wrap">
            {[['50K+', 'Students'], ['1M+', 'Downloads'], ['₹2Cr+', 'Earned'], ['500+', 'Companies']].map(([num, label]) => (
              <div key={label} className="text-center">
                <p className="text-2xl font-heading font-bold text-surface-800 dark:text-white">{num}</p>
                <p className="text-sm text-surface-500">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="section-title mb-4">Everything you need to <span className="gradient-text">succeed</span></h2>
            <p className="section-subtitle mx-auto">One platform for learning, earning, collaborating, and getting hired.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="h-full">
                  <div className="w-12 h-12 rounded-xl gradient-bg-subtle flex items-center justify-center mb-4">
                    <f.icon className="w-6 h-6 text-primary-500" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-surface-800 dark:text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-surface-500 dark:text-surface-400 leading-relaxed">{f.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 px-4 gradient-bg-subtle">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="section-title mb-4">How it <span className="gradient-text">works</span></h2>
            <p className="section-subtitle mx-auto">Get started in minutes and unlock your potential.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <motion.div key={s.step} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="text-center">
                <div className="w-16 h-16 rounded-2xl gradient-bg text-white font-heading font-bold text-xl flex items-center justify-center mx-auto mb-4">{s.step}</div>
                <h3 className="font-heading font-semibold text-lg mb-2 text-surface-800 dark:text-white">{s.title}</h3>
                <p className="text-sm text-surface-500 dark:text-surface-400">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="section-title mb-4">Student <span className="gradient-text">success stories</span></h2>
            <p className="section-subtitle mx-auto">Real students, real results.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {mockSuccessStories.map((s, i) => (
              <motion.div key={s.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <Avatar name={s.name} size="md" />
                    <div>
                      <p className="font-semibold text-surface-800 dark:text-white">{s.name}</p>
                      <p className="text-xs text-surface-500">{s.college}</p>
                    </div>
                  </div>
                  <p className="text-sm text-surface-600 dark:text-surface-400 mb-3 leading-relaxed">{s.story}</p>
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map(n => <Star key={n} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                  </div>
                  <p className="mt-2 text-sm font-semibold text-accent-500">{s.earnings}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-4 gradient-bg-subtle">
        <div className="max-w-4xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="section-title mb-4">Simple, <span className="gradient-text">transparent</span> pricing</h2>
            <p className="section-subtitle mx-auto">Start free. Upgrade when you're ready to go pro.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <Card hover={false} className="border-2 border-surface-200 dark:border-surface-700">
              <h3 className="font-heading font-bold text-xl mb-2">Free</h3>
              <p className="text-3xl font-heading font-bold mb-1">₹0<span className="text-sm font-normal text-surface-500">/forever</span></p>
              <p className="text-sm text-surface-500 mb-6">Perfect for getting started</p>
              <ul className="space-y-3 mb-8">
                {['Learning Hub Access', 'Content Upload & Earn', 'Study Groups', 'AI Study Assistant', 'Basic Profile'].map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-surface-600 dark:text-surface-400"><Check className="w-4 h-4 text-accent-500 flex-shrink-0" />{f}</li>
                ))}
              </ul>
              <Link to="/signup"><Button variant="outline" className="w-full">Get Started</Button></Link>
            </Card>

            <Card hover={false} className="border-2 border-primary-500 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-primary-500 text-white text-xs font-semibold px-3 py-1 rounded-bl-xl">POPULAR</div>
              <div className="flex items-center gap-2 mb-2">
                <Crown className="w-5 h-5 text-primary-500" />
                <h3 className="font-heading font-bold text-xl">Premium</h3>
              </div>
              <p className="text-3xl font-heading font-bold mb-1">₹99<span className="text-sm font-normal text-surface-500">/month</span></p>
              <p className="text-sm text-surface-500 mb-6">For serious students</p>
              <ul className="space-y-3 mb-8">
                {premiumFeatures.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-surface-600 dark:text-surface-400"><Check className="w-4 h-4 text-primary-500 flex-shrink-0" />{f}</li>
                ))}
              </ul>
              <Link to="/premium"><Button className="w-full">Upgrade to Premium</Button></Link>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="section-title mb-4">Frequently asked <span className="gradient-text">questions</span></h2>
          </motion.div>
          <div className="space-y-3">
            {mockFAQ.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-5 rounded-2xl bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700 text-left hover:shadow-card transition-all">
                  <span className="font-medium text-surface-800 dark:text-white pr-4">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-surface-400 flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="px-5 pb-5 pt-2 bg-white dark:bg-surface-800 border border-t-0 border-surface-200 dark:border-surface-700 rounded-b-2xl -mt-2">
                    <p className="text-sm text-surface-500 dark:text-surface-400 leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4">
        <motion.div {...fadeUp} className="max-w-4xl mx-auto gradient-bg rounded-3xl p-12 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-10 left-10 w-40 h-40 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-10 w-60 h-60 bg-purple-300 rounded-full blur-3xl" />
          </div>
          <div className="relative z-10">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Ready to start your journey?</h2>
            <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">Join thousands of students already learning, earning, and building their careers on StudentHub.</p>
            <Link to="/signup"><Button size="lg" variant="outline" className="!border-white !text-white hover:!bg-white/20">Join StudentHub Free <ArrowRight className="w-5 h-5" /></Button></Link>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
