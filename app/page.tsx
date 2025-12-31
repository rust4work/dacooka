import React from "react";
import { ChefHat, Search, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-amber-50">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        {/* Header */}
        <nav className="flex items-center justify-between mb-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
              <ChefHat className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-600 bg-clip-text text-transparent">
              DaCooka
            </span>
          </div>
          <button className="px-6 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">
            Sign In
          </button>
        </nav>

        {/* Main Content */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            Your Ultimate Cooking Companion
          </div>

          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
            Turn Your{" "}
            <span className="bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent">
              Ingredients
            </span>
            <br />
            Into Magic
          </h1>

          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Stop staring at a full fridge with zero ideas. Simply select the
            ingredients you already have, and we&#39;ll instantly match them
            with delicious recipes tailored to your pantry.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/dashboard">
              {" "}
              <button className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl font-semibold text-lg shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all hover:-translate-y-0.5 flex items-center gap-2">
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>

            <Link href="/search">
              <button className="px-8 py-4 bg-white text-gray-700 rounded-2xl font-semibold text-lg border-2 border-gray-200 hover:border-blue-300 hover:text-blue-600 transition-all hover:-translate-y-0.5 flex items-center gap-2">
                <Search className="w-5 h-5" />
                Search Recipes
              </button>
            </Link>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-20">
          <div className="bg-white p-8 rounded-3xl shadow-lg shadow-gray-200/50 hover:shadow-xl transition-shadow border border-gray-100">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <ChefHat className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold mb-3">Smart Matching</h3>
            <p className="text-gray-600">
              Our AI instantly finds recipes that match your available
              ingredients perfectly.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg shadow-gray-200/50 hover:shadow-xl transition-shadow border border-gray-100">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold mb-3">Surprise Me</h3>
            <p className="text-gray-600">
              Feeling adventurous? Let our random generator inspire your next
              culinary creation.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg shadow-gray-200/50 hover:shadow-xl transition-shadow border border-gray-100">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <Search className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold mb-3">Easy Steps</h3>
            <p className="text-gray-600">
              Follow clear, step-by-step instructions that make cooking simple
              and fun.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8 mt-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-sm text-gray-500">
            © 2024 DaCooka Inc. Made with ❤️ for home cooks everywhere
          </p>
        </div>
      </footer>
    </div>
  );
}
