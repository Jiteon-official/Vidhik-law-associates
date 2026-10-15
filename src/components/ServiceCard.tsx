export default function ServiceCard({ title, description }: { title: string, description: string }) {
    return (
      <div className="p-6 border border-gray-200 rounded-xl hover:border-primary hover:shadow-xl transition-all duration-300">
        <h3 className="text-xl font-bold text-primary mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <button className="text-secondary font-semibold hover:underline">
          Consult Now →
        </button>
      </div>
    );
  }