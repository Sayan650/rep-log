'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { localDb } from '@/db/local-db';
import type { WorkoutSession } from '@/lib/types';
export default function HistoryDetail() { const params=useParams<{id:string}>(); const [s,setS]=useState<WorkoutSession|null>(null); useEffect(()=>{void localDb.workoutSessions.get(params.id).then(found=>setS(found ?? null))},[params.id]); if(!s)return <div className="page-wrap">Loading…</div>; return <div className="page-wrap"><Link className="text-link" href="/history">‹ History</Link><h1 className="heading">{s.title}</h1><p className="subheading">{new Date(s.startedAt).toLocaleString()}</p>{s.exercises.map(e=><section className="card detail-exercise" key={e.id}><strong>{e.exerciseNameSnapshot}</strong>{e.sets.map(x=><div className="summary-row" key={x.id}><span>{x.setNumber}. {x.setType}</span><span>{x.weight ?? 'BW'} {x.weight !== null ? x.weightUnit : ''} × {x.reps ?? '—'} {x.isCompleted ? '✓' : ''}</span></div>)}</section>)}{s.cardioActivities.length>0&&<section className="card"><strong>Cardio</strong>{s.cardioActivities.map(c=><div className="summary-row" key={c.id}><span>{c.activityType}</span><span>{c.distanceKm ?? '—'} km · {c.durationSeconds ?? '—'} sec</span></div>)}</section>}{s.notes&&<section className="card">{s.notes}</section>}</div> }
