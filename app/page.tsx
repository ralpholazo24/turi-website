import type { Metadata } from "next";
import { NavBar } from "./components/NavBar";
import { Footer } from "./components/Footer";
import { AppCarousel } from "./components/AppCarousel";
import { appConfig } from "./config/app";

export const metadata: Metadata = {
  title: appConfig.fullName,
  description: appConfig.description,
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <NavBar />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="py-24 sm:py-32 md:py-40">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-black mb-6 leading-tight">
              {appConfig.hero.title.split("\n").map((line, i) => (
                <span key={i}>
                  {line}
                  {i < appConfig.hero.title.split("\n").length - 1 && <br />}
                </span>
              ))}
            </h1>
            <p className="text-lg sm:text-xl text-black max-w-xl mx-auto mb-10 leading-relaxed">
              {appConfig.hero.subtitle}
            </p>
            <a
              href={appConfig.appStore.ios}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <img
                src="https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/en-us?size=250x83&releaseDate=1609459200"
                alt="Download on the App Store"
                className="h-14 w-auto mx-auto hover:opacity-80 transition-opacity"
              />
            </a>
          </div>
        </section>

        {/* App Images Carousel */}
        <section className="py-12 sm:py-16">
          <AppCarousel />
        </section>

        {/* Features Section */}
        <section className="py-20 sm:py-28">
          <div className="mb-20">
            <h2 className="text-4xl sm:text-5xl font-bold text-black leading-tight">
              {appConfig.features.title.split("\n").map((line, i) => (
                <span key={i}>
                  {line}
                  {i < appConfig.features.title.split("\n").length - 1 && <br />}
                </span>
              ))}
            </h2>
          </div>

          <div className="space-y-16">
            {appConfig.features.items.map((feature, index) => (
              <div
                key={index}
                className="border border-black rounded-lg p-8 sm:p-10"
              >
                <h3 className="text-2xl sm:text-3xl font-bold text-black mb-4">
                  {feature.title}
                </h3>
                <p className="text-base sm:text-lg text-black mb-8 leading-relaxed">
                  {feature.description}
                </p>
                <div className="space-y-3">
                  {feature.features.map((item, itemIndex) => (
                    <p key={itemIndex} className="text-black">
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
