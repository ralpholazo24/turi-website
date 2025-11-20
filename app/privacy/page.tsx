import type { Metadata } from "next";
import { NavBar } from "../components/NavBar";
import { Footer } from "../components/Footer";
import { appConfig } from "../config/app";

export const metadata: Metadata = {
  title: `Privacy Policy – ${appConfig.name}`,
  description: `Privacy Policy for ${appConfig.fullName}`,
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <NavBar />
      <main className="max-w-4xl mx-auto px-4 sm:px-8 py-16">
        <h1 className="text-4xl sm:text-5xl font-bold mb-8 text-gray-900">
          Privacy Policy
        </h1>

        <div className="prose prose-lg max-w-none space-y-8 text-gray-700">
          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900">
              Introduction
            </h2>
            <p>
              {appConfig.name} ("we," "our," or "us") is committed to protecting your
              privacy. This Privacy Policy explains how we handle information
              when you use our mobile application.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900">
              Data We Collect
            </h2>
            <p>
              {appConfig.name} is designed with privacy in mind. All data you create within
              the app (groups, members, tasks, and turn history) is stored
              locally on your device. We do not collect, transmit, or store any
              personal information on our servers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900">
              Anonymous Analytics
            </h2>
            <p>
              We may collect anonymous usage analytics to help improve the app.
              This information does not include any personal data or content you
              create in the app. Analytics may include general usage patterns,
              app crashes, and performance metrics.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900">
              Data We Do Not Collect
            </h2>
            <p>
              We do not collect, store, or transmit:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Your name, email address, or any personal identifiers</li>
              <li>Groups, members, or tasks you create</li>
              <li>Turn history or task completion data</li>
              <li>Location information</li>
              <li>Device identifiers or advertising IDs</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900">Contact</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us
              at{" "}
              <a
                href={`mailto:${appConfig.supportEmail}`}
                className="text-blue-600 hover:text-blue-800 underline"
              >
                {appConfig.supportEmail}
              </a>
              .
            </p>
          </section>

          <section className="pt-8">
            <p className="text-sm text-gray-500">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

