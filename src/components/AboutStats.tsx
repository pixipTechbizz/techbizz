'use client';

import { useEffect, useState } from 'react';

function useAnimatedCounter(target: number, durationMs = 2000): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const stepTime = Math.max(10, Math.floor(durationMs / target));
    let current = 0;
    const timer = window.setInterval(() => {
      current += 1;
      setValue(current);
      if (current >= target) {
        window.clearInterval(timer);
      }
    }, stepTime);

    return () => window.clearInterval(timer);
  }, [target, durationMs]);

  return value;
}

export function AboutStats() {
  const employees = useAnimatedCounter(50, 2000);
  const years = useAnimatedCounter(10, 2000);
  const projects = useAnimatedCounter(250, 2000);

  return (
    <div className="stats-section container">
      <div className="row text-center">
        <div className="col-12 col-md-4 stat-item fade-in">
          <i className="fas fa-users stat-icon" />
          <h3>{employees === 50 ? '50+' : employees}</h3>
          <p>Employees</p>
        </div>
        <div className="col-12 col-md-4 stat-item fade-in" style={{ animationDelay: '0.3s' }}>
          <i className="fas fa-calendar-alt stat-icon" />
          <h3>{years === 10 ? '10+' : years}</h3>
          <p>Years in Business</p>
        </div>
        <div className="col-12 col-md-4 stat-item fade-in" style={{ animationDelay: '0.6s' }}>
          <i className="fas fa-project-diagram stat-icon" />
          <h3>{projects === 250 ? '250+' : projects}</h3>
          <p>Successfully Project Completion</p>
        </div>
      </div>
    </div>
  );
}
