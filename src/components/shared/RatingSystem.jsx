import React, { useState } from 'react';
import { FaStar, FaUserCircle, FaCalendarAlt, FaCar } from 'react-icons/fa';
import Button from '../Button';

/**
 * Reusable Rating Stars Component (Supports display & edit modes)
 */
export const RatingStars = ({ rating = 5, size = 14, interactive = false, onChange }) => {
  const [hoverVal, setHoverVal] = useState(0);

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= (hoverVal || rating);
        return (
          <button
            key={star}
            type="button"
            disabled={!interactive}
            onClick={() => onChange && onChange(star)}
            onMouseEnter={() => interactive && setHoverVal(star)}
            onMouseLeave={() => interactive && setHoverVal(0)}
            className={`${interactive ? 'cursor-pointer hover:scale-110 transition-transform' : 'pointer-events-none'}`}
            style={{ width: size, height: size }}
          >
            <FaStar
              size={size}
              className={filled ? 'text-amber-500' : 'text-secondary-200'}
            />
          </button>
        );
      })}
    </div>
  );
};

/**
 * Reusable Review Card Component
 */
export const ReviewCard = ({ review }) => {
  const { name, rating, comment, date, vehicleType, serviceType } = review;
  const initials = name.split(' ').map(n => n[0]).join('');

  return (
    <div className="p-5 bg-white border border-secondary-200/60 rounded-2xl shadow-xs space-y-3 text-left">
      <div className="flex justify-between items-start gap-4">
        <div className="flex gap-3">
          <div className="h-9 w-9 rounded-xl bg-secondary-100 text-secondary-600 font-display font-black text-xs flex items-center justify-center border border-secondary-200">
            {initials}
          </div>
          <div>
            <h4 className="text-xs font-bold text-secondary-800 font-display leading-tight">{name}</h4>
            <div className="flex items-center gap-2 mt-1">
              <RatingStars rating={rating} size={11} />
              <span className="text-[10px] text-secondary-400 font-semibold">{date}</span>
            </div>
          </div>
        </div>
        
        {/* Service type badge */}
        <span className="text-[9px] font-bold text-secondary-500 bg-secondary-50 border border-secondary-200 px-2 py-0.5 rounded-lg">
          {serviceType}
        </span>
      </div>

      <p className="text-xs text-secondary-500 font-medium leading-relaxed">{comment}</p>
      
      {vehicleType && (
        <div className="flex items-center gap-1.5 text-[10px] text-secondary-400 font-semibold">
          <FaCar size={10} />
          <span>Vehicle: {vehicleType}</span>
        </div>
      )}
    </div>
  );
};

/**
 * Reusable Write Review Form Component
 */
export const WriteReviewForm = ({ onSubmit, vehicleOptions = [], defaultService = 'Breakdown Repair' }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [vehicle, setVehicle] = useState(vehicleOptions[0]?.value || '');
  const [service, setService] = useState(defaultService);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    onSubmit && onSubmit({
      rating,
      comment,
      vehicle,
      service,
      date: new Date().toISOString().split('T')[0]
    });

    setSuccess(true);
    setComment('');
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      {/* Stars select */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-secondary-700 tracking-wide font-display">Rating Score</label>
        <RatingStars rating={rating} size={22} interactive onChange={setRating} />
      </div>

      {vehicleOptions.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-secondary-700 tracking-wide font-display">Vehicle</label>
          <select
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
            className="w-full rounded-xl py-2.5 px-4 bg-white border border-secondary-200 text-xs font-bold text-secondary-800 focus:outline-none focus-ring"
          >
            {vehicleOptions.map((v) => (
              <option key={v.value} value={v.value}>
                {v.label}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Comment */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-secondary-700 tracking-wide font-display">Your Feedback Review</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
          rows={3}
          placeholder="Share your assistance experience (arrival speed, helpfulness, cost resolution)..."
          className="w-full rounded-xl py-2.5 px-4 bg-white border border-secondary-200 text-xs text-secondary-800 focus:outline-none focus-ring"
        />
      </div>

      {success && (
        <p className="text-xs text-emerald-600 font-bold">Feedback review submitted successfully!</p>
      )}

      <Button type="submit" variant="primary" className="w-full text-xs py-2.5">
        Submit Review
      </Button>
    </form>
  );
};

/**
 * Reusable Review Summary (Average Rating & Distribution Bars)
 */
export const ReviewSummary = ({ reviews = [] }) => {
  const totalReviews = reviews.length;
  
  const average = totalReviews > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1)
    : '0.0';

  // Compute stars breakdown
  const starCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  reviews.forEach((r) => {
    const rate = Math.round(r.rating);
    if (starCounts[rate] !== undefined) starCounts[rate]++;
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-secondary-50/50 border border-secondary-200/50 rounded-2xl shadow-xs">
      
      {/* Left average score block */}
      <div className="flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-secondary-200 pb-6 md:pb-0 md:pr-6">
        <h3 className="text-5xl font-black text-secondary-800 font-display">{average}</h3>
        <div className="mt-2.5">
          <RatingStars rating={parseFloat(average)} size={16} />
        </div>
        <p className="text-[10px] text-secondary-400 font-bold uppercase tracking-wider mt-3">
          Based on {totalReviews} reviews
        </p>
      </div>

      {/* Middle Distribution bars */}
      <div className="md:col-span-2 space-y-2 flex flex-col justify-center">
        {[5, 4, 3, 2, 1].map((star) => {
          const count = starCounts[star] || 0;
          const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
          
          return (
            <div key={star} className="flex items-center gap-3 text-xs font-semibold text-secondary-500">
              <span className="w-4 text-left font-display font-bold">{star}★</span>
              <div className="flex-1 h-2.5 bg-secondary-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-500 rounded-full transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <span className="w-8 text-right font-display text-[10px] text-secondary-400 font-bold">
                {Math.round(percentage)}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
