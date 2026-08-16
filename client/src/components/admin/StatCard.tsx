interface StatCardProps {
  label: string;
  value: string | number;
}

const StatCard = ({ label, value }: StatCardProps) => {
  return (
    <article>
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
};

export default StatCard;
