import React from 'react';

const Plans: React.FC = () => {
  const plans = [
    {
      name: 'Basic Plan',
      price: '$19/month',
      features: ['Feature 1', 'Feature 2', 'Feature 3'],
    },
    {
      name: 'Pro Plan',
      price: '$49/month',
      features: ['Feature 1', 'Feature 2', 'Feature 3', 'Feature 4'],
    },
    {
      name: 'Enterprise Plan',
      price: 'Contact Us',
      features: ['Feature 1', 'Feature 2', 'Feature 3', 'Feature 4', 'Feature 5'],
    },
  ];

  return (
    <div className="container mx-auto py-16">
      <h2 className="text-3xl font-semibold text-center mb-8">Our Plans</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <div key={index} className="border rounded-lg p-6 shadow-lg">
            <h3 className="text-xl font-semibold mb-4">{plan.name}</h3>
            <p className="text-2xl font-bold mb-4">{plan.price}</p>
            <ul className="mb-4">
              {plan.features.map((feature, i) => (
                <li key={i} className="text-gray-700">{feature}</li>
              ))}
            </ul>
            <button className="btn btn-primary w-full">Select Plan</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Plans; 