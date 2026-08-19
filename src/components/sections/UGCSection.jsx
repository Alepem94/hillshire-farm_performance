export function UGCSection({data=[],loading,theme,hallazgos=[]}){
 const summary=data.find(r=>r.creadores && r.views_total) || data[0] || {}
 const creators=data.filter(r=>r.creador)
 return <div className="space-y-6"><header><p className="text-xs uppercase tracking-widest text-white/45">Campaña especial</p><h1 className="text-3xl font-bold font-display">Campaña UGC</h1><p className="text-white/50 text-sm mt-1">La sección aparece cuando el mes contiene información UGC.</p></header>
 <div className="grid md:grid-cols-4 gap-4">{[['Creadores',summary.creadores],['Views',summary.views_total],['Interacciones',summary.interacciones],['Engagement',summary.engagement_pct?summary.engagement_pct+'%':'—']].map(([l,v])=><div className="glass-card rounded-2xl p-5"><span className="text-xs text-white/45">{l}</span><div className="text-2xl font-bold mt-2">{v||'—'}</div></div>)}</div>
 <div className="glass-card rounded-2xl p-6"><h3 className="font-bold mb-4">Resultados por creador</h3><div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="text-white/40 text-left"><th className="pb-3">Creador</th><th>Views</th><th>Interacciones</th><th>Engagement</th></tr></thead><tbody>{creators.map(r=><tr className="border-t border-white/5"><td className="py-3">{r.creador}</td><td>{r.views||'—'}</td><td>{r.interacciones||'—'}</td><td>{r.engagement_pct?`${r.engagement_pct}%`:'—'}</td></tr>)}</tbody></table></div></div>
 </div>
}
