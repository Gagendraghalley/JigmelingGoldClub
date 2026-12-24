/* Login for the console design: one demo account, checked in this browser. There is no server,
   so this keeps casual visitors out of the console, not anyone who reads the code.

   Loaded in the <head> of index.html and login.html, before anything is drawn.
   Logged in lasts for the browser tab's session (sessionStorage): closing the tab logs out. */

const AUTH = {
  key: 'rjgc-admin-signed-in',
  user: 'Admin',
  pass: 'Admin',

  /** Username ignores case and outer spaces; the password must match exactly. */
  check: (u, p) => u.trim().toLowerCase() === AUTH.user.toLowerCase() && p === AUTH.pass,
  // If the browser blocks storage, let the visitor in rather than lock them out of a demo.
  ok: () => { try { return sessionStorage.getItem(AUTH.key) === '1'; } catch (e) { return true; } },
  signIn: () => { try { sessionStorage.setItem(AUTH.key, '1'); } catch (e) { /* storage blocked */ } },
  signOut: () => { try { sessionStorage.removeItem(AUTH.key); } catch (e) { /* storage blocked */ } },
};
