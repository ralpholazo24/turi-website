import type { Metadata } from "next";
import { NavBar } from "../components/NavBar";
import { Footer } from "../components/Footer";
import { appConfig } from "../config/app";

export const metadata: Metadata = {
  title: `Terms of Service – ${appConfig.name}`,
  description: `Terms of Service for ${appConfig.fullName}`,
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <NavBar />
      <main className="max-w-4xl mx-auto px-4 sm:px-8 py-16">
        <h1 className="text-4xl sm:text-5xl font-bold mb-8 text-gray-900">
          Terms of Service
        </h1>

        <div className="prose prose-lg max-w-none space-y-8 text-gray-700">
          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900">
              Use of App
            </h2>
            <p>
              By downloading and using {appConfig.name}, you agree to use the app in
              accordance with these Terms of Service. {appConfig.name} is provided "as is"
              for your personal or organizational use to track tasks and manage
              turn rotations within groups.
            </p>
            <p>
              You agree not to use the app for any unlawful purpose or in any
              way that could damage, disable, or impair the app or interfere
              with any other party's use of the app.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900">
              Data Ownership
            </h2>
            <p>
              All data you create within {appConfig.name} (including groups, members, tasks,
              and turn history) is stored locally on your device. You retain
              full ownership and control of this data. We do not access, store,
              or claim ownership of any data you create in the app.
            </p>
            <p>
              You are responsible for backing up your data. We are not
              responsible for any loss of data that may occur due to device
              failure, app updates, or other circumstances.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900">
              Liability Limitation
            </h2>
            <p>
              To the maximum extent permitted by law, {appConfig.name} and its developers
              shall not be liable for any indirect, incidental, special,
              consequential, or punitive damages, or any loss of profits or
              revenues, whether incurred directly or indirectly, or any loss of
              data, use, goodwill, or other intangible losses resulting from
              your use of the app.
            </p>
            <p>
              The app is provided "as is" without warranties of any kind,
              either express or implied, including but not limited to
              merchantability, fitness for a particular purpose, or
              non-infringement.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900">Contact</h2>
            <p>
              If you have questions about these Terms of Service, please
              contact us at{" "}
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

