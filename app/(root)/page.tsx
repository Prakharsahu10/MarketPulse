export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-400">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-100 mb-4">
            Welcome to MarketPulse
          </h1>
          <p className="text-xl text-gray-400 mb-8">
            Track real-time stock prices, get personalized alerts and explore
            detailed company insights.
          </p>
          <div className="inline-flex items-center justify-center px-6 py-3 bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-medium rounded-lg transition-colors">
            Get Started
          </div>
        </div>
      </div>
    </div>
  );
}
