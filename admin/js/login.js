/* Login page: checks the form against AUTH (js/core/auth.js), then opens the console. */

const form = document.getElementById('lg-form');
const user = document.getElementById('lg-u');
const pass = document.getElementById('lg-p');
const err = document.getElementById('lg-err');

// The demo account, shown under the button so anyone given the link can get in.
// Read from AUTH, so it stays right if the account is changed in js/core/auth.js.
const bold = t => Object.assign(document.createElement('b'), { textContent: t });
document.getElementById('lg-hint').append('Demo account: username ', bold(AUTH.user), ', password ', bold(AUTH.pass));

// Arrived from Log out in the console (login.html?logged-out): say so once, then tidy the address
// so a reload doesn't repeat it.
const signedOut = document.getElementById('lg-ok');
if (new URLSearchParams(location.search).has('logged-out')) {
  signedOut.hidden = false;
  history.replaceState(null, '', location.pathname + location.hash);
}

/** Show the message, mark the fields at fault and put the cursor in the first one. */
function fail(msg, ...fields) {
  signedOut.hidden = true;
  err.textContent = msg;
  err.hidden = false;
  [user, pass].forEach(f => fields.includes(f) ? f.setAttribute('aria-invalid', 'true') : f.removeAttribute('aria-invalid'));
  fields[0].focus();
}

form.addEventListener('submit', e => {
  e.preventDefault();
  if (!user.value.trim()) return fail('Enter your username.', user);
  if (!pass.value) return fail('Enter your password.', pass);
  if (!AUTH.check(user.value, pass.value)) {
    pass.value = '';
    return fail('That username and password don’t match. Try again.', pass, user);
  }
  AUTH.signIn();
  location.replace('index.html' + location.hash);
});

// A field stops looking wrong as soon as it is edited.
form.addEventListener('input', e => e.target.removeAttribute('aria-invalid'));
