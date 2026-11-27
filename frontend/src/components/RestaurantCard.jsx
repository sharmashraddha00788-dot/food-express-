import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, MapPin } from 'lucide-react';

const FALLBACK = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80';

const RestaurantCard = ({ restaurant }) => {
  const rating = parseFloat(restaurant.rating_avg || 0);
  const ratingColor = rating >= 4 ? 'bg-green-600' : rating >= 3 ? 'bg-lime-600' : 'bg-amber-500';

  return (
    <Link
      to={`/restaurant/${restaurant.restaurant_id}`}
      className="group block rounded-3xl bg-white p-2 card-lift"
    >
      {/* Image with bottom gradient, like Zomato */}
      <div className="relative h-52 w-full overflow-hidden rounded-2xl bg-stone-100">
        <img
          src={restaurant.image_url || FALLBACK}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 to-transparent" />
        <span className="absolute left-3 bottom-3 text-white font-extrabold text-sm tracking-wide drop-shadow">
          {restaurant.city}
        </span>
        <span className="absolute right-3 bottom-3 flex items-center gap-1 text-white/90 text-xs font-semibold">
          <Clock className="w-3.5 h-3.5" />
          {restaurant.opening_time?.slice(0, 5)} - {restaurant.closing_time?.slice(0, 5)}
        </span>
        {!restaurant.is_active && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center">
            <span className="bg-white text-brand-700 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider">
              Currently Closed
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="px-2 pt-3 pb-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-lg text-ink line-clamp-1 group-hover:text-brand-600 transition-colors">
            {restaurant.name}
          </h3>
          <span className={`${ratingColor} text-white text-xs font-bold px-2 py-1 rounded-lg flex items-center gap-0.5 shrink-0`}>
            {rating.toFixed(1)} <Star className="w-3 h-3 fill-white" />
          </span>
        </div>
        <p className="mt-1 text-sm text-stone-500 line-clamp-1">{restaurant.description}</p>
        <div className="mt-2 flex items-center justify-between text-xs text-stone-400">
          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{restaurant.city}</span>
          <span>{restaurant.total_reviews} reviews</span>
        </div>
      </div>
    </Link>
  );
};

export default RestaurantCard;
