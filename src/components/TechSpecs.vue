<template>
  <section id="specs" class="py-32 bg-white border-t border-gray-100">
    <div class="max-w-5xl mx-auto px-6">
      <h2 class="text-5xl font-semibold text-center mb-20">Which iCat is right for you?</h2>
      
      <div class="grid grid-cols-3 gap-8">
        <!-- Header Row -->
        <div class="col-span-1"></div>
        <div class="col-span-1 flex flex-col items-center text-center">
          <img src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=200&auto=format&fit=crop" class="w-40 h-40 object-cover rounded-full mb-6 shadow-xl border-4 border-orange-100" alt="iCat Ultra" />
          <h3 class="text-3xl font-semibold">iCat Ultra</h3>
          <p class="text-gray-500 mt-2">The ultimate chaos machine.</p>
          <p class="mt-4 font-semibold text-lg">From $1299</p>
          <button class="mt-4 bg-blue-600 text-white px-6 py-2 rounded-full text-sm hover:bg-blue-700 transition-colors">Adopt</button>
        </div>
        <div class="col-span-1 flex flex-col items-center text-center">
          <img src="https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=200&auto=format&fit=crop" class="w-32 h-32 object-cover rounded-full mb-6 shadow-lg grayscale opacity-80" alt="iCat SE" />
          <h3 class="text-2xl font-semibold">iCat SE</h3>
          <p class="text-gray-500 mt-2">Small Edition.</p>
          <p class="mt-4 font-semibold">$499</p>
          <button class="mt-4 bg-blue-600 text-white px-4 py-1.5 rounded-full text-sm hover:bg-blue-700 transition-colors">Adopt</button>
        </div>

        <!-- Divider -->
        <div class="col-span-3 border-b border-gray-200 my-8"></div>

        <!-- Brain Cells -->
        <div class="col-span-1 py-6 font-semibold text-gray-900 text-xl">Neural Network</div>
        <div class="col-span-1 py-6 text-center flex flex-col items-center">
           <span class="text-3xl mb-2">🍊</span>
           <span class="font-medium">1 Brain Cell</span>
           <span class="text-sm text-gray-500">(Shared via Cloud)</span>
        </div>
        <div class="col-span-1 py-6 text-center flex flex-col items-center">
           <span class="text-3xl mb-2">🧠</span>
           <span class="font-medium">Standard Brain</span>
           <span class="text-sm text-gray-500">(Works offline)</span>
        </div>

         <!-- Divider -->
        <div class="col-span-3 border-b border-gray-100 my-4"></div>

        <!-- Zoomies -->
        <div class="col-span-1 py-6 font-semibold text-gray-900 text-xl">Max Speed</div>
        <div class="col-span-1 py-6 text-center text-gray-600 font-medium">
          <span class="block text-2xl text-black font-bold">Mach 2</span>
          at 3:00 AM
        </div>
        <div class="col-span-1 py-6 text-center text-gray-600 font-medium">
          <span class="block text-2xl text-black font-bold">Fast</span>
          when food opens
        </div>

        <!-- Divider -->
        <div class="col-span-3 border-b border-gray-100 my-4"></div>

        <!-- Sound -->
        <div class="col-span-1 py-6 font-semibold text-gray-900 text-xl">Audio System</div>
        <div class="col-span-1 py-6 text-center flex flex-col items-center">
          <span class="font-semibold text-gray-900 text-lg">Spatial Purr Audio</span>
          <span class="text-sm text-gray-500">Dolby Atmeows</span>
        </div>
        <div class="col-span-1 py-6 text-center flex flex-col items-center">
          <span class="font-semibold text-gray-900 text-lg">Stereo Meow</span>
        </div>

        <!-- Divider -->
        <div class="col-span-3 border-b border-gray-100 my-4"></div>

        <!-- Connector -->
        <div class="col-span-1 py-6 font-semibold text-gray-900 text-xl">Charging</div>
        <div class="col-span-1 py-6 text-center text-gray-600 font-medium">
          Solar & Tuna
        </div>
        <div class="col-span-1 py-6 text-center text-gray-600 font-medium">
          Kibble Only
        </div>

      </div>
    </div>
  </section>
</template>
