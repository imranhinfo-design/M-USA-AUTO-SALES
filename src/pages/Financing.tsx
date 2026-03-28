import { motion } from 'motion/react';
import { ShieldCheck, Zap, Heart, Star, CheckCircle2, ArrowRight, DollarSign, FileText, BadgeCheck } from 'lucide-react';
import { useState, FormEvent } from 'react';

export default function Financing() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    income: '',
    creditScore: 'Good (670-739)',
    message: ''
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert('Application submitted successfully! Our team will contact you shortly.');
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto w-full min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Left Side: Info */}
        <div className="space-y-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <span className="text-brand-accent font-bold uppercase tracking-widest text-sm">Financing Options</span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight">
              Simple, <span className="italic">Fast</span> & No-Hassle
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl font-light leading-relaxed">
              We believe everyone deserves a quality vehicle. Our financing team works with all credit types to find the best plan for your budget.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {[
              { icon: Zap, title: 'Instant Approval', desc: 'Get a decision in minutes, not days.' },
              { icon: ShieldCheck, title: 'Secure Process', desc: 'Your data is protected with industry-standard encryption.' },
              { icon: DollarSign, title: 'Low Down Payments', desc: 'Flexible options starting from $500 down.' },
              { icon: Heart, title: 'All Credit Welcome', desc: 'Bad credit, no credit, or bankruptcy - we can help.' }
            ].map((item, idx) => (
              <motion.div 
                key={item.title} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + (idx * 0.1), duration: 0.5 }}
                className="space-y-3 p-6 bg-[#1a1a1a] rounded-3xl border border-white/10 shadow-sm hover:shadow-md transition-all group"
              >
                <div className="bg-brand-accent/10 p-3 rounded-2xl w-fit group-hover:bg-brand-accent transition-colors">
                  <item.icon className="text-brand-accent group-hover:text-white" size={24} />
                </div>
                <h3 className="font-serif text-xl font-bold text-white">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="bg-[#0a0a0a] text-white p-10 rounded-[40px] space-y-6 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
            <div className="flex items-center gap-4">
              <div className="bg-brand-accent p-3 rounded-2xl">
                <BadgeCheck className="text-white" size={32} />
              </div>
              <h3 className="font-serif text-2xl font-bold text-white">Why Finance With Us?</h3>
            </div>
            <ul className="space-y-4">
              {[
                'Competitive interest rates',
                'Flexible repayment terms',
                'No hidden fees or surprises',
                'Build your credit score with on-time payments',
                'Trade-in your old vehicle for a down payment'
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-gray-300">
                  <CheckCircle2 className="text-brand-accent shrink-0" size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Right Side: Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-[#1a1a1a] p-10 md:p-16 rounded-[60px] shadow-xl border border-white/10 relative"
        >
          <div className="space-y-8">
            <div className="space-y-2">
              <h2 className="text-3xl font-serif font-bold text-white">Quick Application</h2>
              <p className="text-gray-400">Fill out the form below to get started. No impact on your credit score for initial pre-approval.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">First Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 sm:px-6 sm:py-4 bg-white/5 text-white rounded-2xl border-none focus:ring-2 focus:ring-brand-accent transition-all placeholder:text-gray-500"
                    placeholder="John"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Last Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 sm:px-6 sm:py-4 bg-white/5 text-white rounded-2xl border-none focus:ring-2 focus:ring-brand-accent transition-all placeholder:text-gray-500"
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Email Address</label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 sm:px-6 sm:py-4 bg-white/5 text-white rounded-2xl border-none focus:ring-2 focus:ring-brand-accent transition-all placeholder:text-gray-500"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Phone Number</label>
                <input
                  type="tel"
                  required
                  className="w-full px-4 py-3 sm:px-6 sm:py-4 bg-white/5 text-white rounded-2xl border-none focus:ring-2 focus:ring-brand-accent transition-all placeholder:text-gray-500"
                  placeholder="(555) 000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Estimated Credit Score</label>
                <select
                  className="w-full px-4 py-3 sm:px-6 sm:py-4 bg-white/5 text-white rounded-2xl border-none focus:ring-2 focus:ring-brand-accent transition-all appearance-none cursor-pointer placeholder:text-gray-500"
                  value={formData.creditScore}
                  onChange={(e) => setFormData({ ...formData, creditScore: e.target.value })}
                >
                  <option className="bg-[#1a1a1a]">Excellent (740-850)</option>
                  <option className="bg-[#1a1a1a]">Good (670-739)</option>
                  <option className="bg-[#1a1a1a]">Fair (580-669)</option>
                  <option className="bg-[#1a1a1a]">Poor (300-579)</option>
                  <option className="bg-[#1a1a1a]">No Credit History</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Monthly Income</label>
                <input
                  type="text"
                  required
                  className="w-full px-6 py-4 bg-white/5 text-white rounded-2xl border-none focus:ring-2 focus:ring-brand-accent transition-all"
                  placeholder="$3,000+"
                  value={formData.income}
                  onChange={(e) => setFormData({ ...formData, income: e.target.value })}
                />
              </div>

              <button type="submit" className="w-full btn-primary py-5 text-lg flex items-center justify-center gap-3">
                <FileText size={20} />
                Submit Application
                <ArrowRight size={20} />
              </button>
              
              <p className="text-[10px] text-gray-400 text-center leading-relaxed">
                By clicking "Submit Application", you agree to our Terms of Service and Privacy Policy. 
                You authorize M USA Auto Sales to contact you regarding your application.
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
