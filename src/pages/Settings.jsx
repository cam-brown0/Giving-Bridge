import { useState } from "react";

export default function Settings() {
  const [darkMode, setDarkMode] =
    useState(false);

  return (
    <div className="bg-[#fafaf7] min-h-screen">
      <div className="max-w-4xl mx-auto px-8 py-12">
        <h1 className="text-5xl font-bold">
          Settings
        </h1>

        <p className="text-gray-500 mt-3">
          Manage your account preferences and profile information.
        </p>

        {/* Profile */}
        <section className="bg-white rounded-3xl p-8 shadow-sm mt-10">
          <h2 className="text-2xl font-bold">
            Profile Information
          </h2>

          <div className="grid md:grid-cols-2 gap-5 mt-6">
            <input
              placeholder="First Name"
              className="border rounded-xl px-4 py-3"
            />

            <input
              placeholder="Last Name"
              className="border rounded-xl px-4 py-3"
            />
          </div>

          <input
            placeholder="Email Address"
            className="w-full border rounded-xl px-4 py-3 mt-5"
          />

          <button className="mt-6 bg-green-500 text-white px-6 py-3 rounded-full">
            Save Profile
          </button>
        </section>

        {/* Organization */}
        <section className="bg-white rounded-3xl p-8 shadow-sm mt-8">
          <h2 className="text-2xl font-bold">
            Organization Affiliation
          </h2>

          <p className="text-gray-500 mt-2">
            Optional. Associate your account with a school,
            company, community group, or nonprofit.
          </p>

          <input
            placeholder="Organization Name"
            className="w-full border rounded-xl px-4 py-3 mt-5"
          />

          <button className="mt-6 bg-green-500 text-white px-6 py-3 rounded-full">
            Save Organization
          </button>
        </section>

        {/* Password */}
        <section className="bg-white rounded-3xl p-8 shadow-sm mt-8">
          <h2 className="text-2xl font-bold">
            Password & Security
          </h2>

          <div className="space-y-4 mt-6">
            <input
              type="password"
              placeholder="Current Password"
              className="w-full border rounded-xl px-4 py-3"
            />

            <input
              type="password"
              placeholder="New Password"
              className="w-full border rounded-xl px-4 py-3"
            />

            <input
              type="password"
              placeholder="Confirm New Password"
              className="w-full border rounded-xl px-4 py-3"
            />
          </div>

          <button className="mt-6 bg-green-500 text-white px-6 py-3 rounded-full">
            Update Password
          </button>
        </section>

        {/* Appearance */}
        <section className="bg-white rounded-3xl p-8 shadow-sm mt-8">
          <h2 className="text-2xl font-bold">
            Appearance
          </h2>

          <div className="flex justify-between items-center mt-6">
            <div>
              <h3 className="font-semibold">
                Dark Mode
              </h3>

              <p className="text-gray-500 text-sm">
                Toggle between light and dark themes.
              </p>
            </div>

            <button
              onClick={() =>
                setDarkMode(!darkMode)
              }
              className={`w-16 h-8 rounded-full transition ${
                darkMode
                  ? "bg-green-500"
                  : "bg-gray-300"
              }`}
            >
              <div
                className={`w-6 h-6 bg-white rounded-full transition transform ${
                  darkMode
                    ? "translate-x-8"
                    : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </section>

        {/* Notifications */}
        <section className="bg-white rounded-3xl p-8 shadow-sm mt-8">
          <h2 className="text-2xl font-bold">
            Notifications
          </h2>

          <div className="space-y-5 mt-6">
            <label className="flex items-center gap-3">
              <input type="checkbox" />

              Email me when a need I funded is fulfilled.
            </label>

            <label className="flex items-center gap-3">
              <input type="checkbox" />

              Send stories and impact updates.
            </label>

            <label className="flex items-center gap-3">
              <input type="checkbox" />

              Notify me about new needs in categories I support.
            </label>
          </div>
        </section>

        {/* Interests */}
        <section className="bg-white rounded-3xl p-8 shadow-sm mt-8 mb-12">
          <h2 className="text-2xl font-bold">
            Causes I Care About
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
            <label>
              <input type="checkbox" /> Animal Welfare
            </label>

            <label>
              <input type="checkbox" /> Education
            </label>

            <label>
              <input type="checkbox" /> Food Security
            </label>

            <label>
              <input type="checkbox" /> Women's Shelters
            </label>

            <label>
              <input type="checkbox" /> Homeless Services
            </label>

            <label>
              <input type="checkbox" /> Youth Programs
            </label>
          </div>
        </section>
      </div>
    </div>
  );
}