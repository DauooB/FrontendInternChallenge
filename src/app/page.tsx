import React, { Suspense } from 'react'
import { BentoGrid } from "@/components/BentoGrid"
import { HeroTile } from "@/components/tiles/HeroTile"
import { CourseTile } from "@/components/tiles/CourseTile"
import { ActivityTile } from "@/components/tiles/ActivityTile"
import { createClient } from "@/utils/supabase/server"
import { AlertCircle, Database, Plus, RefreshCw } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  const hasEnvVars = 
    process.env.NEXT_PUBLIC_SUPABASE_URL && 
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  return (
    <div className="space-y-8 select-none flex flex-col items-center">
      

      {!hasEnvVars ? (
        <MissingEnvVars />
      ) : (
        <BentoGrid>
          <HeroTile />
          <div className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-row flex-wrap justify-center gap-6 lg:gap-8 overflow-x-auto md:overflow-visible pb-4 md:pb-0 scrollbar-thin snap-x snap-mandatory">
            <Suspense fallback={<CourseGridSkeleton />}>
              <CourseList />
            </Suspense>
          </div>
          <ActivityTile />
        </BentoGrid>
      )}
    </div>
  )
}

async function CourseList() {
  try {
    const supabase = await createClient()
    const { data: courses, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error("Supabase error:", error)
      return <CourseErrorState error={error.message} />
    }

    if (!courses || courses.length === 0) {
      return <CourseEmptyState />
    }

    return (
      <>
        {courses.map((course) => (
          <CourseTile
            key={course.id}
            title={course.title}
            progress={course.progress}
            iconName={course.icon_name}
          />
        ))}
      </>
    )
  } catch (err: any) {
    console.error("Fetch error:", err)
    return <CourseErrorState error={err.message || "Failed to load courses from Supabase."} />
  }
}

function CourseGridSkeleton() {
  return (
    <>
      {[...Array(4)].map((_, i) => (
        <div 
          key={i} 
          className="h-[220px] bg-neutral-900/20 border border-white/5 rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden min-w-[240px] w-fit shrink-0 snap-start"
        >
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-2xl bg-white/5 animate-pulse" />
            <div className="w-12 h-5 rounded-full bg-white/5 animate-pulse" />
          </div>
          <div className="h-6 w-3/4 bg-white/5 rounded-lg animate-pulse" />
          <div className="space-y-2">
            <div className="flex justify-between">
              <div className="h-3 w-10 bg-white/5 rounded animate-pulse" />
              <div className="h-3.5 w-8 bg-white/5 rounded animate-pulse" />
            </div>
            <div className="h-2 w-full bg-white/5 rounded-full animate-pulse" />
          </div>
        </div>
      ))}
    </>
  )
}

function MissingEnvVars() {
  return (
    <div className="p-8 bg-neutral-900/20 rounded-3xl border border-white/5 flex flex-col items-center justify-center text-center min-h-[40vh] backdrop-blur-xl relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-sky-500/5 opacity-50 pointer-events-none" />
      <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
        <Database className="w-8 h-8" />
      </div>
      <h2 className="text-2xl font-extrabold text-white mb-3">Supabase Connection Required</h2>
      <p className="text-gray-400 max-w-md text-sm leading-relaxed mb-6">
        Please configure <code className="bg-white/5 px-1.5 py-0.5 rounded text-blue-300 border border-white/5 text-xs font-mono">NEXT_PUBLIC_SUPABASE_URL</code> and <code className="bg-white/5 px-1.5 py-0.5 rounded text-blue-300 border border-white/5 text-xs font-mono">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> in your local environment file.
      </p>
    </div>
  )
}

function CourseErrorState({ error }: { error: string }) {
  return (
    <div className="col-span-1 md:col-span-2 lg:col-span-3 min-h-[220px] p-6 bg-red-950/10 rounded-3xl border border-red-500/20 flex flex-col items-center justify-center text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent opacity-50 pointer-events-none" />
      <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center mb-4 text-red-400">
        <AlertCircle className="w-6 h-6 animate-bounce" />
      </div>
      <h3 className="text-lg font-bold text-white mb-1">Database Connection Issue</h3>
      <p className="text-red-400/80 text-xs max-w-md mb-2">{error}</p>
      <p className="text-gray-400 text-[11px] max-w-sm">
        Please double check your credentials and make sure you created the <code className="text-blue-300 font-mono text-[10px]">courses</code> table in your database.
      </p>
    </div>
  )
}

function CourseEmptyState() {
  return (
    <div className="col-span-1 md:col-span-2 lg:col-span-3 min-h-[220px] p-8 bg-neutral-900/20 rounded-3xl border border-white/5 flex flex-col items-center justify-center text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-50 pointer-events-none" />
      <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4 text-blue-400">
        <Database className="w-6 h-6" />
      </div>
      <h3 className="text-lg font-bold text-white mb-2">No Courses Loaded</h3>
      <p className="text-gray-400 text-xs max-w-md leading-relaxed mb-4">
        Your Supabase database table <code className="text-blue-300 font-mono text-[10px]">courses</code> was connected successfully, but it does not contain any course records yet.
      </p>
      <div className="bg-black/50 rounded-xl p-4 border border-white/5 text-left max-w-lg mb-2">
        <div className="text-[10px] text-gray-400 font-bold uppercase mb-1 tracking-wider">SQL Seed Command</div>
        <pre className="text-[10px] font-mono text-blue-300 overflow-x-auto whitespace-pre-wrap select-all">
          {`INSERT INTO courses (title, progress, icon_name) VALUES
  ('Advanced React Patterns', 75, 'Code'),
  ('Next.js Fullstack Masterclass', 40, 'Layers'),
  ('Framer Motion Animations', 90, 'MonitorPlay'),
  ('Tailwind CSS Advanced UI', 20, 'Palette');`}
        </pre>
      </div>
      <span className="text-[10px] text-gray-500">Copy the command above and run it in your Supabase SQL editor.</span>
    </div>
  )
}

