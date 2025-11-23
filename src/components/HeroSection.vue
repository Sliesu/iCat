<template>
  <section id="overview" class="relative h-screen w-full bg-black overflow-hidden flex flex-col items-center justify-center text-center">
    <!-- Dynamic Background Glow -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vh] h-[80vh] bg-gradient-to-b from-gray-900 to-black rounded-full blur-[100px] pointer-events-none"></div>

    <div class="relative z-10 px-4 w-full max-w-[1400px] mx-auto flex flex-col items-center h-full justify-center pt-24">
      
      <!-- Title -->
      <h1 class="text-6xl md:text-8xl lg:text-9xl font-semibold tracking-tighter text-white mb-4 opacity-0 animate-fade-in-up">
        iCat <span class="font-light text-gray-400">Ultra</span>
      </h1>

      <!-- Tagline -->
      <p class="text-2xl md:text-4xl font-medium bg-gradient-to-r from-[#ffeedd] to-[#eecda3] bg-clip-text text-transparent mb-8 opacity-0 animate-fade-in-delay-1 tracking-tight">
        Titanium-grade Fluff. Chaos Ready.
      </p>

      <!-- CTA -->
      <div class="flex flex-col items-center space-y-4 mb-12 opacity-0 animate-fade-in-delay-2">
        <div class="flex space-x-6">
          <button class="bg-[#0071e3] hover:bg-[#0077ed] text-white px-8 py-2.5 rounded-full text-lg font-normal transition-all duration-300 transform hover:scale-105">
            Adopt
          </button>
          <button class="text-[#2997ff] hover:text-[#47a3ff] text-lg font-normal flex items-center group cursor-pointer">
            Watch the chaos <span class="ml-2 border border-[#2997ff] rounded-full w-5 h-5 flex items-center justify-center text-xs group-hover:bg-[#2997ff] group-hover:text-white transition-colors">▶</span>
          </button>
        </div>
        <p class="text-gray-500 text-sm">From $999 (worth of food/year).</p>
      </div>

      <!-- Image -->
      <div class="relative w-full flex-1 min-h-0 flex items-end justify-center opacity-0 animate-fade-in-delay-3">
        <div class="relative w-full max-w-[1000px]">
             <img 
           src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=2000&auto=format&fit=crop" 
           alt="iCat Ultra" 
           class="w-full h-auto object-contain mask-image-gradient transform hover:scale-[1.02] transition-transform duration-1000"
         />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mask-image-gradient {
  -webkit-mask-image: linear-gradient(to bottom, black 70%, transparent 100%);
  mask-image: linear-gradient(to bottom, black 70%, transparent 100%);
}

.animate-fade-in-up { animation: fadeInUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
.animate-fade-in-delay-1 { animation: fadeInUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards; animation-delay: 0.2s; }
.animate-fade-in-delay-2 { animation: fadeInUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards; animation-delay: 0.4s; }
.animate-fade-in-delay-3 { animation: fadeInUp 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards; animation-delay: 0.6s; }

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
