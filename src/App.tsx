import { useState, useEffect } from 'react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import alankitLogo from 'figma:asset/db90129c927894a02baa0bb74f5064967cdf7687.png';
import { 
  Menu, 
  X, 
  ArrowRight,
  Building2,
  Users,
  Globe,
  Shield,
  TrendingUp,
  FileText,
  CreditCard,
  Heart,
  Cpu,
  Phone,
  Mail,
  MapPin,
  Search,
  Award,
  Zap,
  BarChart3,
  ChevronRight,
  Star,
  LogIn,
  CheckCircle2,
  BadgeCheck,
  LineChart,
  Activity,
  FileCheck,
  Landmark,
  Building,
  Briefcase,
  Newspaper,
  Download,
  HelpCircle,
  MessageCircle,
  MapPinned,
  Headphones,
  Calendar,
  Scale,
  GraduationCap,
  Stethoscope,
  HeartHandshake,
  Factory,
  DollarSign,
  PieChart,
  Target,
  Sparkles,
  ChevronDown,
  Play,
  CheckCircle
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showContactPopup, setShowContactPopup] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [stockPrice] = useState({ 
    symbol: 'ALANKIT',
    price: 42.50, 
    change: 1.25, 
    percent: 3.02,
    high: 43.20,
    low: 41.80,
    volume: '2.5M'
  });

  // Handle scroll for header shadow
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Show contact popup after 15 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContactPopup(true);
    }, 15000);
    
    return () => clearTimeout(timer);
  }, []);

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Hero carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const heroSlides = [
    {
      title: "India's Trusted",
      highlight: "Digital Partner",
      subtitle: "Empowering 100M+ customers with secure e-Governance & Financial Services",
      cta: "Get Started"
    },
    {
      title: "Complete Financial",
      highlight: "Ecosystem",
      subtitle: "Trading, Demat, Insurance, and Healthcare solutions under one roof",
      cta: "Explore Services"
    },
    {
      title: "30+ Years of",
      highlight: "Excellence",
      subtitle: "NSE/BSE listed company serving India and globally",
      cta: "Learn More"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Enhanced White Header */}
      <header className={`fixed top-0 left-0 right-0 bg-white z-50 transition-all duration-300 ${scrolled ? 'shadow-lg' : 'shadow-md'}`}>
        {/* NSE Stock Ticker Bar */}
        <div className="bg-gradient-to-r from-orange-600 via-red-600 to-orange-700 text-white text-xs py-2">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <BadgeCheck className="h-3 w-3 text-green-400" />
                  <span className="font-semibold">NSE & BSE Listed</span>
                </div>
                <div className="hidden md:block h-3 w-px bg-white/30"></div>
                <span className="hidden md:inline text-orange-100">30+ Years of Excellence</span>
              </div>
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <span className="font-semibold">NSE: {stockPrice.symbol}</span>
                  <span className="text-green-400 font-bold">₹{stockPrice.price}</span>
                  <span className="text-green-400 flex items-center">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    +{stockPrice.change} (+{stockPrice.percent}%)
                  </span>
                </div>
                <div className="hidden md:flex items-center space-x-3 text-xs">
                  <span>H: ₹{stockPrice.high}</span>
                  <span>L: ₹{stockPrice.low}</span>
                  <span>Vol: {stockPrice.volume}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Header - Enhanced Design */}
        <div className="bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center">
                <img 
                  src={alankitLogo} 
                  alt="Alankit Limited" 
                  className="h-14 w-auto"
                />
                <div className="hidden lg:block ml-4 pl-4 border-l border-gray-300">
                  <p className="text-xs text-gray-500">Trusted by</p>
                  <p className="text-sm font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">100M+ Customers</p>
                </div>
              </div>
              
              {/* Desktop Navigation */}
              <nav className="hidden lg:flex items-center space-x-1">
                <a href="#about" className="px-4 py-2 text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all font-medium">About</a>
                <a href="#verticals" className="px-4 py-2 text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all font-medium">Verticals</a>
                <a href="#services" className="px-4 py-2 text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all font-medium">Services</a>
                <a href="#investors" className="px-4 py-2 text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all font-medium">Investors</a>
                <a href="#contact" className="px-4 py-2 text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all font-medium">Contact</a>
              </nav>

              <div className="hidden lg:flex items-center space-x-3">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Search className="h-5 w-5 text-gray-600" />
                </button>
                <button className="flex items-center px-5 py-2.5 border-2 border-gray-300 rounded-lg hover:border-orange-600 hover:bg-orange-50 transition-all text-sm font-semibold text-gray-700 hover:text-orange-600">
                  <LogIn className="h-4 w-4 mr-2" />
                  Client Login
                </button>
                <a 
                  href="tel:+919717858585"
                  className="px-5 py-2.5 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg hover:from-orange-700 hover:to-red-700 transition-all text-sm font-semibold flex items-center shadow-md hover:shadow-lg"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  +91 9717858585
                </a>
              </div>

              <button 
                className="lg:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t shadow-lg">
            <nav className="px-4 py-4 space-y-2">
              <a href="#about" className="block px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-lg font-medium transition-colors">About</a>
              <a href="#verticals" className="block px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-lg font-medium transition-colors">Verticals</a>
              <a href="#services" className="block px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-lg font-medium transition-colors">Services</a>
              <a href="#investors" className="block px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-lg font-medium transition-colors">Investors</a>
              <a href="#contact" className="block px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-lg font-medium transition-colors">Contact</a>
              <div className="pt-3 space-y-2">
                <button className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg font-semibold">Client Login</button>
                <a href="tel:+919717858585" className="block w-full px-4 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white text-center rounded-lg font-semibold">Call Now</a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* 1. HERO SECTION - Modern Redesign with Carousel */}
      <section className="pt-32 lg:pt-36 pb-20 bg-gradient-to-br from-gray-50 via-orange-50/30 to-white relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-orange-200 to-red-200 rounded-full blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-orange-300 to-orange-100 rounded-full blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-red-200 to-orange-200 rounded-full blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content - Animated */}
            <div className="space-y-8">
              {/* Trust Badge */}
              <div className="flex flex-wrap gap-3 animate-fade-in-up">
                <div className="inline-flex items-center bg-white shadow-md px-4 py-2.5 rounded-full border border-orange-200">
                  <BadgeCheck className="h-5 w-5 mr-2 text-orange-600" />
                  <span className="text-sm font-semibold text-gray-900">NSE/BSE Listed</span>
                </div>
                <div className="inline-flex items-center bg-white shadow-md px-4 py-2.5 rounded-full border border-orange-200">
                  <Award className="h-5 w-5 mr-2 text-orange-600" />
                  <span className="text-sm font-semibold text-gray-900">30+ Years Legacy</span>
                </div>
                <div className="inline-flex items-center bg-white shadow-md px-4 py-2.5 rounded-full border border-orange-200">
                  <Users className="h-5 w-5 mr-2 text-orange-600" />
                  <span className="text-sm font-semibold text-gray-900">100M+ Customers</span>
                </div>
              </div>

              {/* Dynamic Headlines with Carousel */}
              <div className="relative h-64 animate-fade-in-up animation-delay-200">
                {heroSlides.map((slide, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-700 ${
                      currentSlide === index 
                        ? 'opacity-100 translate-x-0' 
                        : index < currentSlide 
                        ? 'opacity-0 -translate-x-full' 
                        : 'opacity-0 translate-x-full'
                    }`}
                  >
                    <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6">
                      {slide.title}
                      <span className="block bg-gradient-to-r from-orange-600 via-red-600 to-orange-700 bg-clip-text text-transparent mt-2">
                        {slide.highlight}
                      </span>
                    </h1>
                    <p className="text-xl lg:text-2xl text-gray-600 leading-relaxed">
                      {slide.subtitle}
                    </p>
                  </div>
                ))}
                
                {/* Carousel Indicators */}
                <div className="absolute -bottom-8 left-0 flex space-x-2">
                  {heroSlides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        currentSlide === index 
                          ? 'w-8 bg-gradient-to-r from-orange-600 to-red-600' 
                          : 'w-2 bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-8 animate-fade-in-up animation-delay-400">
                <button className="group px-8 py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl hover:from-orange-700 hover:to-red-700 transition-all shadow-lg hover:shadow-xl font-semibold text-lg flex items-center transform hover:-translate-y-0.5">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="group px-8 py-4 bg-white border-2 border-orange-600 text-orange-600 rounded-xl hover:bg-orange-50 transition-all shadow-md hover:shadow-lg font-semibold text-lg flex items-center">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Demo
                </button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 animate-fade-in-up animation-delay-600">
                <div className="text-center">
                  <p className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">10,000+</p>
                  <p className="text-sm text-gray-600 mt-1">Locations</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">5</p>
                  <p className="text-sm text-gray-600 mt-1">Countries</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">24/7</p>
                  <p className="text-sm text-gray-600 mt-1">Support</p>
                </div>
              </div>
            </div>

            {/* Right Visual - Modern Cards */}
            <div className="relative animate-fade-in-up animation-delay-800">
              {/* Main Image Card with Overlay */}
              <div className="relative">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1639416070357-6dc10225abec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYSUyMGRpZ2l0YWwlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2ODM3MTk2MXww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Digital India"
                    className="w-full h-[500px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent"></div>
                  
                  {/* Floating Service Cards on Image */}
                  <div className="absolute bottom-6 left-6 right-6 grid grid-cols-2 gap-3">
                    {[
                      { icon: FileText, name: 'PAN', color: 'from-orange-500 to-red-500' },
                      { icon: CreditCard, name: 'Aadhaar', color: 'from-red-500 to-orange-600' },
                      { icon: TrendingUp, name: 'Trading', color: 'from-orange-600 to-red-600' },
                      { icon: Shield, name: 'Insurance', color: 'from-red-600 to-orange-700' }
                    ].map((service, idx) => {
                      const Icon = service.icon;
                      return (
                        <button
                          key={idx}
                          className={`bg-white/95 backdrop-blur-sm p-4 rounded-xl hover:bg-white transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center space-x-3 group`}
                        >
                          <div className={`bg-gradient-to-br ${service.color} w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0`}>
                            <Icon className="h-5 w-5 text-white" />
                          </div>
                          <span className="font-bold text-gray-900 group-hover:text-orange-600 transition-colors">{service.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Floating Achievement Cards */}
                <div className="absolute -top-6 -left-6 bg-white rounded-2xl shadow-2xl p-6 animate-float">
                  <div className="flex items-center space-x-3">
                    <div className="bg-gradient-to-br from-green-500 to-emerald-600 w-12 h-12 rounded-xl flex items-center justify-center">
                      <CheckCircle className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">33M+</p>
                      <p className="text-sm text-gray-600">Aadhaar Enrolled</p>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-orange-600 to-red-600 rounded-2xl shadow-2xl p-6 text-white animate-float animation-delay-2000">
                  <div className="flex items-center space-x-3">
                    <Landmark className="h-12 w-12" />
                    <div>
                      <p className="text-2xl font-bold">RBI</p>
                      <p className="text-sm opacity-90">Authorized</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-8 w-8 text-gray-400" />
        </div>
      </section>

      {/* 2. QUICK SERVICE TILES - Floating Card Design */}
      <section id="services" className="py-16 bg-gradient-to-b from-gray-50 to-white animate-on-scroll opacity-0 translate-y-10" style={{ transition: 'all 0.8s ease-out' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-3">Quick Access Services</h2>
            <p className="text-lg text-gray-600">Most frequently used services at your fingertips</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {[
              { name: 'PAN/TIN', icon: FileText, color: 'from-orange-500 to-red-500' },
              { name: 'Aadhaar', icon: CreditCard, color: 'from-red-500 to-orange-600' },
              { name: 'GST GSP', icon: BarChart3, color: 'from-orange-600 to-red-600' },
              { name: 'Digital Sign', icon: FileCheck, color: 'from-red-600 to-orange-700' },
              { name: 'Demat', icon: TrendingUp, color: 'from-orange-700 to-red-700' },
              { name: 'Insurance', icon: Shield, color: 'from-red-700 to-orange-800' },
              { name: 'TPA', icon: Heart, color: 'from-orange-800 to-red-800' },
              { name: 'Attestation', icon: Award, color: 'from-red-800 to-orange-900' }
            ].map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="group bg-white rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-orange-500 transform hover:-translate-y-2"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`bg-gradient-to-br ${service.color} w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform shadow-lg`}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <p className="text-sm font-bold text-gray-900 text-center">{service.name}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. COMPANY SNAPSHOT - Stats Grid with Gradient Cards */}
      <section id="about" className="py-20 bg-white animate-on-scroll opacity-0 translate-y-10" style={{ transition: 'all 0.8s ease-out' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                About Alankit Limited
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Building India's Digital Infrastructure</h2>
              <p className="text-lg text-gray-700 mb-5 leading-relaxed">
                Alankit Limited is a diversified FinTech conglomerate publicly listed on NSE & BSE, with 30+ years of experience serving over 100 million customers across India and internationally.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Our commitment to innovation, compliance, and customer satisfaction has made us a trusted partner for government, enterprises, and individuals.
              </p>
              <button className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-8 py-4 rounded-xl hover:from-orange-700 hover:to-red-700 transition-all flex items-center shadow-lg hover:shadow-xl font-semibold">
                Explore Our Story
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[
                { value: '30+', label: 'Years Legacy', color: 'from-orange-500 to-red-500', icon: Award },
                { value: '100M+', label: 'Customers', color: 'from-red-500 to-orange-600', icon: Users },
                { value: '10,000+', label: 'Locations', color: 'from-orange-600 to-red-600', icon: MapPin },
                { value: '26', label: 'Regional Offices', color: 'from-red-600 to-orange-700', icon: Building },
                { value: '4+', label: 'Countries', color: 'from-orange-700 to-red-700', icon: Globe },
                { value: 'NSE/BSE', label: 'Listed', color: 'from-red-700 to-orange-800', icon: BadgeCheck }
              ].map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div 
                    key={index} 
                    className={`bg-gradient-to-br ${stat.color} text-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-105`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <Icon className="h-10 w-10 mb-4 opacity-80" />
                    <p className="text-4xl font-bold mb-2">{stat.value}</p>
                    <p className="text-sm opacity-90">{stat.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. BUSINESS VERTICALS - Card Slider Style */}
      <section id="verticals" className="py-20 bg-gradient-to-br from-gray-50 via-orange-50 to-gray-50 animate-on-scroll opacity-0 translate-y-10" style={{ transition: 'all 0.8s ease-out' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Business Verticals</h2>
            <p className="text-xl text-gray-600">Four diversified sectors powering India's economy</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'e-Governance',
                icon: FileText,
                gradient: 'from-orange-500 to-red-500',
                bg: 'from-orange-50 to-orange-100',
                services: ['PAN & TIN Services', 'Aadhaar Enrollment', 'GST Suvidha Provider', 'Digital Signatures']
              },
              {
                title: 'Financial Services',
                icon: TrendingUp,
                gradient: 'from-red-500 to-orange-600',
                bg: 'from-red-50 to-orange-100',
                services: ['Trading & Demat', 'RTA Services', 'Wealth Management', 'Forex Services']
              },
              {
                title: 'Insurance & Healthcare',
                icon: Heart,
                gradient: 'from-orange-600 to-red-600',
                bg: 'from-orange-50 to-red-100',
                services: ['Insurance Broking', 'TPA Services', 'Health Plans', 'Claims Management']
              },
              {
                title: 'Technology Solutions',
                icon: Cpu,
                gradient: 'from-red-600 to-orange-700',
                bg: 'from-red-50 to-orange-100',
                services: ['Smart Cards', 'Call Centers', 'Attestation', 'IT Solutions']
              }
            ].map((vertical, index) => {
              const Icon = vertical.icon;
              return (
                <div 
                  key={index} 
                  className={`bg-gradient-to-br ${vertical.bg} rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-orange-200`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="p-8">
                    <div className={`bg-gradient-to-br ${vertical.gradient} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{vertical.title}</h3>
                    <ul className="space-y-3 mb-6">
                      {vertical.services.map((service, idx) => (
                        <li key={idx} className="flex items-start text-gray-700">
                          <CheckCircle2 className="h-5 w-5 text-orange-600 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-sm font-medium">{service}</span>
                        </li>
                      ))}
                    </ul>
                    <button className={`w-full py-3 bg-gradient-to-r ${vertical.gradient} text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center group`}>
                      Explore Services
                      <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FLAGSHIP SERVICES - Horizontal Card Layout */}
      <section className="py-20 bg-white animate-on-scroll opacity-0 translate-y-10" style={{ transition: 'all 0.8s ease-out' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Flagship Services</h2>
            <p className="text-xl text-gray-600">Core offerings driving digital transformation</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'GST Suvidha Provider',
                icon: BarChart3,
                points: ['e-Invoicing Platform', 'e-Way Bill Generation', 'GST Return Filing', 'API Integrations'],
                desc: 'Comprehensive GST compliance platform serving thousands of businesses nationwide'
              },
              {
                title: 'RTA Services',
                icon: Building,
                points: ['IPO Processing', 'Share Transfer', 'Corporate Actions', 'e-Voting'],
                desc: 'Registrar & Transfer Agent services for 3,000+ listed companies'
              },
              {
                title: 'TPA Healthcare',
                icon: Stethoscope,
                points: ['Claims Processing', 'Cashless Hospitalization', 'Network Hospitals', 'Policy Management'],
                desc: 'Third-party administrator managing 1M+ insurance claims annually'
              },
              {
                title: 'Trading Platform',
                icon: LineChart,
                points: ['Equity Trading', 'Commodities', 'Currency', 'Mutual Funds'],
                desc: 'Full-service platform for 2M+ active investors across India'
              }
            ].map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border-l-4 border-orange-600">
                  <div className="flex items-start space-x-4">
                    <div className={`bg-gradient-to-br from-orange-500 to-red-500 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                      <p className="text-gray-600 mb-4 text-sm">{service.desc}</p>
                      <ul className="grid grid-cols-2 gap-2 mb-4">
                        {service.points.map((point, idx) => (
                          <li key={idx} className="flex items-center text-sm text-gray-700">
                            <CheckCircle2 className={`h-4 w-4 text-orange-600 mr-2 flex-shrink-0`} />
                            {point}
                          </li>
                        ))}
                      </ul>
                      <button className={`text-orange-600 font-semibold flex items-center hover:text-orange-700`}>
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. IMPACT NUMBERS - Dark Theme with Glow Effect */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-red-950 to-orange-950 text-white relative overflow-hidden animate-on-scroll opacity-0 translate-y-10" style={{ transition: 'all 0.8s ease-out' }}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-500 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Measurable Impact</h2>
            <p className="text-xl text-orange-200">Real numbers demonstrating our scale and reach</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: '33M+', label: 'Aadhaar Enrollments', icon: CreditCard },
              { number: '3,000+', label: 'RTA Companies', icon: Building },
              { number: '1M+', label: 'Claims Processed', icon: Heart },
              { number: '2M+', label: 'Trading Accounts', icon: TrendingUp }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="bg-white/10 backdrop-blur-md rounded-2xl p-8 text-center border border-white/20 hover:bg-white/20 transition-all transform hover:scale-105">
                  <Icon className="h-12 w-12 mx-auto mb-4 text-orange-300" />
                  <p className="text-5xl font-bold mb-3">{item.number}</p>
                  <p className="text-orange-200 font-medium">{item.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. GLOBAL PRESENCE - Map Visual with Locations */}
      <section className="py-20 bg-white animate-on-scroll opacity-0 translate-y-10" style={{ transition: 'all 0.8s ease-out' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Global Presence</h2>
            <p className="text-xl text-gray-600">Serving customers across continents</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1586448911122-f74aa8e3e4b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3JsZCUyMG1hcCUyMGNvbm5lY3Rpb25zfGVufDF8fHx8MTc2ODM3MTM0OXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Global Network"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-900/90 via-red-900/40 to-transparent"></div>
              <div className="absolute bottom-8 left-8 text-white">
                <p className="text-5xl font-bold mb-2">5 Countries</p>
                <p className="text-xl">10,000+ locations worldwide</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white p-8 rounded-2xl shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-4xl font-bold mb-2">🇮🇳 India</p>
                    <p className="text-orange-100">Headquarters & Pan-India Network</p>
                    <p className="text-white font-semibold mt-2">10,000+ centers • 26 offices</p>
                  </div>
                  <MapPin className="h-16 w-16 opacity-50" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { flag: '🇦🇪', country: 'UAE', cities: 'Dubai, Abu Dhabi' },
                  { flag: '🇬🇧', country: 'UK', cities: 'London' },
                  { flag: '🇨🇦', country: 'Canada', cities: 'Toronto' },
                  { flag: '🇸🇬', country: 'Singapore', cities: 'Financial District' }
                ].map((location, idx) => (
                  <div key={idx} className="bg-white border-2 border-gray-200 p-6 rounded-2xl hover:border-orange-500 hover:shadow-lg transition-all">
                    <p className="text-4xl mb-2">{location.flag}</p>
                    <p className="font-bold text-gray-900 mb-1">{location.country}</p>
                    <p className="text-sm text-gray-600">{location.cities}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. WHY CHOOSE ALANKIT - Icon Grid */}
      <section className="py-20 bg-gradient-to-br from-orange-50 via-white to-red-50 animate-on-scroll opacity-0 translate-y-10" style={{ transition: 'all 0.8s ease-out' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Alankit?</h2>
            <p className="text-xl text-gray-600">Unique advantages that set us apart</p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { icon: BadgeCheck, title: 'Govt Authorized', desc: 'Official partner for PAN, Aadhaar, GST' },
              { icon: Landmark, title: 'NSE/BSE Listed', desc: 'Transparent public governance' },
              { icon: Award, title: '30+ Years', desc: 'Three decades of excellence' },
              { icon: Scale, title: 'Full Compliance', desc: 'All regulatory standards met' },
              { icon: Zap, title: 'Digital + Physical', desc: 'Nationwide hybrid presence' }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all text-center border-t-4 border-orange-600 transform hover:-translate-y-2">
                  <div className="bg-orange-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-orange-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. CERTIFICATIONS - Logo Grid */}
      <section className="py-20 bg-white animate-on-scroll opacity-0 translate-y-10" style={{ transition: 'all 0.8s ease-out' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Certifications & Authorizations</h2>
            <p className="text-xl text-gray-600">Trusted by regulatory bodies nationwide</p>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-6 mb-12">
            {['NSE', 'BSE', 'NSDL', 'CDSL', 'SEBI', 'UIDAI', 'MEA', 'IRDAI', 'ISO', 'RBI'].map((cert, idx) => (
              <div key={idx} className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all text-center border border-gray-200">
                <div className="bg-orange-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <p className="font-bold text-gray-900 text-xs">{cert}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-red-50 p-8 rounded-2xl border-2 border-orange-200 text-center">
            <Landmark className="h-12 w-12 text-orange-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Complete Regulatory Compliance</h3>
            <p className="text-gray-700 max-w-3xl mx-auto">
              Maintaining highest standards across all verticals, authorized by SEBI, RBI, IRDAI, UIDAI, MEA, and other regulatory bodies.
            </p>
          </div>
        </div>
      </section>

      {/* 10. INVESTOR HIGHLIGHTS - Dashboard Style */}
      <section id="investors" className="py-20 bg-gradient-to-br from-gray-900 via-orange-950 to-red-950 text-white animate-on-scroll opacity-0 translate-y-10" style={{ transition: 'all 0.8s ease-out' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Investor Relations</h2>
            <p className="text-xl text-orange-200">Transparent governance and performance</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mb-12">
            {[
              { icon: LineChart, label: 'Stock Price', value: `₹${stockPrice.price}`, change: `+${stockPrice.percent}%`, color: 'green' },
              { icon: Download, label: 'Annual Report', value: 'FY 2025-26', change: 'Download', color: 'orange' },
              { icon: PieChart, label: 'Market Cap', value: '₹1,250 Cr', change: 'NSE/BSE', color: 'red' },
              { icon: Shield, label: 'Credit Rating', value: 'AAA', change: 'Stable', color: 'orange' }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                  <Icon className="h-8 w-8 text-orange-300 mb-4" />
                  <p className="text-sm text-gray-300 mb-2">{item.label}</p>
                  <p className="text-3xl font-bold mb-1">{item.value}</p>
                  <p className="text-sm text-orange-300">{item.change}</p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-6 text-center">
            {[
              { value: '18%', label: 'YoY Growth' },
              { value: '₹1,250 Cr', label: 'Market Cap' },
              { value: 'AAA', label: 'Rating' }
            ].map((metric, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
                <p className="text-4xl font-bold mb-2">{metric.value}</p>
                <p className="text-gray-300">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. ANNOUNCEMENTS - Timeline Style */}
      <section className="py-20 bg-gray-50 animate-on-scroll opacity-0 translate-y-10" style={{ transition: 'all 0.8s ease-out' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-2">Latest Announcements</h2>
              <p className="text-xl text-gray-600">Stay updated with our news</p>
            </div>
            <button className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-6 py-3 rounded-lg hover:from-orange-700 hover:to-red-700 transition-colors flex items-center font-semibold">
              View All
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { type: 'Press Release', title: 'Alankit Processes 35M Aadhaar Enrollments', date: 'Jan 10, 2026', category: 'Achievement' },
              { type: 'Investor News', title: 'Q3 FY2026 Results - 18% Revenue Growth', date: 'Jan 8, 2026', category: 'Financial' },
              { type: 'Service Launch', title: 'New PAN 2.0 Services Launched', date: 'Jan 5, 2026', category: 'Product' }
            ].map((news, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all border-l-4 border-orange-600">
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-orange-100 text-orange-800 text-xs font-semibold px-3 py-1 rounded-full">
                    {news.category}
                  </span>
                  <Newspaper className="h-5 w-5 text-gray-400" />
                </div>
                <h3 className="font-bold text-gray-900 mb-3 leading-tight">{news.title}</h3>
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <Calendar className="h-4 w-4 mr-2" />
                  {news.date}
                </div>
                <button className="text-orange-600 font-semibold text-sm flex items-center">
                  Read More
                  <ChevronRight className="ml-1 h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. CSR - Image Grid Style */}
      <section className="py-20 bg-white animate-on-scroll opacity-0 translate-y-10" style={{ transition: 'all 0.8s ease-out' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">CSR & Social Impact</h2>
            <p className="text-xl text-gray-600">Creating positive change in communities</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {[
              { title: 'Education', icon: GraduationCap, desc: 'Scholarships and digital learning for underprivileged students', gradient: 'from-orange-500 to-red-500' },
              { title: 'Healthcare', icon: Stethoscope, desc: 'Free health camps and medical assistance in rural areas', gradient: 'from-red-500 to-orange-600' },
              { title: 'Senior Citizens', icon: HeartHandshake, desc: 'National Helpline providing support to elderly citizens', gradient: 'from-orange-600 to-red-600' },
              { title: 'Environment', icon: Factory, desc: 'Green initiatives and sustainable operations', gradient: 'from-red-600 to-orange-700' }
            ].map((initiative, index) => {
              const Icon = initiative.icon;
              return (
                <div key={index} className={`bg-gradient-to-br from-orange-50 to-white rounded-2xl p-8 border-2 border-orange-200 hover:shadow-xl transition-all`}>
                  <div className={`bg-gradient-to-br ${initiative.gradient} w-14 h-14 rounded-xl flex items-center justify-center mb-4`}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{initiative.title}</h3>
                  <p className="text-gray-700">{initiative.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-3xl p-8 border-2 border-orange-200">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1761250027507-c0be614c0254?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBoZWxwaW5nJTIwcGVvcGxlfGVufDF8fHx8MTc2ODM3MTM0OXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="CSR"
                className="w-64 h-48 object-cover rounded-2xl shadow-lg"
              />
              <div className="flex-1">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Making a Difference</h3>
                <p className="text-gray-700 text-lg mb-6">
                  Our initiatives touch millions across India, from education to healthcare and environmental sustainability.
                </p>
                <button className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-8 py-3 rounded-lg hover:from-orange-700 hover:to-red-700 transition-colors flex items-center font-semibold">
                  Explore CSR
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. PARTNERSHIPS - Logo Carousel */}
      <section className="py-20 bg-gray-50 animate-on-scroll opacity-0 translate-y-10" style={{ transition: 'all 0.8s ease-out' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Trusted Partnerships</h2>
            <p className="text-xl text-gray-600">Collaborating with leading institutions</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-10 gap-6 mb-12">
            {['NSDL', 'CDSL', 'NSE', 'BSE', 'MCX', 'NCDEX', 'UIDAI', 'SEBI', 'MEA', 'IRDAI'].map((partner, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all text-center border border-gray-200">
                <div className="bg-gradient-to-br from-orange-500 to-red-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Building2 className="h-6 w-6 text-white" />
                </div>
                <p className="font-bold text-gray-900 text-sm">{partner}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-orange-50 rounded-xl border-2 border-orange-200">
              <p className="text-4xl font-bold text-orange-600 mb-2">50+</p>
              <p className="text-gray-700 font-medium">Banking Partners</p>
            </div>
            <div className="text-center p-6 bg-red-50 rounded-xl border-2 border-red-200">
              <p className="text-4xl font-bold text-red-600 mb-2">30+</p>
              <p className="text-gray-700 font-medium">Insurance Partners</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl border-2 border-gray-200">
              <p className="text-4xl font-bold text-gray-700 mb-2">100+</p>
              <p className="text-gray-700 font-medium">Govt Departments</p>
            </div>
          </div>
        </div>
      </section>

      {/* 14. SUPPORT CENTER - Grid Cards */}
      <section className="py-20 bg-white animate-on-scroll opacity-0 translate-y-10" style={{ transition: 'all 0.8s ease-out' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Customer Support</h2>
            <p className="text-xl text-gray-600">We're here to help you</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mb-12">
            {[
              { icon: Headphones, title: 'Call Support', detail: '011-42541234', sub: 'Mon-Sat: 9 AM - 6 PM' },
              { icon: MessageCircle, title: 'Live Chat', detail: 'Instant Help', sub: 'Available 24/7' },
              { icon: MapPinned, title: 'Find Branch', detail: '10,000+ Locations', sub: 'Across India' },
              { icon: Mail, title: 'Email', detail: 'info@alankit.com', sub: 'Response in 24hrs' }
            ].map((support, index) => {
              const Icon = support.icon;
              return (
                <div key={index} className="bg-white border-2 border-orange-200 p-8 rounded-2xl hover:border-orange-600 hover:shadow-xl transition-all text-center">
                  <Icon className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{support.title}</h3>
                  <p className="text-gray-900 font-semibold mb-1">{support.detail}</p>
                  <p className="text-sm text-gray-600">{support.sub}</p>
                </div>
              );
            })}
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: HelpCircle, title: 'FAQs', desc: 'Quick answers' },
              { icon: Download, title: 'Forms', desc: 'Download documents' },
              { icon: MessageCircle, title: 'Raise Ticket', desc: 'Submit query' }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className={`bg-orange-50 p-6 rounded-2xl text-center border-2 border-orange-200`}>
                  <Icon className={`h-10 w-10 text-orange-600 mx-auto mb-3`} />
                  <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{item.desc}</p>
                  <button className={`text-orange-600 font-semibold text-sm`}>Access Now</button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 15. FINAL CTA - Full Width Banner */}
      <section className="py-20 bg-gradient-to-r from-orange-600 via-red-600 to-orange-700 text-white animate-on-scroll opacity-0 translate-y-10" style={{ transition: 'all 0.8s ease-out' }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Need Assistance?</h2>
          <p className="text-xl mb-8 text-orange-100">
            Our team is available across India and globally
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:+919717858585"
              className="px-10 py-4 bg-white text-orange-600 rounded-xl hover:bg-gray-100 transition-all font-semibold text-lg shadow-xl flex items-center justify-center"
            >
              <Phone className="mr-2 h-5 w-5" />
              +91 9717858585
            </a>
            <button 
              onClick={() => setShowContactPopup(true)}
              className="px-10 py-4 border-2 border-white text-white rounded-xl hover:bg-white/10 transition-all font-semibold text-lg flex items-center justify-center"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Contact Us
            </button>
            <a 
              href="#"
              className="px-10 py-4 border-2 border-white text-white rounded-xl hover:bg-white/10 transition-all font-semibold text-lg flex items-center justify-center"
            >
              <MapPin className="mr-2 h-5 w-5" />
              Find Branch
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="md:col-span-2">
              <img 
                src={alankitLogo} 
                alt="Alankit Limited" 
                className="h-12 w-auto mb-6 brightness-0 invert"
              />
              <p className="text-gray-400 mb-6">
                Leading India's digital transformation with innovative FinTech solutions.
              </p>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-orange-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-white">Corporate Office</p>
                    <p className="text-sm">4E/2 Jhandewalan Extension, New Delhi-110 055</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-orange-400" />
                  <p>011-42541234 / +91 9717858585</p>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-orange-400" />
                  <p>info@alankit.com</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4 text-lg">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#about" className="hover:text-orange-400 transition-colors">About Us</a></li>
                <li><a href="#verticals" className="hover:text-orange-400 transition-colors">Verticals</a></li>
                <li><a href="#services" className="hover:text-orange-400 transition-colors">Services</a></li>
                <li><a href="#investors" className="hover:text-orange-400 transition-colors">Investors</a></li>
                <li><a href="#contact" className="hover:text-orange-400 transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4 text-lg">Services</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-orange-400 transition-colors">PAN Services</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Aadhaar</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">GST</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Demat</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Insurance</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 mb-8">
            <div className="flex flex-wrap justify-center gap-6">
              {['NSE', 'BSE', 'SEBI', 'UIDAI', 'ISO', 'MEA'].map((badge, idx) => (
                <div key={idx} className="flex items-center space-x-2 bg-gray-800 px-4 py-2 rounded-lg">
                  <Shield className="h-5 w-5 text-orange-400" />
                  <span className="font-semibold text-white">{badge}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-500">
              &copy; 2026 Alankit Limited. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Contact Popup */}
      {showContactPopup && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 relative animate-scale-in">
            <button 
              onClick={() => setShowContactPopup(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>

            <div className="text-center mb-6">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Get in Touch</h3>
              <p className="text-gray-600">We'll respond within 24 hours</p>
            </div>

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                <input 
                  type="tel" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Service</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                  <option>PAN Services</option>
                  <option>Aadhaar</option>
                  <option>GST</option>
                  <option>Demat</option>
                  <option>Insurance</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  rows={3}
                  placeholder="How can we help?"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-3 rounded-lg hover:from-orange-700 hover:to-red-700 transition-colors font-semibold flex items-center justify-center"
              >
                Submit Request
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-gray-200 text-center">
              <p className="text-sm text-gray-600 mb-3">Or contact directly:</p>
              <div className="flex justify-center gap-4 text-sm">
                <a href="tel:+919717858585" className="text-orange-600 font-semibold hover:text-orange-700">
                  📞 +91 9717858585
                </a>
                <a href="mailto:info@alankit.com" className="text-orange-600 font-semibold hover:text-orange-700">
                  ✉️ Email
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
