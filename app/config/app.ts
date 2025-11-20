/**
 * App Configuration
 *
 * Centralized settings for the Turi app website.
 * Update these values to change app information across the site.
 */

export const appConfig = {
  // App Information
  name: "Turi",
  fullName: "Turi – Task & Turn Tracker",
  tagline:
    "A simple way to track tasks and whose turn it is — perfect for any group.",
  description:
    "A simple way to track tasks and whose turn it is — perfect for any group.",

  // Contact Information
  supportEmail: "ralpholazo@gmail.com",

  // App Store Links
  appStore: {
    ios: "https://apps.apple.com/app/turi/id123456789",
    android: null, // Set when available
  },

  // Hero Section
  hero: {
    title: "Your tasks like\nnever before.",
    subtitle:
      "A simple way to track tasks and whose turn it is — perfect for any group.",
  },

  // Features Section
  features: {
    title: "The Smart, Fair, and\nSuperior Way to Track",
    items: [
      {
        title: "Local-Only Storage",
        description:
          "All your data stays on your device. No cloud, no accounts, no worries. Your groups, tasks, and turn history remain completely private and secure.",
        features: ["Device Storage", "No Cloud Sync", "Instant Access"],
        image: "/app/854CC005-E8FF-44F2-A5A8-FB30C4E0F4DA.png",
      },
      {
        title: "Automatic Turn Tracking",
        description:
          "Turi automatically rotates turns so everyone gets a fair share of tasks. No more arguments about whose turn it is—the app handles it all.",
        features: ["Fair Rotation", "Equal Distribution", "Schedule Tracking"],
        image: "/app/37604EE7-E500-471D-811A-BE099B780A24.png",
      },
      {
        title: "Simple Grouped Tasks",
        description:
          "Organize tasks by groups and track them with ease. Perfect for families, couples, housemates, and small teams.",
        features: [
          "Group Organization",
          "Member Management",
          "Task Scheduling",
        ],
        image: "/app/19B1D8B0-96B1-49B5-BA07-D841AABF3A7E.png",
      },
    ],
  },
} as const;
