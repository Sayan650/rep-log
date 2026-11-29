'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { localDb } from '@/db/local-db';
import { calculateCompletedSets, calculateWorkoutDuration, formatDuration } from '@/lib/calculations';
import type { WorkoutSession } from '@/lib/types';
export default function HistoryPage() { const [items,setItems]=useState<WorkoutSession[]>([]); useEffect(()=>{void localDb.workoutSessions.where('status').equals('completed').reverse().sortBy('completedAt').then(setItems)},[]); return <div className="page-wrap"><div className="eyebrow">YOUR LOG</div><h1 className="heading">History</h1><p className="subheading">Completed training sessions on this device.</p><div className="activity-list" style={{marginTop:20}}>{items.length?items.map(s=><Link href={`/history/${s.id}`} className="activity-row history-link" key={s.id}><div className="activity-copy"><strong>{s.title}</strong><span>{new Date(s.completedAt ?? s.startedAt).toLocaleDateString()} · {formatDuration(calculateWorkoutDuration(s,new Date(s.completedAt ?? Date.now())))}</span></div><div className="activity-meta">{s.exercises.length} exercises<br/>{calculateCompletedSets(s)} sets</div></Link>):<section className="card placeholder-card">No completed workouts yet.</section>}</div></div>; }
