import { useState, useEffect, useMemo, useCallback } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Sidebar } from '../components/layout/Sidebar'
import { Header } from '../components/layout/Header'
import { useSheetData } from '../hooks/useSheetData'
import { useDateFilter } from '../hooks/useDateFilter'
import { Overview } from '../components/sections/Overview'
import { SocialSection } from '../components/sections/SocialSection'
import { TikTokSection } from '../components/sections/TikTokSection'
import { HallazgosSection } from '../components/sections/HallazgosSection'
import { PeriodOverviewSection } from '../components/sections/PeriodOverviewSection'
import { UGCSection } from '../components/sections/UGCSection'
import { BudgetSection } from '../components/sections/BudgetSection'
import { ConclusionsSection } from '../components/sections/ConclusionsSection'
import { detectAvailableBuckets } from '../utils/campaigns'
import { HILLSHIRE_BRAND } from '../utils/brands'

const theme = {
  primary: '#8E1B2D', secondary: '#D9B36C', bgBase: '#211216',
  focusColor: 'rgba(142,27,45,.42)', ambient1: 'rgba(142,27,45,.28)', ambient2: 'rgba(217,179,108,.14)',
  sidebarBg: 'rgba(28,12,18,.88)'
}

export function Dashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [selectedMonth, setSelectedMonth] = useState(null)
  const [filterMode, setFilterMode] = useState('month')
  const [startDate, setStartDate] = useState(null)
  const [endDate, setEndDate] = useState(null)
  const [presentationMode, setPresentationMode] = useState(false)
  const [bucket, setBucket] = useState('mensual')

  const { data, loading, error, refresh, isRefreshing, availableMonths, dateRange, features } = useSheetData('hillshire')
  const brandConfig = HILLSHIRE_BRAND

  useEffect(() => {
    if (availableMonths.length && !selectedMonth) setSelectedMonth(availableMonths[0])
  }, [availableMonths, selectedMonth])

  useEffect(() => {
    if (filterMode === 'range' && dateRange && !startDate && !endDate) {
      setStartDate(dateRange.min?.slice(0,7) + '-01')
      setEndDate(dateRange.max)
    }
  }, [filterMode, dateRange, startDate, endDate])

  const { filtered: filteredData, historicalData } = useDateFilter(data, { mode: filterMode, selectedMonth, startDate, endDate })
  const showMonthOnly = filterMode === 'month'
  const availableBuckets = useMemo(() => detectAvailableBuckets(filteredData.campanas || []), [filteredData.campanas])
  const effectiveMonth = filterMode === 'month' ? selectedMonth : (startDate ? startDate.slice(0,7) : selectedMonth)

  const handleRangeChange = useCallback((s,e)=>{setStartDate(s);setEndDate(e)},[])
  const handleFilterModeChange = useCallback(mode=>{
    setFilterMode(mode)
    if(mode==='month'){setStartDate(null);setEndDate(null)}
  },[])

  if (error) return <div className="min-h-screen flex items-center justify-center text-white bg-[#211216]"><div className="glass-card p-8 rounded-2xl text-center"><h2 className="text-xl font-bold mb-2">No se pudieron cargar los datos</h2><p className="text-white/60 text-sm">{error}</p><button onClick={refresh} className="mt-4 px-4 py-2 rounded-lg glass-strong text-sm">Reintentar</button></div></div>

  return <div className="min-h-screen text-white" style={{background:theme.bgBase}}>
    <div className="fixed inset-0 pointer-events-none"><div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-[120px] opacity-60" style={{background:theme.ambient1}}/><div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-[120px] opacity-40" style={{background:theme.ambient2}}/></div>
    <div className="relative flex min-h-screen">
      <Sidebar brandConfig={brandConfig} theme={theme} collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} features={{...features,googleAds:false,competencia:false,ugc:true,budget:true,periodos:true}} showMonthOnly={showMonthOnly}/>
      <main className={`flex-1 transition-all duration-300 ${sidebarCollapsed?'ml-20':'ml-64'}`}>
        <Header marcaId="hillshire" brandConfig={brandConfig} theme={theme} months={availableMonths} selectedMonth={selectedMonth} onMonthChange={setSelectedMonth} filterMode={filterMode} onFilterModeChange={handleFilterModeChange} startDate={startDate} endDate={endDate} onRangeChange={handleRangeChange} minDate={dateRange?.min} maxDate={dateRange?.max} onRefresh={refresh} isRefreshing={isRefreshing} presentationMode={presentationMode} setPresentationMode={setPresentationMode}/>
        <div className="p-4 md:p-6 space-y-6">
          <Routes>
            <Route path="overview" element={<Overview data={filteredData} historical={historicalData} selectedMonth={effectiveMonth} loading={loading} theme={theme} features={{sentiment:true,googleAds:false,competencia:false}} hallazgos={filteredData.hallazgos} observaciones={filteredData.observaciones} allCampanas={data.campanas||[]} allGoogleAds={[]}/>}/>
            <Route path="facebook" element={<SocialSection platform="facebook" data={filteredData.facebook} campanas={filteredData.campanas} allCampanas={data.campanas||[]} proyecciones={filteredData.proyecciones||[]} topPosts={filteredData.topPosts} observaciones={filteredData.observaciones?.filter(o=>o.seccion==='facebook')} historical={historicalData.facebook} loading={loading} theme={theme} hallazgos={filteredData.hallazgos}/>}/>
            <Route path="instagram" element={<SocialSection platform="instagram" data={filteredData.instagram} campanas={filteredData.campanas} allCampanas={data.campanas||[]} proyecciones={filteredData.proyecciones||[]} topPosts={filteredData.topPosts} observaciones={filteredData.observaciones?.filter(o=>o.seccion==='instagram')} historical={historicalData.instagram} loading={loading} theme={theme} hallazgos={filteredData.hallazgos}/>}/>
            <Route path="tiktok" element={<TikTokSection data={filteredData.tiktok} campanas={filteredData.campanas} allCampanas={data.campanas||[]} proyecciones={filteredData.proyecciones||[]} topPosts={filteredData.topPosts} observaciones={filteredData.observaciones?.filter(o=>o.seccion==='tiktok')} historical={historicalData.tiktok} loading={loading} theme={theme} hallazgos={filteredData.hallazgos}/>}/>
            <Route path="campanas" element={<SocialSection platform="facebook" data={filteredData.facebook} campanas={filteredData.campanas} allCampanas={data.campanas||[]} proyecciones={filteredData.proyecciones||[]} topPosts={filteredData.topPosts} observaciones={filteredData.observaciones?.filter(o=>o.seccion==='campanas')} historical={historicalData.facebook} loading={loading} theme={theme} hallazgos={filteredData.hallazgos}/>}/>
            <Route path="ugc" element={<UGCSection data={filteredData.ugc||[]} loading={loading} theme={theme} month={effectiveMonth} hallazgos={filteredData.hallazgos}/>}/>
            <Route path="hallazgos" element={<HallazgosSection data={filteredData.hallazgos||[]} loading={loading} theme={theme}/>}/>
            <Route path="budget" element={<BudgetSection data={filteredData.budget||[]} loading={loading} theme={theme}/>}/>
            <Route path="periodos" element={<PeriodOverviewSection data={data} filteredData={filteredData} loading={loading} theme={theme} startDate={startDate} endDate={endDate} selectedMonth={effectiveMonth}/>}/>
            <Route path="conclusiones" element={<ConclusionsSection data={filteredData.observaciones||[]} hallazgos={filteredData.hallazgos||[]} loading={loading} theme={theme}/>}/>
            <Route path="*" element={<Navigate to="overview" replace/>}/>
          </Routes>
        </div>
      </main>
    </div>
  </div>
}
