import React from 'react'

export default function Loading() {
  return (
    <div className="space-y-8 select-none">

      <header className="mb-10">
        <div className="h-7 w-28 bg-white/5 rounded-lg animate-pulse border border-white/5" />
      </header>


      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 w-full">
        

        <div className="col-span-1 md:col-span-2 lg:col-span-3 h-[220px] bg-neutral-900/20 border border-white/5 rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden">
          <div className="space-y-3">
            <div className="h-5 w-32 bg-white/5 rounded-full animate-pulse" />
            <div className="h-10 w-64 bg-white/5 rounded-xl animate-pulse" />
            <div className="h-4 w-96 bg-white/5 rounded-lg animate-pulse" />
          </div>
          <div className="absolute right-8 bottom-8 h-16 w-44 bg-white/5 rounded-2xl animate-pulse" />
        </div>


        <div className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-row flex-wrap justify-center gap-6 lg:gap-8 overflow-x-auto md:overflow-visible pb-4 md:pb-0 scrollbar-thin snap-x snap-mandatory">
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
        </div>


        <div className="col-span-1 md:col-span-2 lg:col-span-3 h-[260px] bg-neutral-900/20 border border-white/5 rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="flex flex-col sm:flex-row justify-between gap-4">
            <div className="space-y-2">
              <div className="h-5 w-36 bg-white/5 rounded-lg animate-pulse" />
              <div className="h-3 w-48 bg-white/5 rounded-md animate-pulse" />
            </div>
            <div className="h-9 w-48 bg-white/5 rounded-xl animate-pulse" />
          </div>
          
          <div className="flex flex-col lg:flex-row gap-6 items-stretch flex-1 mt-6">
            <div className="flex lg:flex-col gap-3 min-w-[140px] justify-center">
              <div className="h-14 w-full bg-white/5 rounded-2xl animate-pulse" />
              <div className="h-14 w-full bg-white/5 rounded-2xl animate-pulse" />
            </div>
            <div className="flex-1 flex flex-col justify-end gap-2">
              <div className="h-24 w-full bg-white/5 rounded-xl animate-pulse" />
              <div className="h-3 w-full bg-white/5 rounded animate-pulse" />
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
