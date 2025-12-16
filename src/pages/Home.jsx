import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Wallet,
  Users,
  Receipt,
  TrendingUp,
  Sparkles,
  Shield,
  Zap,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Button from "../components/Button";
import Card from "../components/Card";

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Zap,
      title: "Instant Setup",
      description: "Create a group in 30 seconds. No sign-up required.",
      color: "text-yellow-600",
      bg: "bg-yellow-50",
    },
    {
      icon: Users,
      title: "Share & Collaborate",
      description: "Everyone sees the same view. No more confusion.",
      color: "text-teal-600",
      bg: "bg-teal-50",
    },
    {
      icon: Receipt,
      title: "Smart Calculations",
      description: "We handle the math. You enjoy the moment.",
      color: "text-coral-600",
      bg: "bg-coral-50",
    },
  ];

  const stats = [
    { value: "50K+", label: "Groups Created" },
    { value: "$2.5M+", label: "Split Fairly" },
    { value: "98%", label: "Happy Users" },
  ];

  const useCases = [
    {
      emoji: "🏠",
      title: "Roommates",
      description:
        "Split rent, utilities, and groceries without the awkward conversations.",
    },
    {
      emoji: "✈️",
      title: "Travel Groups",
      description: "Hotels, flights, dinners — settle up after the adventure.",
    },
    {
      emoji: "🎉",
      title: "Events",
      description: "Birthdays, weddings, bachelor parties. Keep it simple.",
    },
    {
      emoji: "💼",
      title: "Work Teams",
      description:
        "Team lunches and office supplies without the spreadsheet headaches.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      <main>
        <section className="relative overflow-hidden gradient-bg">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-20 left-10 w-72 h-72 bg-coral-300 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-300 rounded-full blur-3xl animate-pulse animation-delay-300"></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full text-sm font-medium text-coral-700 mb-6 border border-coral-200 animate-slide-down">
                <Sparkles className="w-4 h-4 mr-2" />
                No login. No fees. Just fairness.
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-slate-warm-900 mb-6 leading-tight animate-slide-up">
                Stop doing
                <br />
                <span className="gradient-text">mental math</span>
                <br />
                after every meal
              </h1>

              <p className="text-xl sm:text-2xl text-slate-warm-600 mb-10 max-w-2xl mx-auto animate-slide-up">
                Split expenses instantly with friends, roommates, or travel
                buddies. No awkward money conversations. Ever.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
                <Button
                  size="lg"
                  onClick={() => navigate("/create")}
                  icon={Wallet}
                >
                  Create Your First Group
                </Button>

                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => {
                    document
                      .getElementById("how-it-works")
                      .scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  See How It Works
                </Button>
              </div>

              <div className="flex items-center justify-center gap-8 mt-12 text-sm text-slate-warm-600 animate-slide-up">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-teal-600" />
                  <span>Privacy First</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-yellow-600" />
                  <span>Instant Setup</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-coral-600" />
                  <span>Unlimited Groups</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {stats.map((stat, index) => (
                <div key={index} className="animate-slide-up">
                  <div className="text-4xl font-bold font-display gradient-text mb-2">
                    {stat.value}
                  </div>
                  <div className="text-slate-warm-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="py-20 bg-cream-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-display font-bold text-slate-warm-900 mb-4">
                How it works
              </h2>
              <p className="text-xl text-slate-warm-600 max-w-2xl mx-auto">
                Three simple steps to fair expense splitting
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  hover
                  className="text-center animate-slide-up"
                >
                  <div
                    className={`w-16 h-16 ${feature.bg} rounded-2xl flex items-center justify-center mx-auto mb-6`}
                  >
                    <feature.icon className={`w-8 h-8 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-warm-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-warm-600">{feature.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-display font-bold text-slate-warm-900 mb-4">
                Perfect for every occasion
              </h2>
              <p className="text-xl text-slate-warm-600 max-w-2xl mx-auto">
                From daily life to special events
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {useCases.map((useCase, index) => (
                <Card key={index} hover className="animate-slide-up">
                  <div className="text-4xl mb-4">{useCase.emoji}</div>
                  <h3 className="text-lg font-bold text-slate-warm-900 mb-2">
                    {useCase.title}
                  </h3>
                  <p className="text-sm text-slate-warm-600">
                    {useCase.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 gradient-bg">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl sm:text-5xl font-display font-bold text-slate-warm-900 mb-6">
              Ready to split the right way?
            </h2>
            <p className="text-xl text-slate-warm-600 mb-10">
              Create your first group in seconds. No credit card. No signup.
            </p>
            <Button
              size="lg"
              onClick={() => navigate("/create")}
              icon={TrendingUp}
            >
              Get Started Free
            </Button>
          </div>
        </section>

        <footer className="bg-slate-warm-900 text-slate-warm-300 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-br from-coral-400 to-coral-600 p-2 rounded-xl">
                  <Wallet className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold font-display text-white">
                  SplitEase
                </span>
              </div>

              <div className="text-center md:text-left">
                <p className="text-sm">
                  Built with ❤️ for people who hate awkward money conversations
                </p>
                <p className="text-xs mt-2 text-slate-warm-500">
                  © 2024 SplitEase. No venture capital. No tracking. No BS.
                </p>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Home;
