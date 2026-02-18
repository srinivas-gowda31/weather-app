/**
 * 7-day forecast as small cards
 */

import GlassCard from '../GlassCard';
import { formatShortDate } from '../../utils/date';

export default function ForecastCards({ forecast, units = 'm' }) {
  if (!forecast || typeof forecast !== 'object') return null;

  const tempUnit = units === 'f' ? '°F' : '°C';
  const dates = Object.keys(forecast).sort();

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
      {dates.map((date) => {
        const day = forecast[date];
        const icon = day?.hourly?.[0]?.weather_icons?.[0] ?? day?.weather_icons?.[0];
        const desc = day?.hourly?.[0]?.weather_descriptions?.[0] ?? day?.weather_descriptions?.[0];
        return (
          <GlassCard key={date} className="text-center py-4">
            <p className="text-white/90 font-medium text-sm">{formatShortDate(date)}</p>
            {icon && (
              <img
                src={icon}
                alt={desc || ''}
                className="w-10 h-10 mx-auto my-2 object-contain"
              />
            )}
            <p className="text-white/70 text-xs truncate px-1">{desc}</p>
            <p className="text-white font-semibold mt-2">
              {day.maxtemp != null && day.mintemp != null
                ? `${day.mintemp}${tempUnit} / ${day.maxtemp}${tempUnit}`
                : '—'}
            </p>
          </GlassCard>
        );
      })}
    </div>
  );
}
