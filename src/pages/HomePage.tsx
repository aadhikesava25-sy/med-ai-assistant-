import { Link } from 'react-router-dom';
import { Activity, Pill, Search, MessageCircle, Shield, Clock, Brain, Heart, Stethoscope, Users, Star, ArrowRight, Zap, BookOpen, Headphones } from 'lucide-react';

export function HomePage() {
  const features = [
    {
      icon: Search,
      title: 'Symptom Search',
      desc: 'Search from 50+ symptoms and get accurate medication recommendations instantly.',
      color: 'from-blue-500 to-indigo-600',
      shadow: 'shadow-blue-200',
    },
    {
      icon: Pill,
      title: 'Medication Database',
      desc: '50 thoroughly researched medications with complete details, dosage, and precautions.',
      color: 'from-emerald-500 to-teal-600',
      shadow: 'shadow-emerald-200',
    },
    {
      icon: MessageCircle,
      title: 'AI Chatbot',
      desc: 'Chat with our AI assistant 24/7 for instant medication information and guidance.',
      color: 'from-purple-500 to-violet-600',
      shadow: 'shadow-purple-200',
    },
    {
      icon: Shield,
      title: 'Secure Profile',
      desc: 'Store your medical records and reports securely with easy edit access anytime.',
      color: 'from-orange-500 to-red-500',
      shadow: 'shadow-orange-200',
    },
  ];

  const stats = [
    { number: '50+', label: 'Medications', icon: Pill },
    { number: '50+', label: 'Symptoms', icon: Stethoscope },
    { number: '24/7', label: 'Available', icon: Clock },
    { number: '100%', label: 'Accurate', icon: Star },
  ];

  const howItWorks = [
    { step: '01', title: 'Select Symptoms', desc: 'Choose your symptoms from our comprehensive list of 50+ symptoms', icon: Search },
    { step: '02', title: 'Get Recommendations', desc: 'Our system matches symptoms with the most accurate medications', icon: Brain },
    { step: '03', title: 'View Details', desc: 'Read complete information about dosage, side effects, and precautions', icon: BookOpen },
    { step: '04', title: 'Chat for Help', desc: 'Use our AI chatbot for any additional questions about medicines', icon: Headphones },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-900 via-teal-800 to-cyan-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                <Zap className="w-4 h-4 text-yellow-400" />
                <span>AI-Powered Drug Recommendation System</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
                Your Smart
                <span className="block bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
                  Medical Assistant
                </span>
              </h1>
              <p className="text-lg text-emerald-100/80 max-w-lg leading-relaxed">
                Get accurate medication recommendations based on your symptoms. Our comprehensive database of 50+ medicines helps you find the right treatment with detailed information about dosage, side effects, and precautions.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/medication"
                  className="inline-flex items-center gap-2 bg-white text-emerald-900 px-8 py-3.5 rounded-xl font-semibold hover:bg-emerald-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                  Find Medication
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/chatbot"
                  className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-white/10 transition-all backdrop-blur-sm"
                >
                  <MessageCircle className="w-5 h-5" />
                  Ask Chatbot
                </Link>
              </div>
            </div>

            {/* Hero illustration */}
            <div className="hidden md:flex justify-center">
              <div className="relative">
                <div className="w-80 h-80 bg-gradient-to-br from-emerald-400/20 to-cyan-400/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/10">
                  <div className="w-60 h-60 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-full flex items-center justify-center border border-white/10">
                    <div className="w-40 h-40 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center shadow-2xl shadow-emerald-500/30">
                      <Activity className="w-20 h-20 text-white" />
                    </div>
                  </div>
                </div>
                {/* Floating cards */}
                <div className="absolute -top-4 -right-4 bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/20 animate-bounce" style={{ animationDuration: '3s' }}>
                  <Heart className="w-8 h-8 text-red-400" />
                </div>
                <div className="absolute -bottom-4 -left-4 bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/20 animate-bounce" style={{ animationDuration: '2.5s', animationDelay: '0.5s' }}>
                  <Pill className="w-8 h-8 text-emerald-300" />
                </div>
                <div className="absolute top-1/2 -right-8 bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/20 animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '1s' }}>
                  <Stethoscope className="w-8 h-8 text-cyan-300" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative -mt-12 z-10 max-w-5xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 border border-gray-100">
          {stats.map((stat, i) => (
            <div key={i} className="text-center p-4">
              <stat.icon className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
              <div className="text-3xl font-extrabold text-gray-900">{stat.number}</div>
              <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Brain className="w-4 h-4" />
            About Our System
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Drug Recommendation System
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Med AI Assistant is an intelligent drug recommendation system designed to help users identify appropriate medications based on their symptoms. Built as a college project, it combines a comprehensive medication database with an AI-powered chatbot for 24/7 assistance.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 ${feature.shadow} shadow-lg group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gradient-to-br from-gray-50 to-emerald-50/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Finding the right medication is easy with our step-by-step process
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {howItWorks.map((item, i) => (
              <div key={i} className="relative text-center group">
                {i < 3 && (
                  <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-emerald-300 to-transparent" />
                )}
                <div className="relative inline-flex items-center justify-center w-24 h-24 bg-white rounded-2xl shadow-lg shadow-emerald-100 mb-6 group-hover:shadow-xl transition-all group-hover:-translate-y-1 border border-emerald-100">
                  <item.icon className="w-10 h-10 text-emerald-600" />
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-3xl p-12 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0aDR2NGgtNHpNMjAgMzRoNHY0aC00ek0zNiAxOGg0djRoLTR6TTIwIDE4aDR2NGgtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-50" />
          <div className="relative">
            <Users className="w-16 h-16 mx-auto mb-6 text-emerald-200" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Find Your Medication?</h2>
            <p className="text-emerald-100 max-w-xl mx-auto mb-8 text-lg">
              Start searching symptoms, explore our comprehensive medication database, or chat with our AI assistant for personalized guidance.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/medication"
                className="inline-flex items-center gap-2 bg-white text-emerald-700 px-8 py-3.5 rounded-xl font-semibold hover:bg-emerald-50 transition-all shadow-lg"
              >
                <Search className="w-5 h-5" />
                Search Medications
              </Link>
              <Link
                to="/chatbot"
                className="inline-flex items-center gap-2 border-2 border-white/50 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-white/10 transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                Chat with AI
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-white font-bold">Med AI Assistant</span>
                <p className="text-xs text-gray-500">Drug Recommendation System</p>
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-sm">A College Student Project © 2024</p>
              <p className="text-xs text-gray-600 mt-1">
                ⚕️ Disclaimer: This is for educational purposes. Always consult a healthcare professional.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
