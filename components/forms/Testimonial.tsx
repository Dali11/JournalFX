import { TESTIMONIALS } from '@/lib/constants'
import { Star, TrendingUp } from 'lucide-react'
import React from 'react'

const Testimonial = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-yellow-500" />
          </div>
          <h2 className="text-3xl font-bold text-white">What Traders Love</h2>
        </div>
        <p className="text-slate-400 leading-relaxed">
          Join a community of successful traders who&apos;ve transformed their trading journey with Signalist.
        </p>
      </div>

      {/* Testimonials */}
      <div className="space-y-6">
        {TESTIMONIALS.map((testimonial) => (
          <div
            key={testimonial.id}
            className="group p-6 bg-slate-800/50 border border-slate-700/50 rounded-xl hover:border-slate-600 hover:bg-slate-800/70 transition"
          >
            {/* Rating */}
            <div className="flex gap-1 mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
              ))}
            </div>

            {/* Quote */}
            <p className="text-slate-100 leading-relaxed mb-4 text-sm">
              &quot;{testimonial.quote}&quot;
            </p>

            {/* Author */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                {testimonial.author[0]}
              </div>
              <div>
                <p className="font-semibold text-white text-sm">{testimonial.author}</p>
                <p className="text-xs text-slate-400">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-700">
        <div className="text-center">
          <p className="text-2xl font-bold text-yellow-500">10K+</p>
          <p className="text-xs text-slate-400">Active Traders</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-yellow-500">4.9/5</p>
          <p className="text-xs text-slate-400">Average Rating</p>
        </div>
      </div>
    </div>
  )
}

export default Testimonial