export type WeatherData = {
  location: string
  temperature: number
  feelsLike: number
  humidity: number
  windSpeed: number
  weatherCode: number
  temperatureMax: number
  temperatureMin: number
  isDay: boolean
}

const CONDITIONS: Record<number, string> = {
  0: "Ciel dégagé",
  1: "Principalement dégagé",
  2: "Partiellement nuageux",
  3: "Couvert",
  45: "Brouillard",
  48: "Brouillard givrant",
  51: "Bruine légère",
  53: "Bruine modérée",
  55: "Bruine dense",
  56: "Bruine verglaçante légère",
  57: "Bruine verglaçante dense",
  61: "Pluie légère",
  63: "Pluie modérée",
  65: "Forte pluie",
  66: "Pluie verglaçante légère",
  67: "Forte pluie verglaçante",
  71: "Neige légère",
  73: "Neige modérée",
  75: "Forte neige",
  77: "Grains de neige",
  80: "Averses légères",
  81: "Averses modérées",
  82: "Fortes averses",
  85: "Averses de neige légères",
  86: "Fortes averses de neige",
  95: "Orage",
  96: "Orage avec grêle légère",
  99: "Orage avec forte grêle",
}

export function getWeatherCondition(code: number): string {
  return CONDITIONS[code] ?? "Inconnu"
}

export function getWeatherEmoji(code: number, isDay: boolean): string {
  if (code === 0) return isDay ? "☀️" : "🌙"
  if (code === 1) return isDay ? "🌤️" : "🌙"
  if (code === 2) return "⛅"
  if (code === 3) return "☁️"
  if (code === 45 || code === 48) return "🌫️"
  if (code >= 51 && code <= 57) return "🌧️"
  if (code >= 61 && code <= 67) return "🌧️"
  if (code >= 71 && code <= 77) return "🌨️"
  if (code >= 80 && code <= 82) return "🌦️"
  if (code >= 85 && code <= 86) return "🌨️"
  if (code >= 95) return "⛈️"
  return "🌡️"
}

export async function getWeather(): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: "45.97",
    longitude: "4.78",
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,is_day",
    daily: "temperature_2m_max,temperature_2m_min",
    timezone: "Europe/Paris",
    forecast_days: "1",
  })
  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`)
  if (!response.ok) throw new Error(`Weather API error: ${response.status}`)
  const data = await response.json() as {
    current: {
      temperature_2m: number
      apparent_temperature: number
      relative_humidity_2m: number
      wind_speed_10m: number
      weather_code: number
      is_day: number
    }
    daily: {
      temperature_2m_max: number[]
      temperature_2m_min: number[]
    }
  }

  return {
    location: "St-Didier-de-Formans",
    temperature: data.current.temperature_2m,
    feelsLike: data.current.apparent_temperature,
    humidity: data.current.relative_humidity_2m,
    windSpeed: data.current.wind_speed_10m,
    weatherCode: data.current.weather_code,
    temperatureMax: data.daily.temperature_2m_max[0],
    temperatureMin: data.daily.temperature_2m_min[0],
    isDay: data.current.is_day === 1,
  }
}
