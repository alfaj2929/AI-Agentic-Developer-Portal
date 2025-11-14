// src/components/ui/CatalogStepper.jsx
import React, { useState } from "react";
import { FaPen, FaPlus, FaStar, FaRegEye } from "react-icons/fa";

const steps = [
  {
    step: 1,
    title: "Edit & enhance epic",
    icon: <FaPen className="text-blue-600 animate-bounce" />, 
    content: [
      "Epic: Launch E-commerce platform for groceries & beauty products in India.",
      "Enable product categorization (Fruits, Vegetables, Meats, etc.).",
      "Ensure website access with responsive design.",
      "Secure authentication and personalized shopping experience."
    ]
  },
  {
    step: 2,
    title: "Additional context",
    icon: <FaPlus className="text-blue-600 animate-bounce" />, 
    content: [
      "Users prefer regional products; filter options should be localized.",
      "Fast-loading UI with category filters, popular items & recent orders.",
      "Support promotional offers, delivery scheduling, and cart price visibility."
    ]
  },
  {
    step: 3,
    title: "Generate user story",
    icon: <FaStar className="text-blue-600 animate-bounce" />, 
    content: [
      "As a customer, I want to browse products by category so I can find items easily.",
      "As a user, I want to search products using a responsive search bar.",
      "As a shopper, I want to add items to cart with visible price and quantity.",
      "As a user, I want to view my cart summary and delivery options before checkout."
    ]
  },
  {
    step: 4,
    title: "Review & publish user story",
    icon: <FaRegEye className="text-blue-600 animate-bounce" />, 
    content: [
      "Ensure product listing includes photo, title, rating, and description.",
      "Validate authentication flow and cart/checkout experience.",
      "Confirm integration with offers, personalized suggestions, and delivery options.",
      "Add 'Publish to Jira' trigger for final deployment."
    ],
    button: {
      label: "Publish to Jira",
      action: () => alert("Published to Jira!")
    }
  }
];

const CatalogStepper = () => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [openedStep, setOpenedStep] = useState(null);

  const step = steps[currentStepIndex];

  const handleOpenStep = () => {
    setOpenedStep(currentStepIndex);
  };

  const nextStep = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
      setOpenedStep(null);
    }
  };

  const prevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
      setOpenedStep(null);
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-md transition-all duration-500 ease-in-out">
      <div
        className="flex flex-col items-center justify-center gap-4 cursor-pointer group"
        onClick={handleOpenStep}
      >
        <div className="w-10 h-10 flex items-center justify-center bg-blue-100 rounded-full shadow-md group-hover:scale-105 transition-transform">
          {step.icon}
        </div>
        <span className="text-md font-semibold text-blue-700 group-hover:underline">
          Step {step.step}
        </span>
      </div>

      {openedStep === currentStepIndex && (
        <div className="mt-4 border-t pt-4 animate-fade-in">
          <h3 className="text-lg font-semibold mb-3 text-blue-800 text-center">
            {step.title}
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-sm text-gray-700">
            {step.content.map((item, idx) => (
              <li
                key={idx}
                className="transition-opacity duration-300 hover:text-blue-600"
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="flex justify-between mt-6">
            <button
              className="px-4 py-2 text-sm bg-gray-200 text-gray-700 rounded shadow hover:bg-blue-100 hover:text-blue-600 transition-colors"
              onClick={prevStep}
              disabled={currentStepIndex === 0}
            >
              Previous
            </button>
            {step.button ? (
              <button
                className="px-4 py-2 text-sm bg-blue-600 text-white rounded shadow hover:bg-blue-700 animate-pulse"
                onClick={step.button.action}
              >
                {step.button.label}
              </button>
            ) : (
              <button
                className="px-4 py-2 text-sm bg-blue-600 text-white rounded shadow hover:bg-blue-700"
                onClick={nextStep}
              >
                Next
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CatalogStepper;
