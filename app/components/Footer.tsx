import Link from "next/link";
import { appConfig } from "../config/app";

export function Footer() {
  return (
    <footer className="w-full py-12 px-4 sm:px-6 lg:px-8 border-t border-black mt-24">
      <div className="max-w-3xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-12">
          <div>
            <h4 className="font-bold text-black mb-4">Company</h4>
            <div className="flex flex-col gap-3">
              <Link
                href="/"
                className="text-black hover:opacity-70 transition-opacity"
              >
                Home
              </Link>
              <Link
                href="/privacy"
                className="text-black hover:opacity-70 transition-opacity"
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                className="text-black hover:opacity-70 transition-opacity"
              >
                Terms
              </Link>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-black mb-4">Downloads</h4>
            <div className="flex flex-col gap-3">
              <a
                href={appConfig.appStore.ios}
                target="_blank"
                rel="noopener noreferrer"
                className="text-black hover:opacity-70 transition-opacity"
              >
                For iPhone
              </a>
              {appConfig.appStore.android ? (
                <a
                  href={appConfig.appStore.android}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-black hover:opacity-70 transition-opacity"
                >
                  For Android
                </a>
              ) : (
                <span className="text-black opacity-50">For Android (Soon)</span>
              )}
            </div>
          </div>
        </div>
        <div className="pt-8">
          <p className="text-black">
            © {new Date().getFullYear()} {appConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

