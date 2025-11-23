<template>
  <section class="py-32 bg-[#f5f5f7] text-black overflow-hidden">
    <div class="max-w-[1400px] mx-auto px-6 md:px-12">
      
      <!-- Header -->
      <div class="mb-32 max-w-4xl">
        <h2 class="text-5xl md:text-7xl font-semibold tracking-tight mb-8">
          Designed to be worshipped.
        </h2>
        <p class="text-2xl md:text-3xl font-medium text-gray-500 leading-relaxed">
          We refined the iCat experience with a new contoured aerospace-grade fluff. It feels as good as it looks. Just don't touch the belly.
        </p>
      </div>

      <!-- Feature 1: Eye -->
      <div class="flex flex-col md:flex-row items-center gap-16 mb-32">
        <div class="w-full md:w-1/2">
           <img 
             src="https://images.unsplash.com/photo-1495360019602-e001c2763753?q=80&w=1000&auto=format&fit=crop" 
             alt="Retina Eye" 
             class="rounded-3xl shadow-2xl w-full object-cover hover:scale-[1.02] transition-transform duration-700"
           />
        </div>
        <div class="w-full md:w-1/2 pl-0 md:pl-12">
           <h3 class="text-sm font-bold text-orange-600 uppercase tracking-widest mb-4">TrueDepth Gaze</h3>
           <h4 class="text-4xl md:text-5xl font-semibold mb-6">A look that judges your soul.</h4>
           <p class="text-lg text-gray-600 leading-relaxed">
             The new 48MP Main Eye captures your guilt when you eat without sharing. It sees everything. Even the treats you hid in the top drawer.
           </p>
        </div>
      </div>

      <!-- Feature 2: Tail (Full Width) -->
      <div class="relative rounded-3xl overflow-hidden h-[800px] w-full bg-black text-white mb-32 group">
         <img 
           src="https://images.unsplash.com/photo-1511044568932-338cba0fb803?q=80&w=2000&auto=format&fit=crop" 
           alt="Fur Texture" 
           class="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700 scale-105 group-hover:scale-100 transition-transform"
         />
         <div class="absolute bottom-0 left-0 p-12 md:p-24 max-w-3xl z-10">
            <h3 class="text-5xl md:text-6xl font-semibold mb-6">Action Tail.</h3>
            <p class="text-xl md:text-2xl text-gray-300">
              Programmable tail. Wag to annoy, curl to sleep, or puff up to assert dominance. It’s the ultimate shortcut to chaos.
            </p>
         </div>
      </div>

    </div>
  </section>
</template>
