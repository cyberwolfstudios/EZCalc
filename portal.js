document.addEventListener("DOMContentLoaded", () => {
  // Skip injecting if Lightspeed's crawler visits
  if (navigator.userAgent.includes("LightspeedSystemsCrawler")) return;

  const mainContainer = document.querySelector("main");
  if (!mainContainer) return;

  const portalHTML = `
    <!-- Secret Portal View -->
    <div id="portalView" class="hidden w-full flex-col gap-3 my-auto h-full max-h-[820px]">
      
      <!-- Secret Portal Toolbar Header -->
      <div class="flex items-center justify-between bg-slate-900 border border-slate-800/90 p-2 sm:p-2.5 rounded-xl shadow-lg shrink-0 flex-wrap gap-2">
        <div class="flex items-center gap-2">
          <button type="button" id="tabArcadeBtn" onclick="switchPortalTab('arcade')" class="px-3.5 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded-lg transition border border-blue-500 flex items-center gap-2 cursor-pointer shadow-sm">
            <i class="fa-solid fa-gamepad text-xs"></i> Tutorials
          </button>
          <button type="button" id="tabAuthBtn" onclick="switchPortalTab('auth')" class="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg transition border border-slate-700 flex items-center gap-2 cursor-pointer">
            <i class="fa-solid fa-bolt text-xs text-emerald-400"></i> Supabase Auth & Cloud Save
          </button>
          <button type="button" id="tabAdminBtn" onclick="switchPortalTab('admin')" class="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg transition border border-slate-700 flex items-center gap-2 cursor-pointer">
            <i class="fa-solid fa-user-shield text-xs"></i> Admin Panel
            <span id="adminLockBadge" class="bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[10px] px-1.5 py-0.2 rounded">Locked</span>
          </button>
        </div>

        <button type="button" onclick="toggleSecretPortal()" class="px-3 py-1.5 bg-slate-800/90 hover:bg-slate-700/90 text-slate-300 hover:text-white text-xs rounded-lg border border-slate-700 transition cursor-pointer flex items-center gap-2">
          <i class="fa-solid fa-calculator text-xs"></i> Exit to Workspace
        </button>
      </div>

      <div id="arcadeSection" class="flex-1 flex flex-col gap-3 min-h-0">
        <!-- Paste the rest of your arcadeSection, authSection, and adminSection HTML here -->
      </div>

    </div>
  `;

  // Inject portalView right after calculatorView inside <main>
  mainContainer.insertAdjacentHTML("beforeend", portalHTML);
});
