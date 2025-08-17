import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  ChevronDown, 
  BarChart3, 
  TrendingUp, 
  Database, 
  PieChart, 
  Mail, 
  Linkedin, 
  Github,
  ExternalLink,
  Award,
  Users,
  Target,
  Zap
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrollY > 50 ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <BarChart3 className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">DataPortfolio</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Home
              </button>
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                About
              </button>
              <button onClick={() => scrollToSection('projects')} className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Projects
              </button>
              <button onClick={() => scrollToSection('skills')} className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Skills
              </button>
              <button onClick={() => scrollToSection('contact')} className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors font-medium">
                Contact
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button onClick={() => scrollToSection('home')} className="block px-3 py-2 text-gray-700 hover:text-blue-600 transition-colors font-medium w-full text-left">
                Home
              </button>
              <button onClick={() => scrollToSection('about')} className="block px-3 py-2 text-gray-700 hover:text-blue-600 transition-colors font-medium w-full text-left">
                About
              </button>
              <button onClick={() => scrollToSection('projects')} className="block px-3 py-2 text-gray-700 hover:text-blue-600 transition-colors font-medium w-full text-left">
                Projects
              </button>
              <button onClick={() => scrollToSection('skills')} className="block px-3 py-2 text-gray-700 hover:text-blue-600 transition-colors font-medium w-full text-left">
                Skills
              </button>
              <button onClick={() => scrollToSection('contact')} className="block px-3 py-2 text-gray-700 hover:text-blue-600 transition-colors font-medium w-full text-left">
                Contact
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-20">
            <div className="mb-8">
              <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <TrendingUp className="h-4 w-4" />
                <span>Data Analyst & Insights Specialist</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Turning Data Into
              <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent block mt-2">
                Actionable Insights
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              I help businesses make data-driven decisions through advanced analytics, 
              statistical modeling, and compelling visualizations that tell stories.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <button 
                onClick={() => scrollToSection('projects')} 
                className="bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center space-x-2"
              >
                <span>View My Work</span>
                <ChevronDown className="h-5 w-5" />
              </button>
              
              <button 
                onClick={() => scrollToSection('contact')} 
                className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full hover:border-blue-600 hover:text-blue-600 transition-all duration-300 font-semibold text-lg"
              >
                Get In Touch
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
                <div className="text-gray-600">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-600 mb-2">5+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">25+</div>
                <div className="text-gray-600">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">100%</div>
                <div className="text-gray-600">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">About Me</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Passionate about uncovering insights hidden in data and translating complex analytics into business value.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="prose prose-lg">
                <p className="text-gray-700 leading-relaxed">
                  With over 5 years of experience in data analysis, I specialize in transforming raw data into strategic insights that drive business growth. My expertise spans across statistical analysis, machine learning, and data visualization.
                </p>
                
                <p className="text-gray-700 leading-relaxed">
                  I've worked across various industries including finance, healthcare, and e-commerce, helping organizations optimize their operations, understand customer behavior, and identify new opportunities for growth.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Database className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Data Engineering</h3>
                    <p className="text-gray-600 text-sm">Pipeline & ETL</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="bg-teal-100 p-3 rounded-full">
                    <PieChart className="h-6 w-6 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Visualization</h3>
                    <p className="text-gray-600 text-sm">Tableau & Power BI</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="bg-orange-100 p-3 rounded-full">
                    <TrendingUp className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Predictive Analytics</h3>
                    <p className="text-gray-600 text-sm">ML & Forecasting</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="bg-purple-100 p-3 rounded-full">
                    <Award className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Consulting</h3>
                    <p className="text-gray-600 text-sm">Strategy & Insights</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-blue-600 to-teal-600 p-8 rounded-2xl text-white">
                <h3 className="text-2xl font-bold mb-6">Key Achievements</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-3">
                    <Target className="h-6 w-6 mt-1 text-blue-200" />
                    <div>
                      <h4 className="font-semibold">Increased Revenue by 35%</h4>
                      <p className="text-blue-100 text-sm">Through customer segmentation and targeted marketing analytics</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Zap className="h-6 w-6 mt-1 text-teal-200" />
                    <div>
                      <h4 className="font-semibold">Reduced Operational Costs by 28%</h4>
                      <p className="text-blue-100 text-sm">Via predictive maintenance and resource optimization models</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Users className="h-6 w-6 mt-1 text-orange-200" />
                    <div>
                      <h4 className="font-semibold">Improved Customer Retention by 42%</h4>
                      <p className="text-blue-100 text-sm">Using churn prediction and personalization algorithms</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Featured Projects</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A showcase of data analysis projects that delivered measurable business impact.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project 1 - Netflix Data Analysis */}
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group">
              <div className="bg-gradient-to-br from-red-600 to-red-700 p-8">
                <PieChart className="h-12 w-12 text-red-100 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Netflix Movies & TV Shows Analysis</h3>
                <p className="text-red-100">Comprehensive analysis of Netflix content</p>
              </div>
              
              <div className="p-6">
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Analyzed Netflix's content library to uncover trends in movie and TV show production, genre preferences, country-wise content distribution, and content rating patterns using Python and data visualization.
                </p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Content Analyzed</span>
                    <span className="font-semibold text-red-600">8,800+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Countries Covered</span>
                    <span className="font-semibold text-red-600">190+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Tools Used</span>
                    <span className="text-sm text-gray-700">Python, Pandas, Matplotlib</span>
                  </div>
                </div>
                
                <a href="https://github.com/Bhavsszn/Data-Analysis-Portfolio/tree/main/Netflix%20Movies%20and%20TV%20Shows%20Clustering" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-red-600 hover:text-red-700 font-medium group-hover:text-red-700 transition-colors">
                  <span>View on GitHub</span>
                  <ExternalLink className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Project 2 - Zomato Data Analysis */}
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group">
              <div className="bg-gradient-to-br from-orange-600 to-orange-700 p-8">
                <BarChart3 className="h-12 w-12 text-orange-100 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Zomato Restaurant Analysis</h3>
                <p className="text-orange-100">Restaurant data insights & trends</p>
              </div>
              
              <div className="p-6">
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Comprehensive analysis of Zomato restaurant data exploring cuisine preferences, pricing patterns, location-based insights, and customer rating distributions across different cities and restaurant types.
                </p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Restaurants Analyzed</span>
                    <span className="font-semibold text-orange-600">9,500+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Cities Covered</span>
                    <span className="font-semibold text-orange-600">15+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Tools Used</span>
                    <span className="text-sm text-gray-700">Python, Seaborn, NumPy</span>
                  </div>
                </div>
                
                <a href="https://github.com/Bhavsszn/Data-Analysis-Portfolio/tree/main/Zomato%20Data%20Analysis" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-orange-600 hover:text-orange-700 font-medium group-hover:text-orange-700 transition-colors">
                  <span>View on GitHub</span>
                  <ExternalLink className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Project 3 - Airbnb Data Analysis */}
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group">
              <div className="bg-gradient-to-br from-pink-600 to-pink-700 p-8">
                <TrendingUp className="h-12 w-12 text-pink-100 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Airbnb Market Analysis</h3>
                <p className="text-pink-100">NYC rental market insights</p>
              </div>
              
              <div className="p-6">
                <p className="text-gray-600 mb-6 leading-relaxed">
                  In-depth analysis of Airbnb listings in New York City, examining pricing strategies, neighborhood popularity, room type preferences, and seasonal booking patterns to identify market opportunities.
                </p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Listings Analyzed</span>
                    <span className="font-semibold text-pink-600">48,000+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Neighborhoods</span>
                    <span className="font-semibold text-pink-600">220+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Tools Used</span>
                    <span className="text-sm text-gray-700">Python, Plotly, Pandas</span>
                  </div>
                </div>
                
                <a href="https://github.com/Bhavsszn/Data-Analysis-Portfolio/tree/main/Airbnb%20Analysis" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-pink-600 hover:text-pink-700 font-medium group-hover:text-pink-700 transition-colors">
                  <span>View on GitHub</span>
                  <ExternalLink className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Project 4 - IPL Data Analysis */}
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group">
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-8">
                <Database className="h-12 w-12 text-blue-100 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">IPL Cricket Analysis</h3>
                <p className="text-blue-100">Sports analytics & performance insights</p>
              </div>
              
              <div className="p-6">
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Statistical analysis of Indian Premier League cricket data, exploring player performance metrics, team strategies, match outcomes, and seasonal trends to derive actionable insights for cricket enthusiasts.
                </p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Matches Analyzed</span>
                    <span className="font-semibold text-blue-600">800+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Players Covered</span>
                    <span className="font-semibold text-blue-600">500+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Tools Used</span>
                    <span className="text-sm text-gray-700">Python, Matplotlib, Pandas</span>
                  </div>
                </div>
                
                <a href="https://github.com/Bhavsszn/Data-Analysis-Portfolio/tree/main/IPL%20Data%20Analysis" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium group-hover:text-blue-700 transition-colors">
                  <span>View on GitHub</span>
                  <ExternalLink className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Project 5 - COVID-19 Data Analysis */}
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group">
              <div className="bg-gradient-to-br from-teal-600 to-teal-700 p-8">
                <TrendingUp className="h-12 w-12 text-teal-100 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">COVID-19 Impact Analysis</h3>
                <p className="text-teal-100">Global pandemic data insights</p>
              </div>
              
              <div className="p-6">
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Comprehensive analysis of COVID-19 pandemic data examining infection rates, recovery patterns, vaccination progress, and regional impact variations to understand the global health crisis through data.
                </p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Countries Analyzed</span>
                    <span className="font-semibold text-teal-600">195+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Time Period</span>
                    <span className="font-semibold text-teal-600">2+ Years</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Tools Used</span>
                    <span className="text-sm text-gray-700">Python, Seaborn, Plotly</span>
                  </div>
                </div>
                
                <a href="https://github.com/Bhavsszn/Data-Analysis-Portfolio/tree/main/Covid%2019%20Data%20Analysis" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-teal-600 hover:text-teal-700 font-medium group-hover:text-teal-700 transition-colors">
                  <span>View on GitHub</span>
                  <ExternalLink className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Project 6 - Diwali Sales Analysis */}
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group">
              <div className="bg-gradient-to-br from-purple-600 to-purple-700 p-8">
                <PieChart className="h-12 w-12 text-purple-100 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Diwali Sales Analysis</h3>
                <p className="text-purple-100">Festival shopping behavior insights</p>
              </div>
              
              <div className="p-6">
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Analysis of Diwali festival sales data to understand customer purchasing behavior, product preferences, demographic trends, and seasonal shopping patterns during India's biggest shopping season.
                </p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Transactions</span>
                    <span className="font-semibold text-purple-600">11,000+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Product Categories</span>
                    <span className="font-semibold text-purple-600">20+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Tools Used</span>
                    <span className="text-sm text-gray-700">Python, Matplotlib, Seaborn</span>
                  </div>
                </div>
                
                <a href="https://github.com/Bhavsszn/Data-Analysis-Portfolio/tree/main/Diwali%20Sales%20Analysis" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-purple-600 hover:text-purple-700 font-medium group-hover:text-purple-700 transition-colors">
                  <span>View on GitHub</span>
                  <ExternalLink className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* View All Projects Button */}
          <div className="text-center mt-12">
            <a 
              href="https://github.com/Bhavsszn/Data-Analysis-Portfolio" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white px-8 py-4 rounded-full hover:from-blue-700 hover:to-teal-700 transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <Github className="h-5 w-5" />
              <span>View All Projects on GitHub</span>
              <ExternalLink className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Technical Expertise</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Proficient in a comprehensive toolkit for end-to-end data analysis and business intelligence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Programming Languages */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Programming Languages</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700 font-medium">Python</span>
                    <span className="text-blue-600 font-semibold">95%</span>
                  </div>
                  <div className="bg-white rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '95%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700 font-medium">R</span>
                    <span className="text-blue-600 font-semibold">90%</span>
                  </div>
                  <div className="bg-white rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '90%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700 font-medium">SQL</span>
                    <span className="text-blue-600 font-semibold">92%</span>
                  </div>
                  <div className="bg-white rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '92%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Data Visualization */}
            <div className="bg-gradient-to-br from-teal-50 to-teal-100 p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Data Visualization</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700 font-medium">Tableau</span>
                    <span className="text-teal-600 font-semibold">93%</span>
                  </div>
                  <div className="bg-white rounded-full h-2">
                    <div className="bg-teal-600 h-2 rounded-full" style={{ width: '93%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700 font-medium">Power BI</span>
                    <span className="text-teal-600 font-semibold">88%</span>
                  </div>
                  <div className="bg-white rounded-full h-2">
                    <div className="bg-teal-600 h-2 rounded-full" style={{ width: '88%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700 font-medium">D3.js</span>
                    <span className="text-teal-600 font-semibold">75%</span>
                  </div>
                  <div className="bg-white rounded-full h-2">
                    <div className="bg-teal-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Machine Learning */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Machine Learning</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700 font-medium">Scikit-learn</span>
                    <span className="text-orange-600 font-semibold">89%</span>
                  </div>
                  <div className="bg-white rounded-full h-2">
                    <div className="bg-orange-600 h-2 rounded-full" style={{ width: '89%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700 font-medium">TensorFlow</span>
                    <span className="text-orange-600 font-semibold">82%</span>
                  </div>
                  <div className="bg-white rounded-full h-2">
                    <div className="bg-orange-600 h-2 rounded-full" style={{ width: '82%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700 font-medium">XGBoost</span>
                    <span className="text-orange-600 font-semibold">85%</span>
                  </div>
                  <div className="bg-white rounded-full h-2">
                    <div className="bg-orange-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tools & Technologies */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Tools & Technologies</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {['Excel', 'Jupyter', 'Git', 'Docker', 'AWS', 'Google Analytics', 'Spark', 'MongoDB', 'PostgreSQL', 'Snowflake'].map((tool) => (
                <span 
                  key={tool} 
                  className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full font-medium hover:bg-blue-100 hover:text-blue-700 transition-colors cursor-default"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-slate-900 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's Work Together</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Ready to transform your data into actionable insights? Let's discuss how I can help your business grow.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6">Get In Touch</h3>
                <p className="text-blue-100 leading-relaxed mb-8">
                  I'm always interested in new opportunities and challenging projects. Whether you need data analysis, 
                  visualization, or strategic insights, I'd love to hear about your needs.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-700 p-3 rounded-full">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Email</h4>
                    <a href="mailto:hello@dataanalyst.com" className="text-blue-200 hover:text-white transition-colors">
                      hello@dataanalyst.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-blue-700 p-3 rounded-full">
                    <Linkedin className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold">LinkedIn</h4>
                    <a href="#" className="text-blue-200 hover:text-white transition-colors">
                      linkedin.com/in/yourprofile
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-blue-700 p-3 rounded-full">
                    <Github className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold">GitHub</h4>
                    <a href="#" className="text-blue-200 hover:text-white transition-colors">
                      github.com/yourusername
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-blue-100 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-blue-100 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-blue-100 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="john.doe@company.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-blue-100 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                    placeholder="Tell me about your project or data analysis needs..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-500 to-teal-500 text-white px-8 py-4 rounded-lg hover:from-blue-600 hover:to-teal-600 transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <BarChart3 className="h-6 w-6 text-blue-400" />
              <span className="text-lg font-semibold">DataPortfolio</span>
            </div>
            
            <p className="text-slate-400 text-sm text-center md:text-left">
              © 2025 Your Name. All rights reserved. Built with React & Tailwind CSS.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;