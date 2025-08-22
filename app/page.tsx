"use client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Droplet, Search, Thermometer, Wind } from "lucide-react";
import { getWeatherData } from "./fetch";
import { useState } from "react";
import { WeatherData } from "@/types/weather";
import { Card, CardContent } from "@/components/ui/card";
import { useFormStatus } from "react-dom";
import locales from "@/locales/locales.json";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      <Search className={`w-4 h-4 ${pending ? "animate-spin" : ""}`} />
    </Button>
  );
}

export default function Home() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string>("");
  const [lang, setLang] = useState<"en" | "id">("en");
  const handleSearch = async (formData: FormData) => {
    const city = formData.get("city") as string;
    const { data, error: weatherError } = await getWeatherData(city);
    if (weatherError) {
      setError(weatherError);
      setWeather(null);
    }
    if (data) {
      setError("");
      setWeather(data);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-400 to-blue-500 p-4 flex items-center justify-center">
      <div className="w-full max-w-md space-y-4">
        <form action={handleSearch} className="flex gap-2">
          <div className="flex justify-end mb-1">
            <Button
              type="button"
              variant="outline"
              className="text-xs"
              onClick={() => setLang(lang === "en" ? "id" : "en")}>
              {lang === "en" ? "EN" : "ID"}
            </Button>
          </div>
          <Input
            name="city"
            type="text"
            placeholder={locales[lang].placeholder}
            className="bg-white/90"
            required
          />
          <SubmitButton />
        </form>

        {error && (
          <div className="text-center text-red-200 bg-red-500/20 rounded-md p-2">
            {error}
          </div>
        )}

        {weather && (
          <div>
            <Card className="bg-white/40 backdrop-blur">
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <h2 className="text-2xl font-bold">{weather.name}</h2>
                  <div className="flex items-center justify-center gap-2 mt-2">
                    <img
                      src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                      alt={weather.weather[0].description}
                      width={64}
                      height={64}
                    />
                    <div className="text-4xl font-bold">
                      {Math.round(weather.main.temp)}°C
                    </div>
                  </div>
                  <div className="text-gray-500 mt-1 capitalyze">
                    {weather.weather[0].description}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-6">
                  <div className="text-center">
                    <Thermometer className="w-6 h-6 mx-auto text-orange-500" />
                    <div className="mt-2 text-sm text-gray-500">
                      {locales[lang].Feels_like}
                    </div>
                    <div className="font-semibold">
                      {Math.round(weather.main.feels_like)}°C
                    </div>
                  </div>
                  <div className="text-center">
                    <Droplet className="w-6 h-6 mx-auto text-blue-500" />
                    <div className="mt-2 text-sm text-gray-500">
                      {locales[lang].Humidity}
                    </div>
                    <div className="font-semibold">
                      {Math.round(weather.main.humidity)}%
                    </div>
                  </div>
                  <div className="text-center">
                    <Wind className="w-6 h-6 mx-auto text-teal-500" />
                    <div className="mt-2 text-sm text-gray-500">
                      {locales[lang].Wind}
                    </div>
                    <div className="font-semibold">
                      {Math.round(weather.wind.speed)}m/s
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
