const config = window.SENPUB_CONFIG || {};
const canUseSupabase = Boolean(config.supabaseUrl && config.supabaseAnonKey && window.supabase?.createClient);
const supabaseClient = canUseSupabase ? window.supabase.createClient(config.supabaseUrl, config.supabaseAnonKey, {
  auth: { persistSession: true, storage: window.sessionStorage, autoRefreshToken: true, detectSessionInUrl: true },
}) : null;

const form = document.querySelector('#reset-form');
const passwordInput = document.querySelector('#new-password');
const confirmationInput = document.querySelector('#confirm-password');
const submitButton = document.querySelector('#reset-submit');
const message = document.querySelector('#recovery-message');
const adminLink = document.querySelector('#admin-link');
let recoverySessionValid = false;
let recoveryEventReceived = false;
let recoveryTimeout;

function showMessage(text, state = '') {
  message.textContent = text;
  message.className = `auth-alert${state ? ` is-${state}` : ''}`;
}

function validatePasswords() {
  const password = passwordInput.value;
  const confirmation = confirmationInput.value;
  const matches = password === confirmation;
  confirmationInput.setCustomValidity(confirmation && !matches ? 'Les deux mots de passe ne correspondent pas.' : '');
  submitButton.disabled = !recoverySessionValid || password.length < 8 || !matches;
  if (confirmation && !matches) showMessage('Les deux mots de passe ne correspondent pas.', 'error');
  else if (recoverySessionValid) showMessage('Lien vérifié. Choisis un mot de passe d’au moins 8 caractères.');
}

passwordInput.addEventListener('input', validatePasswords);
confirmationInput.addEventListener('input', validatePasswords);

if (!supabaseClient) {
  showMessage('La connexion sécurisée est indisponible. Réessaie plus tard.', 'error');
} else {
  recoveryTimeout = window.setTimeout(() => {
    if (!recoveryEventReceived) showMessage('Lien invalide ou expiré. Demande un nouveau lien de récupération.', 'error');
  }, 10000);

  supabaseClient.auth.onAuthStateChange((event, session) => {
    if (event !== 'PASSWORD_RECOVERY' || !session?.user?.id) return;
    recoveryEventReceived = true;
    recoverySessionValid = true;
    window.clearTimeout(recoveryTimeout);
    form.hidden = false;
    validatePasswords();
  });

  supabaseClient.auth.getSession().then(({ data, error }) => {
    if (error || !data.session) {
      window.setTimeout(() => {
        if (!recoveryEventReceived) showMessage('Lien invalide ou expiré. Demande un nouveau lien de récupération.', 'error');
      }, 1500);
    }
  });
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!supabaseClient || !recoverySessionValid) {
    showMessage('La session de récupération n’est plus valide. Demande un nouveau lien.', 'error');
    form.hidden = true;
    return;
  }
  validatePasswords();
  if (submitButton.disabled) return;

  submitButton.disabled = true;
  showMessage('Modification du mot de passe en cours…');
  let result;
  try {
    result = await supabaseClient.auth.updateUser({ password: passwordInput.value });
  } catch {
    passwordInput.value = '';
    confirmationInput.value = '';
    submitButton.disabled = true;
    showMessage('Le service est temporairement indisponible. Demande un nouveau lien et réessaie.', 'error');
    return;
  }
  const { error } = result;
  passwordInput.value = '';
  confirmationInput.value = '';

  if (error) {
    submitButton.disabled = false;
    showMessage(`Modification impossible : ${error.message}`, 'error');
    return;
  }

  recoverySessionValid = false;
  form.hidden = true;
  showMessage('Votre mot de passe a été modifié avec succès.', 'success');
  adminLink.hidden = false;
});
