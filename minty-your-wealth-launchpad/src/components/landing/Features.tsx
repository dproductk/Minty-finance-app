import { Zap, Calendar, DollarSign, Tags, TrendingUp } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Quick Expense Entry",
    description: "Add expenses in seconds with Quick Chips for common purchases",
    gradient: "gradient-purple-orange",
  },
  {
    icon: Calendar,
    title: "Recurring Expenses",
    description: "Never miss a bill with Calendar View for all your subscriptions",
    gradient: "gradient-purple-pink",
  },
  {
    icon: DollarSign,
    title: "Income Tracking",
    description: "Celebrate paydays with a dedicated button and satisfying animation",
    gradient: "gradient-blue-purple",
  },
  {
    icon: Tags,
    title: "Smart Categories",
    description: "Organize with sub-categories like Food → Groceries → Coffee",
    gradient: "gradient-orange-yellow",
  },
  {
    icon: TrendingUp,
    title: "Interactive Charts",
    description: "See how you're doing with trend lines compared to last month",
    gradient: "gradient-deep-purple",
  },
];

const Features = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <p className="text-sm font-medium text-primary uppercase tracking-wider">
            Features
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Everything you need,
            <br />
            <span className="font-serif italic font-normal">nothing</span> you don't
          </h2>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`${feature.gradient} rounded-3xl p-8 text-white transition-transform hover:scale-[1.02] hover:shadow-xl cursor-default`}
            >
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-white/80 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
