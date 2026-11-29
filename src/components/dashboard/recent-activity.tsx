import { ArrowUpRight, Bike, Dumbbell, Footprints } from 'lucide-react';

const activities = [
  { title: 'Pull Day A', detail: 'Yesterday · 54 min · 16 working sets', meta: 'Back + Biceps', icon: Dumbbell },
  { title: 'Incline treadmill', detail: 'Monday · 22 min · 1.8 km', meta: 'Cardio', icon: Footprints },
  { title: 'Leg Day', detail: 'Sunday · 61 min · 19 working sets', meta: 'Lower body', icon: Bike },
];

export function RecentActivity() {
  return (
    <div className="activity-list">
      {activities.map(({ title, detail, meta, icon: Icon }) => (
        <article className="activity-row" key={title}>
          <div className="activity-icon"><Icon size={19} /></div>
          <div className="activity-copy"><strong>{title}</strong><span>{detail}</span></div>
          <div className="activity-meta">{meta}<br /><ArrowUpRight size={14} style={{ marginTop: 5, marginLeft: 'auto' }} /></div>
        </article>
      ))}
    </div>
  );
}
