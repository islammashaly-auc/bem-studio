(() => {
  if (!window.supabase) return;
  const SUPABASE_URL  = 'https://ozcfpvwgvpclvagefhnk.supabase.co';
  const SUPABASE_ANON = 'sb_publishable_DWOx7lVVcDUtrlFGjQEgbQ_uHhUistO';
  const { createClient } = supabase;
  const sb = createClient(SUPABASE_URL, SUPABASE_ANON);

  sb.auth.getSession().then(({ data: { session } }) => {
    if (!session) return;
    const user     = session.user;
    const username = user.user_metadata?.username || user.email;
    const area     = document.getElementById('nav-auth-area');
    if (!area) return;
    area.innerHTML = `
      <div class="nav-user">
        <span class="nav-username">Hi, <span></span></span>
        <a href="launch.html" class="nav-open-sim">Open a Tool →</a>
        <a href="#" class="nav-signout" id="nav-signout-btn">Sign out</a>
      </div>`;
    area.querySelector(".nav-username span").textContent = username;
    document.getElementById('nav-signout-btn').addEventListener('click', async (e) => {
      e.preventDefault();
      await sb.auth.signOut();
      window.location.reload();
    });
  });
})();
