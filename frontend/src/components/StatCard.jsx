import Card from './Card.jsx';

export default function StatCard({ label, value, helper }) {
  return (
    <Card className="p-5">
      <p className="text-xs uppercase tracking-wide text-slate">{label}</p>
      <p className="text-2xl font-semibold mt-2">{value}</p>
      {helper ? <p className="text-xs text-slate mt-2">{helper}</p> : null}
    </Card>
  );
}
