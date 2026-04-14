export default function Badge({ children, className = '' }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${className}`}>
      {children}
    </span>
  );
}

export const DifficultyBadge = ({ difficulty }) => {
  const map = {
    easy:   'bg-green-500/20 text-green-400 border border-green-500/30',
    medium: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
    hard:   'bg-red-500/20 text-red-400 border border-red-500/30',
  };
  return <Badge className={map[difficulty] || map.medium}>{difficulty}</Badge>;
};

export const CategoryBadge = ({ category }) => {
  const map = {
    strength:    'bg-orange-500/20 text-orange-400 border border-orange-500/30',
    cardio:      'bg-blue-500/20 text-blue-400 border border-blue-500/30',
    flexibility: 'bg-purple-500/20 text-purple-400 border border-purple-500/30',
  };
  return <Badge className={map[category] || 'bg-gray-500/20 text-gray-400'}>{category}</Badge>;
};
