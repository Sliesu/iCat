<template>
  <section id="features" class="py-32 bg-black text-white">
    <div class="max-w-[1400px] mx-auto px-6 md:px-12">
      
      <div class="mb-20">
        <h2 class="text-5xl md:text-7xl font-semibold tracking-tight text-gray-100">Everything to love.<br/><span class="text-gray-500">Even the scratches.</span></h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[400px] md:auto-rows-[500px]">
        
        <!-- Card 1: Chip (Span 2 cols) -->
        <div class="col-span-1 md:col-span-2 bg-[#1d1d1f] rounded-3xl p-10 relative overflow-hidden group border border-white/10">
           <div class="relative z-10 flex flex-col h-full justify-between">
             <div>
               <p class="text-gray-400 font-semibold tracking-wide text-sm mb-2">PROCESSOR</p>
               <h3 class="text-4xl font-semibold">M-E-O-W <br/>Neural Engine.</h3>
             </div>
             <div class="mt-8">
               <h3 class="text-2xl font-medium text-gray-200">Detects opening cans <br/>from 3 rooms away.</h3>
             </div>
           </div>
           <!-- Chip Graphic -->
           <div class="absolute top-1/2 right-10 -translate-y-1/2 w-48 h-48 border border-gray-600 bg-black rounded-2xl flex items-center justify-center shadow-[0_0_50px_rgba(255,255,255,0.1)] group-hover:scale-110 transition-transform duration-500">
             <span class="text-gray-500 font-mono text-xs absolute top-2 left-4">A17 Purr</span>
             <svg class="w-24 h-24 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z"/></svg>
           </div>
        </div>

        <!-- Card 2: Night Vision (Span 1 col) -->
        <div class="bg-black rounded-3xl flex flex-col justify-between overflow-hidden relative group border border-white/10">
           <img src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=800&auto=format&fit=crop" class="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500" alt="Night Vision" />
           <div class="relative z-10 p-8">
             <p class="text-green-400 text-sm font-semibold mb-2 uppercase">Night Mode</p>
             <h3 class="text-3xl font-semibold">3AM Zoomies<br/>Ready.</h3>
           </div>
        </div>

        <!-- Card 3: Battery (Span 1 col) -->
        <div class="bg-[#f5f5f7] text-black rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group">
           <div class="z-10">
             <h3 class="text-3xl font-semibold">All-day<br/>Napping.</h3>
             <p class="text-gray-500 mt-2">18 hours of battery life. Just sleep.</p>
           </div>
           <div class="absolute bottom-8 right-8">
              <div class="text-6xl">💤</div>
           </div>
        </div>

        <!-- Card 4: Belly (Span 2 cols) -->
        <div class="col-span-1 md:col-span-2 relative rounded-3xl overflow-hidden group">
           <img src="https://images.unsplash.com/photo-1519052537078-e6302a4968d4?q=80&w=1500&auto=format&fit=crop" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Connectivity" />
           <div class="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
           <div class="absolute bottom-0 left-0 p-10 text-white z-10">
             <h3 class="text-4xl font-semibold mb-2">Liquid Retina Belly.</h3>
             <p class="text-xl text-gray-300">So soft. So tempting. But it's a trap.</p>
             <a-button type="link" class="mt-4 text-white hover:text-blue-300 pl-0">Read safety warning ›</a-button>
           </div>
        </div>

        <!-- Card 5: Material (Span 1 col) -->
        <div class="bg-[#1d1d1f] rounded-3xl p-8 flex flex-col relative overflow-hidden border border-white/10">
           <h3 class="text-3xl font-semibold text-gray-200">Self-cleaning coating.</h3>
           <p class="text-gray-400 mt-4">Lick based maintenance system.</p>
           <div class="mt-auto flex justify-center">
             <div class="w-32 h-32 rounded-full bg-gradient-to-tr from-orange-400 to-yellow-300 blur-2xl opacity-40 animate-pulse"></div>
           </div>
        </div>

        <!-- Card 6: SOS (Span 1 col) -->
        <div class="bg-orange-600 rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group hover:bg-orange-500 transition-colors">
           <div>
             <h3 class="text-3xl font-semibold text-white">Emergency Meow</h3>
             <p class="text-white/80 mt-2">Activates when food bowl is empty.</p>
           </div>
           <div class="flex justify-end">
             <svg class="w-16 h-16 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path></svg>
           </div>
        </div>

      </div>
    </div>
  </section>
</template>
