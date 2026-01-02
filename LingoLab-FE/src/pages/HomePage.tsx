/**
 * HomePage - Landing Page with Language Support
 * 
 * BR73: Supported languages: English and Vietnamese
 * BR74: Language preference stored in localStorage
 * BR75: Changing language does not require app restart
 */

import { useNavigate } from "react-router";
import {
  Globe,
  Mic,
  FileText,
  BarChart3,
  MessageSquare,
  Zap,
  Bot,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants";
import { useLanguageStore, type Language } from "@/stores/languageStore";
import { homeTranslations } from "@/constants/homeTranslations";

// Feature icons mapping
const featureIcons = [Bot, Mic, FileText, BarChart3, MessageSquare, Zap];

function HomePage() {
  const navigate = useNavigate();
  const { language, setLanguage } = useLanguageStore();
  const t = homeTranslations[language];

  // BR75: Handle language change without restart
  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-purple-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">L</span>
              </div>
              <span className="text-xl font-bold text-slate-900">LingoLab</span>
            </div>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-slate-600 hover:text-purple-600 transition-colors">
                {t.nav.features}
              </a>
              <a href="#how-it-works" className="text-slate-600 hover:text-purple-600 transition-colors">
                {t.nav.about}
              </a>
              <a href="#cta" className="text-slate-600 hover:text-purple-600 transition-colors">
                {t.nav.contact}
              </a>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              {/* BR73: Language Switcher */}
              <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
                <button
                  onClick={() => handleLanguageChange("en")}
                  className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
                    language === "en"
                      ? "bg-white text-purple-600 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => handleLanguageChange("vi")}
                  className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
                    language === "vi"
                      ? "bg-white text-purple-600 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  VI
                </button>
              </div>

              <Button
                variant="ghost"
                onClick={() => navigate(ROUTES.SIGNIN)}
                className="text-slate-700 hover:text-purple-600"
              >
                {t.nav.signIn}
              </Button>
              <Button
                onClick={() => navigate(ROUTES.SIGNUP)}
                className="bg-purple-600 hover:bg-purple-700 text-white"
              >
                {t.nav.getStarted}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50 translate-y-1/2 -translate-x-1/2" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-8">
              {t.hero.badge}
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              {t.hero.title}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-purple-700">
                {t.hero.titleHighlight}
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg sm:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              {t.hero.description}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Button
                size="lg"
                onClick={() => navigate(ROUTES.SIGNUP)}
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 text-lg gap-2"
              >
                {t.hero.cta}
                <ArrowRight size={20} />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-slate-300 text-slate-700 hover:bg-slate-50 px-8 py-6 text-lg"
              >
                {t.hero.ctaSecondary}
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <p className="text-3xl font-bold text-purple-600">10K+</p>
                <p className="text-slate-600 text-sm">{t.hero.stats.users}</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-purple-600">500+</p>
                <p className="text-slate-600 text-sm">{t.hero.stats.lessons}</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-purple-600">98%</p>
                <p className="text-slate-600 text-sm">{t.hero.stats.rating}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              {t.features.title}
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              {t.features.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.features.items.map((feature, index) => {
              const Icon = featureIcons[index];
              return (
                <div
                  key={index}
                  className="bg-slate-50 rounded-2xl p-6 hover:shadow-lg transition-all hover:-translate-y-1"
                >
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="text-purple-600" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              {t.howItWorks.title}
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              {t.howItWorks.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {t.howItWorks.steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Connection line */}
                {index < 2 && (
                  <div className="hidden md:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-purple-200 to-transparent -z-10" />
                )}
                
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-purple-200">
                    <span className="text-4xl font-bold text-white">{step.step}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-3xl p-8 sm:p-12 lg:p-16 text-center relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2" />
            </div>

            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                {t.cta.title}
              </h2>
              <p className="text-lg text-purple-100 mb-8 max-w-2xl mx-auto">
                {t.cta.description}
              </p>
              <Button
                size="lg"
                onClick={() => navigate(ROUTES.SIGNUP)}
                className="bg-white text-purple-700 hover:bg-purple-50 px-8 py-6 text-lg font-semibold gap-2"
              >
                {t.cta.button}
                <ChevronRight size={20} />
              </Button>
              <p className="text-sm text-purple-200 mt-4">
                {t.cta.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">L</span>
                </div>
                <span className="text-xl font-bold text-white">LingoLab</span>
              </div>
              <p className="text-slate-400 leading-relaxed max-w-sm">
                {t.footer.description}
              </p>
            </div>

            {/* Product Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">{t.footer.product.title}</h4>
              <ul className="space-y-2">
                {t.footer.product.links.map((link, i) => (
                  <li key={i}>
                    <a href="#" className="text-slate-400 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">{t.footer.company.title}</h4>
              <ul className="space-y-2">
                {t.footer.company.links.map((link, i) => (
                  <li key={i}>
                    <a href="#" className="text-slate-400 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">{t.footer.legal.title}</h4>
              <ul className="space-y-2">
                {t.footer.legal.links.map((link, i) => (
                  <li key={i}>
                    <a href="#" className="text-slate-400 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm">{t.footer.copyright}</p>
            
            {/* Language switcher in footer */}
            <div className="flex items-center gap-2 text-sm">
              <Globe size={16} className="text-slate-500" />
              <button
                onClick={() => handleLanguageChange("en")}
                className={`px-2 py-1 rounded ${
                  language === "en" ? "text-white" : "text-slate-500 hover:text-slate-300"
                }`}
              >
                {t.language.en}
              </button>
              <span className="text-slate-600">|</span>
              <button
                onClick={() => handleLanguageChange("vi")}
                className={`px-2 py-1 rounded ${
                  language === "vi" ? "text-white" : "text-slate-500 hover:text-slate-300"
                }`}
              >
                {t.language.vi}
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;
