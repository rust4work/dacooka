import React from "react";
import {
  ChefHat,
  Shuffle,
  Wine,
  Target,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <nav className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
              <ChefHat className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              DaCooka
            </span>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </nav>

        {/* Welcome Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            What&#39;s cooking today?
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Choose Your{" "}
            <span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
              Culinary
            </span>
            <br />
            Adventure
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Whether you&#39;re feeling spontaneous or goal-oriented, we&#39;ve
            got you covered
          </p>
        </div>

        {/* Options Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Random Recipe Card */}
          <Link href="/random">
            <button className="group bg-white p-8 rounded-3xl shadow-lg shadow-gray-200/50 hover:shadow-xl hover:shadow-blue-200/50 transition-all hover:-translate-y-1 border-2 border-transparent hover:border-blue-200 text-left">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Shuffle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">
                Random Recipe
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Feeling adventurous? Let us surprise you with a randomly
                generated recipe to try something new.
              </p>
              <div className="flex items-center gap-2 text-blue-600 font-semibold group-hover:gap-3 transition-all">
                Get Inspired
                <span className="text-xl">→</span>
              </div>
            </button>
          </Link>

          {/* Meal Pairing Card */}
          <Link href="/pairing">
            {" "}
            <button className="group bg-white p-8 rounded-3xl shadow-lg shadow-gray-200/50 hover:shadow-xl hover:shadow-indigo-200/50 transition-all hover:-translate-y-1 border-2 border-transparent hover:border-indigo-200 text-left">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Wine className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">
                Pair Your Meal
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Find the perfect drink to complement your dish and elevate your
                dining experience.
              </p>
              <div className="flex items-center gap-2 text-indigo-600 font-semibold group-hover:gap-3 transition-all">
                Find Pairing
                <span className="text-xl">→</span>
              </div>
            </button>
          </Link>

          {/* Calorie Goal Card */}
          <Link href="/calorie">
            {" "}
            <button className="group bg-white p-8 rounded-3xl shadow-lg shadow-gray-200/50 hover:shadow-xl hover:shadow-cyan-200/50 transition-all hover:-translate-y-1 border-2 border-transparent hover:border-cyan-200 text-left">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">
                Calorie Goal
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Set your target calories and discover meal options that help you
                hit your nutrition goals.
              </p>
              <div className="flex items-center gap-2 text-cyan-600 font-semibold group-hover:gap-3 transition-all">
                Plan Meals
                <span className="text-xl">→</span>
              </div>
            </button>
          </Link>
        </div>

        {/* Quick Stats Section */}
        <div className="mt-16 bg-white rounded-3xl shadow-lg shadow-gray-200/50 border border-gray-100 p-8 max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
                1000+
              </div>
              <div className="text-gray-600">Recipes Available</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                500+
              </div>
              <div className="text-gray-600">Drink Pairings</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-2">
                24/7
              </div>
              <div className="text-gray-600">Always Available</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
