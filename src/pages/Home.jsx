import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Check,
  MessageCircle,
  Calculator,
  Link2,
  Clock,
  Code,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Button from "../components/Button";

const Home = () => {
  const navigate = useNavigate();
  const [hoveredStep, setHoveredStep] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        {/* Hero Section - Authentic Problem Statement */}
        <section className="relative pt-10 pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Real scenario */}
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 text-sm text-slate-warm-600 mb-6">
                <MessageCircle className="w-4 h-4" />
                <span>You know this feeling</span>
              </div>
            </div>

            <div className="space-y-4 mb-12">
              <div className="bg-slate-warm-50 border-l-4 border-slate-warm-300 p-6 rounded-r-lg">
                <p className="text-lg text-slate-warm-700 italic">
                  "Hey, so dinner was $127.43, you had the burger and two beers,
                  I had the salad... wait, did we split the appetizer? And who
                  paid for the Uber back?"
                </p>
              </div>

              <div className="flex items-start gap-4 pl-6">
                <div className="flex-shrink-0 w-1 h-12 bg-gradient-to-b from-slate-warm-300 to-transparent"></div>
                <p className="text-lg text-slate-warm-600 pt-2">
                  Three days later, you're still not sure who owes what.
                </p>
              </div>
            </div>

            {/* Solution - Direct and Honest */}
            <div className="mb-12">
              <h1 className="text-5xl sm:text-6xl font-display font-bold text-slate-warm-900 mb-6 leading-tight">
                Track who paid for what.
                <br />
                <span className="text-coral-600">See who owes whom.</span>
              </h1>

              <p className="text-xl text-slate-warm-600 mb-8 max-w-2xl leading-relaxed">
                No spreadsheets. No mental gymnastics. No awkward "hey, remember
                that thing from two weeks ago?" texts. Just straightforward
                expense tracking.
              </p>
            </div>

            {/* Single CTA */}
            <div className="flex items-center gap-6">
              <Button
                size="lg"
                onClick={() => navigate("/create")}
                className="shadow-lg hover:shadow-xl"
              >
                <span>Start a group</span>
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>

              <div className="text-sm text-slate-warm-500">
                No account needed
              </div>
            </div>

            {/* Minimalist feature indicators */}
            <div className="flex items-center gap-8 mt-16 pt-8 border-t border-slate-warm-200">
              <div className="flex items-center gap-2 text-sm text-slate-warm-600">
                <Clock className="w-4 h-4" />
                <span>Setup in 60 seconds</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-warm-600">
                <Link2 className="w-4 h-4" />
                <span>Share with a link</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-warm-600">
                <Calculator className="w-4 h-4" />
                <span>Math included</span>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works - Technical and Clear */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-warm-50">
          <div className="max-w-6xl mx-auto">
            <div className="mb-16">
              <h2 className="text-3xl font-display font-bold text-slate-warm-900 mb-3">
                How this works
              </h2>
              <p className="text-lg text-slate-warm-600">
                Three steps. No account required.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Step 1 */}
              <div
                className="relative group"
                onMouseEnter={() => setHoveredStep(1)}
                onMouseLeave={() => setHoveredStep(null)}
              >
                <div
                  className={`absolute -left-4 top-0 text-8xl font-display font-bold transition-colors ${
                    hoveredStep === 1 ? "text-coral-200" : "text-slate-warm-100"
                  }`}
                >
                  1
                </div>
                <div className="relative z-10 pt-8">
                  <h3 className="text-xl font-bold text-slate-warm-900 mb-3">
                    Create a group
                  </h3>
                  <p className="text-slate-warm-600 mb-4">
                    Give it a name. Add people. That's it. You get a unique
                    link.
                  </p>
                  <div className="bg-white border border-slate-warm-200 rounded-lg p-4 text-sm font-mono text-slate-warm-500">
                    splitease.app/group/abc123
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div
                className="relative group"
                onMouseEnter={() => setHoveredStep(2)}
                onMouseLeave={() => setHoveredStep(null)}
              >
                <div
                  className={`absolute -left-4 top-0 text-8xl font-display font-bold transition-colors ${
                    hoveredStep === 2 ? "text-coral-200" : "text-slate-warm-100"
                  }`}
                >
                  2
                </div>
                <div className="relative z-10 pt-8">
                  <h3 className="text-xl font-bold text-slate-warm-900 mb-3">
                    Add expenses
                  </h3>
                  <p className="text-slate-warm-600 mb-4">
                    When someone pays for something, log it. Takes 10 seconds.
                  </p>
                  <div className="bg-white border border-slate-warm-200 rounded-lg p-4">
                    <div className="text-sm font-medium text-slate-warm-900 mb-2">
                      Dinner at Thai place
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-warm-600">Alex paid</span>
                      <span className="font-mono font-semibold text-slate-warm-900">
                        $84.50
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div
                className="relative group"
                onMouseEnter={() => setHoveredStep(3)}
                onMouseLeave={() => setHoveredStep(null)}
              >
                <div
                  className={`absolute -left-4 top-0 text-8xl font-display font-bold transition-colors ${
                    hoveredStep === 3 ? "text-coral-200" : "text-slate-warm-100"
                  }`}
                >
                  3
                </div>
                <div className="relative z-10 pt-8">
                  <h3 className="text-xl font-bold text-slate-warm-900 mb-3">
                    Settle up
                  </h3>
                  <p className="text-slate-warm-600 mb-4">
                    See exactly who owes whom. Copy the summary. Send it. Done.
                  </p>
                  <div className="bg-white border border-slate-warm-200 rounded-lg p-4 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-warm-700">Sam → Alex</span>
                      <span className="font-mono font-semibold text-teal-600">
                        $28.17
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-warm-700">Jordan → Alex</span>
                      <span className="font-mono font-semibold text-teal-600">
                        $28.17
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Real Use Cases - Conversational */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="mb-12">
              <h2 className="text-3xl font-display font-bold text-slate-warm-900 mb-3">
                When you'd actually use this
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="border border-slate-warm-200 rounded-xl p-6 hover:border-coral-300 transition-colors">
                <h3 className="font-semibold text-slate-warm-900 mb-2">
                  Living with roommates
                </h3>
                <p className="text-slate-warm-600 text-sm mb-3">
                  Rent, utilities, that Costco run, the cleaning service. Track
                  it all in one place instead of having five different Venmo
                  threads.
                </p>
                <div className="text-xs text-slate-warm-500 font-mono">
                  Tip: Create one group for the whole year
                </div>
              </div>

              <div className="border border-slate-warm-200 rounded-xl p-6 hover:border-coral-300 transition-colors">
                <h3 className="font-semibold text-slate-warm-900 mb-2">
                  Group trips
                </h3>
                <p className="text-slate-warm-600 text-sm mb-3">
                  Someone books the Airbnb. Someone else gets groceries. Third
                  person pays for gas. Figure out the math after you get back.
                </p>
                <div className="text-xs text-slate-warm-500 font-mono">
                  Tip: Share the link in your group chat
                </div>
              </div>

              <div className="border border-slate-warm-200 rounded-xl p-6 hover:border-coral-300 transition-colors">
                <h3 className="font-semibold text-slate-warm-900 mb-2">
                  Regular dinners with friends
                </h3>
                <p className="text-slate-warm-600 text-sm mb-3">
                  That friend group that always splits the bill? Stop doing
                  percentage calculations in your head while the waiter waits.
                </p>
                <div className="text-xs text-slate-warm-500 font-mono">
                  Tip: Add it right when you pay
                </div>
              </div>

              <div className="border border-slate-warm-200 rounded-xl p-6 hover:border-coral-300 transition-colors">
                <h3 className="font-semibold text-slate-warm-900 mb-2">
                  Project teams
                </h3>
                <p className="text-slate-warm-600 text-sm mb-3">
                  Coffee runs, lunch meetings, that whiteboard you bought on
                  Amazon. Keep track without bothering accounting.
                </p>
                <div className="text-xs text-slate-warm-500 font-mono">
                  Tip: Pin the link in Slack
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Notes - Engineering Transparency */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-warm-900 text-white">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-start gap-4 mb-8">
              <Code className="w-6 h-6 text-coral-400 flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-display font-bold mb-3">
                  Technical notes
                </h2>
                <p className="text-slate-warm-300 leading-relaxed">
                  This is a client-side app. Your data lives in your browser's
                  localStorage. No servers, no database, no tracking. The link
                  you share just has a group ID—everyone who visits it sees the
                  same view because they're all reading from the same
                  localStorage key.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div>
                <h3 className="text-sm font-semibold text-coral-400 mb-2">
                  Privacy
                </h3>
                <p className="text-sm text-slate-warm-400">
                  No login means no email collection. No analytics scripts. Just
                  you and your browser.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-coral-400 mb-2">
                  Speed
                </h3>
                <p className="text-sm text-slate-warm-400">
                  Everything happens instantly because there's no server
                  round-trip. It's just JavaScript doing math.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-coral-400 mb-2">
                  Limitations
                </h3>
                <p className="text-sm text-slate-warm-400">
                  Clear your browser data and your groups are gone. Different
                  devices can't sync. That's the trade-off.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Simple Footer */}
        <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-warm-200">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <div className="text-xl font-bold font-display text-slate-warm-900 mb-2">
                  SplitEase
                </div>
                <p className="text-sm text-slate-warm-600">
                  Built by someone tired of awkward money conversations
                </p>
              </div>

              <div className="flex items-center gap-6 text-sm text-slate-warm-600">
                <a
                  href="https://github.com"
                  className="hover:text-slate-warm-900 transition-colors"
                >
                  View source
                </a>
                <span className="text-slate-warm-300">·</span>
                <span>No cookies, no tracking</span>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Home;
