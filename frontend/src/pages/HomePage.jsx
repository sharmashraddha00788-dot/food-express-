import React, { useState, useEffect } from 'react';
import api from '../api/client';
import RestaurantCard from '../components/RestaurantCard';
import { Search, Filter, Sparkles, MapPin } from 'lucide-react';

const HomePage = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      const [resRestaurants, resCategories] = await Promise.all([
        api.get('/restaurants'),
        api.get('/categories')
      ]);
      setRestaurants(resRestaurants.data.data || []);
      setCategories(resCategories.data.data || []);
    } catch (err) {
      console.error('Failed to load home data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      let url = `/restaurants?search=${encodeURIComponent(searchTerm)}`;
      if (selectedCity) url += `&city=${encodeURIComponent(selectedCity)}`;
      const res = await api.get(url);
      setRestaurants(res.data.data || []);
    } catch (err) {
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const filterByCity = async (city) => {
    setSelectedCity(city);
    try {
      setLoading(true);
      let url = '/restaurants?';
      if (city) url += `city=${encodeURIComponent(city)}&`;
      if (searchTerm) url += `search=${encodeURIComponent(searchTerm)}`;
      const res = await api.get(url);
      setRestaurants(res.data.data || []);
    } catch (err) {
      console.error('Filter city error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl mx-4 sm:mx-6 lg:mx-8 mt-6 min-h-[420px] flex items-center shadow-2xl">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80"
          alt=""
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 py-14">
          <div className="max-w-2xl animate-fade-up">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-600 text-white text-xs font-bold mb-4">
              <Sparkles className="w-3.5 h-3.5" /> Free delivery on your first order
            </span>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.05] text-white">
              Discover the best <span className="text-brand-400">food</span> near you
            </h1>
            <p className="mt-4 text-white/80 text-base sm:text-lg">
              Top-rated restaurants, fresh meals and fast delivery, all in one place.
            </p>

            <form onSubmit={handleSearch} className="mt-8 flex flex-col sm:flex-row bg-white rounded-2xl p-1.5 shadow-2xl max-w-2xl">
              <div className="flex items-center gap-2 px-4 sm:border-r border-stone-200 text-stone-600 text-sm font-semibold">
                <MapPin className="w-4 h-4 text-brand-600" />
                <select
                  value={selectedCity}
                  onChange={(e) => filterByCity(e.target.value)}
                  className="bg-transparent py-3 focus:outline-none cursor-pointer"
                >
                  <option value="">All Cities</option>
                  <option value="Bangalore">Bangalore</option>
                  <option value="Mumbai">Mumbai</option>
                </select>
              </div>
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search for restaurant or cuisine"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-transparent text-ink placeholder-stone-400 font-medium text-sm focus:outline-none"
                />
              </div>
              <button type="submit" className="btn-primary sm:px-8 py-3">Search</button>
            </form>
          </div>

          {/* Floating chips */}
          <div className="hidden lg:flex absolute right-12 top-16 flex-col gap-4">
            <div className="animate-float bg-white/95 rounded-2xl px-4 py-3 shadow-xl text-sm font-bold text-ink">⚡ 30 min delivery</div>
            <div className="animate-float bg-white/95 rounded-2xl px-4 py-3 shadow-xl text-sm font-bold text-ink ml-10" style={{ animationDelay: '1.2s' }}>⭐ 4.5+ top rated</div>
          </div>
        </div>
      </section>

      {/* Cuisine Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-xl font-bold text-stone-900 tracking-tight">Explore Categories</h2>
            <p className="text-xs text-stone-500">Curated cuisines from master culinary chefs</p>
          </div>
        </div>

        <div className="stagger grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4">
          {categories.map((cat) => (
            <div
              key={cat.category_id}
              onClick={() => setSelectedCategory(selectedCategory === cat.category_id ? null : cat.category_id)}
              className={`cursor-pointer group p-3 rounded-2xl border transition-all text-center flex flex-col items-center ${
                selectedCategory === cat.category_id
                  ? 'bg-brand-50 border-brand-500 shadow-md shadow-brand-500/10 scale-105'
                  : 'bg-white border-stone-200 hover:border-brand-300 hover:shadow-sm'
              }`}
            >
              <div className="w-16 h-16 rounded-full overflow-hidden mb-2 bg-stone-100 group-hover:scale-105 transition-transform">
                <img
                  src={cat.image_url || 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?w=200&q=80'}
                  alt={cat.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xs font-bold text-stone-800 line-clamp-1">{cat.name}</span>
              <span className="text-[10px] text-stone-400">{cat.total_items || 0} items</span>
            </div>
          ))}
        </div>
      </section>

      {/* Restaurant Listing Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-extrabold text-stone-900 tracking-tight">Top Restaurants Near You</h2>
            <p className="text-xs text-stone-500">Top-rated kitchens delivering to your doorstep</p>
          </div>

          {/* City Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1">
            <button
              onClick={() => filterByCity('')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCity === ''
                  ? 'bg-stone-900 text-white'
                  : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-100'
              }`}
            >
              All Cities
            </button>
            <button
              onClick={() => filterByCity('Bangalore')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1 ${
                selectedCity === 'Bangalore'
                  ? 'bg-stone-900 text-white'
                  : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-100'
              }`}
            >
              <MapPin className="w-3 h-3" /> Bangalore
            </button>
            <button
              onClick={() => filterByCity('Mumbai')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1 ${
                selectedCity === 'Mumbai'
                  ? 'bg-stone-900 text-white'
                  : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-100'
              }`}
            >
              <MapPin className="w-3 h-3" /> Mumbai
            </button>
          </div>
        </div>

        {/* Restaurant Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="skeleton rounded-3xl h-72" />
            ))}
          </div>
        ) : restaurants.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-stone-200 max-w-md mx-auto my-8">
            <Filter className="w-12 h-12 text-stone-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-stone-800">No Restaurants Found</h3>
            <p className="text-xs text-stone-500 mt-1">Try resetting your search query or city filter.</p>
            <button
              onClick={() => { setSearchTerm(''); filterByCity(''); }}
              className="mt-4 px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-bold hover:bg-brand-700"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {restaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.restaurant_id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;

