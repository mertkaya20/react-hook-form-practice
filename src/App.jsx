import React from "react";
import { useForm, Controller } from "react-hook-form";

const CITIES = [
  { value: "istanbul", label: "Istanbul" },
  { value: "ankara", label: "Ankara" },
  { value: "izmir", label: "Izmir" },
];

const PASSWORD_REGEX = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[a-zA-Z0-9]{8,}$/;
const EMAIL_REGEX = /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/;

const inputBaseClass =
  "w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition";
const inputValidClass =
  "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";
const inputErrorClass =
  "border-red-400 bg-red-50 focus:ring-2 focus:ring-red-200";

const getInputClass = (hasError) =>
  `${inputBaseClass} ${hasError ? inputErrorClass : inputValidClass}`;

const ErrorMessage = ({ message }) =>
  message ? (
    <p className="mt-1 text-xs text-red-500" role="alert">
      {message}
    </p>
  ) : null;

const App = () => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    control,
    formState: { errors, isValid },
  } = useForm({ mode: "onBlur" });

  // Watch only the password field for confirmation validation (performance optimization)
  const password = watch("password");

  const onSubmit = () => {
    reset();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Sign Up</h1>
        <p className="text-sm text-gray-500 mb-8">
          Please fill in all required fields.
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
          noValidate
        >
          {/* First Name */}
          <div>
            <label
              htmlFor="firstName"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              First Name
            </label>
            <input
              type="text"
              id="firstName"
              placeholder="Enter your first name"
              className={getInputClass(errors.firstName)}
              {...register("firstName", {
                required: "Please enter your first name.",
                minLength: {
                  value: 3,
                  message: "Must be at least 3 characters.",
                },
              })}
            />
            <ErrorMessage message={errors.firstName?.message} />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="example@email.com"
              className={getInputClass(errors.email)}
              {...register("email", {
                required: "Please enter your email address.",
                pattern: {
                  value: EMAIL_REGEX,
                  message: "Please enter a valid email address.",
                },
              })}
            />
            <ErrorMessage message={errors.email?.message} />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="••••••••"
              className={getInputClass(errors.password)}
              {...register("password", {
                required: "Please set a password.",
                pattern: {
                  value: PASSWORD_REGEX,
                  message:
                    "Password must be at least 8 characters and include one uppercase letter, one lowercase letter, and one number.",
                },
              })}
            />
            <ErrorMessage message={errors.password?.message} />
          </div>

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              placeholder="••••••••"
              className={getInputClass(errors.confirmPassword)}
              {...register("confirmPassword", {
                required: "Please confirm your password.",
                validate: (value) =>
                  value === password || "Passwords do not match.",
              })}
            />
            <ErrorMessage message={errors.confirmPassword?.message} />
          </div>

          {/* City */}
          <div>
            <label
              htmlFor="city"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              City
            </label>
            <Controller
              name="city"
              control={control}
              rules={{ required: "Please select your city." }}
              render={({ field }) => (
                <select
                  id="city"
                  {...field}
                  className={`${getInputClass(errors.city)} bg-white`}
                >
                  <option value="">Select a city</option>
                  {CITIES.map(({ value, label }) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              )}
            />
            <ErrorMessage message={errors.city?.message} />
          </div>

          {/* Gender */}
          <div>
            <p className="block text-sm font-medium text-gray-700 mb-2">
              Gender
            </p>
            <div className="flex gap-6">
              {[
                { value: "male", label: "Male" },
                { value: "female", label: "Female" },
              ].map(({ value, label }) => (
                <label
                  key={value}
                  className="flex items-center gap-2 cursor-pointer text-sm text-gray-700"
                >
                  <input
                    type="radio"
                    value={value}
                    className="accent-blue-500 w-4 h-4"
                    {...register("gender", {
                      required: "Please select your gender.",
                    })}
                  />
                  {label}
                </label>
              ))}
            </div>
            <ErrorMessage message={errors.gender?.message} />
          </div>

          {/* Terms & Conditions */}
          <div>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                id="terms"
                className="accent-blue-500 w-4 h-4 mt-0.5 shrink-0"
                {...register("terms", {
                  required: "You must accept the terms and conditions.",
                })}
              />
              <span className="text-sm text-gray-600">
                I have read and agree to the{" "}
                <span className="text-blue-500 underline cursor-pointer">
                  Terms and Conditions
                </span>
                .
              </span>
            </label>
            <ErrorMessage message={errors.terms?.message} />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!isValid}
            className="w-full py-3 rounded-lg text-sm font-semibold transition
              bg-blue-600 text-white hover:bg-blue-700 active:scale-95
              disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed disabled:scale-100"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default App;
