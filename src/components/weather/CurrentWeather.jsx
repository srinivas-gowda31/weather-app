/**
 * Current weather – glassmorphism layout with live time and stat tiles
 */

import GlassCard from '../GlassCard';
import LiveTime from '../LiveTime';

export default function CurrentWeather({ data, units = 'm' }) {
  if (!data?.location || !data?.current) return null;

  const { location, current } = data;
  const tempUnit = units === 'f' ? '°F' : '°C';
  const speedUnit = units === 'f' ? 'mph' : 'km/h';
  const icon = current.weather_icons?.[0];
  const description = current.weather_descriptions?.[0] || '—';
  const timezoneId = location.timezone_id;

  return (
    <GlassCard className="text-white overflow-hidden">
      {/* Hero: location + live time + temp + icon */}
      <div className="text-center pb-8 border-b border-white/10">
        <h2 className="text-2xl sm:text-3xl font-semibold text-white/95 tracking-tight">
          {location.name}, {location.country}
        </h2>
        <div className="mt-2 text-white/80 text-lg">
          <LiveTime timezoneId={timezoneId} />
        </div>
        <div className="flex items-center justify-center gap-4 mt-6 flex-wrap">
          <span className="text-6xl sm:text-7xl font-bold text-white drop-shadow-md weather-temp">
            {current.temperature}
            <span className="text-3xl font-normal text-white/90">{tempUnit}</span>
          </span>
          {icon && (
            <img
              src={icon}
              alt={description}
              className="w-20 h-20 sm:w-24 sm:h-24 object-contain drop-shadow-lg weather-icon"
            />
          )}
        </div>
        <p className="text-xl text-white/90 mt-2 font-medium">{description}</p>
        <p className="text-white/60 text-sm mt-1">
          Feels like {current.feelslike}{tempUnit}
        </p>
      </div>

      {/* Stats grid – staggered appear */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-6">
        {[
          { label: 'Humidity', value: `${current.humidity}%`, sub: null },
          { label: 'Wind', value: `${current.wind_speed} ${speedUnit}`, sub: current.wind_dir },
          { label: 'Pressure', value: String(current.pressure), sub: 'mb' },
          { label: 'UV Index', value: String(current.uv_index ?? '—'), sub: null },
        ].map((item, i) => (
          <div
            key={item.label}
            className="glass-tile rounded-2xl px-4 py-4 sm:px-5 sm:py-5 text-center transition-all duration-300 hover:scale-[1.03] hover:bg-white/10 list-item-anim"
            style={{ animationDelay: `${0.2 + i * 0.08}s` }}
          >
            <p className="text-white/50 text-xs uppercase tracking-widest font-medium">{item.label}</p>
            <p className="text-2xl sm:text-3xl font-bold text-white mt-1">{item.value}</p>
            {item.sub && <p className={item.label === 'Wind' ? 'text-white/70 text-sm' : 'text-white/60 text-xs'}>{item.sub}</p>}
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
