const STORAGE = { requests: 'senpub-ai-requests-v1', webhook: 'senpub-ai-webhook-v1', conversation: 'senpub-ai-conversation-v1', language: 'senpub-ai-language-v1' };
const SERVICE_LABELS = { affiche: 'Affiche publicitaire', video: 'Vidéo publicitaire', logo: 'Logo professionnel' };
const SERVICE_ICONS = { affiche: '▧', video: '▷', logo: '◈' };
const ORDER_PRICES = { affiche: 5000, video: 15000 };
function orderPriceLabel(service) { const amount = ORDER_PRICES[service]; return amount ? `${amount.toLocaleString('fr-FR')} FCFA` : 'Tarif à confirmer'; }
const QUESTIONS = {
  video: [
    { key: 'product', label: 'Quel est le nom du produit ou de la marque ?', placeholder: 'Ex. Brownskin', required: true },
    { key: 'description', label: 'Comment décririez-vous le produit et ses avantages ?', placeholder: 'Ex. Lait corporel hydratant, enrichi en karité...', required: true },
    { key: 'audience', label: 'À qui s’adresse principalement cette vidéo ?', placeholder: 'Ex. Femmes et hommes de 18 à 35 ans', required: true },
    { key: 'platform', label: 'Sur quelle plateforme la vidéo sera-t-elle publiée ?', placeholder: 'Ex. TikTok, Instagram Reels...', required: true },
    { key: 'style', label: 'Quel style visuel souhaitez-vous ?', placeholder: 'Ex. Élégant, lumineux et naturel', required: true },
    { key: 'cta', label: 'Que doit faire le public après la vidéo ?', placeholder: 'Ex. Commandez sur WhatsApp', required: true },
    { key: 'format', label: 'Quel format souhaitez-vous ?', placeholder: 'Ex. Vertical 9:16', required: false },
    { key: 'duration', label: 'Quelle durée souhaitez-vous ?', placeholder: 'Ex. 20 secondes', required: false },
    { key: 'language', label: 'Dans quelle langue présenter la vidéo ?', placeholder: 'Ex. Français, wolof ou les deux', required: false },
    { key: 'message', label: 'Quel message principal doit retenir le public ?', placeholder: 'Une idée ou une promesse à retenir', required: false },
    { key: 'price', label: 'Y a-t-il un prix ou une offre à mentionner ?', placeholder: 'Ex. 5 000 FCFA, offre de lancement', required: false },
    { key: 'phone', label: 'Quel numéro de téléphone ou WhatsApp afficher ?', placeholder: 'Ex. +221 77 000 00 00', required: false },
  ],
  affiche: [
    { key: 'product', label: 'Quel est le nom du produit ou de l’entreprise ?', placeholder: 'Ex. Chez Awa', required: true },
    { key: 'benefits', label: 'Quels avantages ou informations faut-il mettre en avant ?', placeholder: 'Ex. Fait maison, livraison à Dakar', required: true },
    { key: 'display_text', label: 'Quel texte exact faut-il afficher sur l’affiche ?', placeholder: 'Titre, offre ou phrase principale', required: true },
    { key: 'style', label: 'Quel style visuel imaginez-vous ?', placeholder: 'Ex. Chic et chaleureux', required: true },
    { key: 'price', label: 'Quel prix ou quelle promotion faut-il afficher ?', placeholder: 'Ex. 7 500 FCFA, prix de lancement', required: false },
    { key: 'phone', label: 'Quel numéro de téléphone ou WhatsApp afficher ?', placeholder: 'Ex. +221 77 000 00 00', required: false },
    { key: 'address', label: 'Quelle adresse ou zone de livraison indiquer ?', placeholder: 'Ex. Mermoz, Dakar', required: false },
    { key: 'socials', label: 'Quels comptes de réseaux sociaux afficher ?', placeholder: 'Ex. @chezawa.sn', required: false },
    { key: 'colors', label: 'Avez-vous des couleurs à privilégier ?', placeholder: 'Ex. Vert, jaune et blanc', required: false },
  ],
  logo: [
    { key: 'company', label: 'Quel est le nom exact de l’entreprise ?', placeholder: 'Nom à écrire sur le logo', required: true },
    { key: 'activity', label: 'Quelle est son activité ?', placeholder: 'Ex. Marque de soins naturels', required: true },
    { key: 'style', label: 'Quel style de logo recherchez-vous ?', placeholder: 'Ex. Minimaliste, premium, artisanal...', required: true },
    { key: 'audience', label: 'À quel public la marque s’adresse-t-elle ?', placeholder: 'Ex. Jeunes actifs au Sénégal', required: true },
    { key: 'slogan', label: 'Y a-t-il un slogan à intégrer ?', placeholder: 'Slogan exact ou « pas de slogan »', required: false },
    { key: 'colors', label: 'Quelles couleurs souhaitez-vous utiliser ?', placeholder: 'Ex. Vert profond et or', required: false },
    { key: 'symbol', label: 'Souhaitez-vous un symbole particulier ?', placeholder: 'Ex. Une feuille stylisée', required: false },
  ],
};
const WOLOF = {
  done: "J'ai suffisamment d'informations pour préparer votre projet.",
  prompts: { product: 'Turum produit walla marque bi lan la?', description: 'Naka nga mën a wax ci produit bi ak njariñam?', benefits: 'Yan njariñ walla xibaar lañu war a jëkk a wone?', display_text: 'Ban bind nga bëgg ñu def ci affiche bi?', style: 'Ban style nga bëgg?', audience: 'Kan moo war a gis walla jëfandikoo li?', platform: 'Ci ban plateforme la vidéo bi war a génn?', cta: 'Lan la nit ki war a def gannaaw bi?', company: 'Turum entreprise bi lan la?', activity: 'Lan la entreprise bi di def?', slogan: 'Ndax am na slogan?', colors: 'Yan couleur nga bëgg?', symbol: 'Ndax am na symbole nga bëgg?', format: 'Ban format nga bëgg?', duration: 'Video bi war na am ñaata seconde?', language: 'Ci ban làkk lañu war a wax?', message: 'Ban xibaar moo war a des ci xel?', price: 'Ndax am na xaalis walla promotion bu war a feeñ?', phone: 'Ban numéro walla WhatsApp lañu war a bind?', address: 'Fan lañu mën a la fekk walla yónnee?', socials: 'Ban compte réseau social lañu war a bind?' },
};
const PORTAL = document.body.dataset.portal === 'admin' ? 'admin' : 'client';
const $ = (selector) => document.querySelector(selector) || document.createElement('div');
const safeRead = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
let requests = safeRead(STORAGE.requests, []);
let webhookUrl = localStorage.getItem(STORAGE.webhook) || '';
let language = localStorage.getItem(STORAGE.language) || 'fr';
let conversationState = safeRead(STORAGE.conversation, null);
let currentRequest = null;
let questionQueue = [];
let currentQuestion = null;
let toastTimer;
const backendConfig = window.SENPUB_CONFIG || {};
const cloudConfigured = Boolean(backendConfig.supabaseUrl || backendConfig.supabaseAnonKey);
const cloudConfigComplete = Boolean(backendConfig.supabaseUrl && backendConfig.supabaseAnonKey);
function isHttpsUrl(value) { try { return new URL(value).protocol === 'https:'; } catch { return false; } }
const cloudEnabled = Boolean(cloudConfigComplete && isHttpsUrl(backendConfig.supabaseUrl) && window.supabase?.createClient);
const supabaseClient = cloudEnabled ? window.supabase.createClient(backendConfig.supabaseUrl, backendConfig.supabaseAnonKey, { auth: { persistSession: true, storage: window.sessionStorage, autoRefreshToken: true, detectSessionInUrl: true } }) : null;
let adminSession = null;
let adminUserId = null;
const conversation = $('#conversation');
const composerInput = $('#composer-input');

function escapeHtml(value = '') { return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]); }
function saveState() { localStorage.setItem(STORAGE.requests, JSON.stringify(requests.filter((request) => !request.isCloud))); localStorage.setItem(STORAGE.webhook, webhookUrl); conversationState = currentRequest && !currentRequest.isCloud ? { request: currentRequest, questionKeys: questionQueue.map((q) => q.key) } : null; localStorage.setItem(STORAGE.conversation, JSON.stringify(conversationState)); }
function toast(message) { const node = $('#toast'); node.textContent = message; node.classList.add('is-visible'); clearTimeout(toastTimer); toastTimer = setTimeout(() => node.classList.remove('is-visible'), 2800); }
function toDatabaseRow(request) { return { id: request.id, client_description: request.result.client_description, service: request.service, brief: request.result.brief, prompt: request.result.prompt, script: request.result.script || '', production_info: request.result.production_info || '', order_price_fcfa: request.result.order_price_fcfa ?? null, status: request.result.status, treated: Boolean(request.treated), created_at: request.created_at, updated_at: request.updated_at || new Date().toISOString() }; }
function fromDatabaseRow(row) { return { id: row.id, client_description: row.client_description, service: row.service, fields: {}, created_at: row.created_at, updated_at: row.updated_at, treated: row.treated, isCloud: true, result: { service: SERVICE_LABELS[row.service] || row.service, client_description: row.client_description, brief: row.brief, prompt: row.prompt, script: row.script || '', production_info: row.production_info || '', order_price_fcfa: row.order_price_fcfa, status: row.status } }; }
async function submitRequestToCloud(request) { const { error } = await supabaseClient.from('requests').insert(toDatabaseRow(request)); if (error) throw error; }
async function loadCloudRequests() { const { data, error } = await supabaseClient.from('requests').select('*').order('created_at', { ascending: false }); if (error) throw error; const browserOnly = requests.filter((request) => !request.isCloud); requests = [...browserOnly, ...(data || []).map(fromDatabaseRow)]; saveState(); renderRequests(); }
async function updateCloudRequest(request, changes) { if (!supabaseClient || !adminSession || !request.isCloud) return; const { error } = await supabaseClient.from('requests').update({ ...changes, updated_at: new Date().toISOString() }).eq('id', request.id); if (error) { toast(`Modification non enregistrée : ${error.message}`); await loadCloudRequests(); } }
const PORTFOLIO_BUCKET = 'senpub-portfolio';
const PORTFOLIO_SERVICE_LABELS = { affiche: 'Affiche publicitaire', video: 'Vidéo publicitaire', logo: 'Logo professionnel' };
function portfolioImageUrl(imagePath) { return supabaseClient.storage.from(PORTFOLIO_BUCKET).getPublicUrl(imagePath).data.publicUrl; }
function renderClientPortfolio(items) {
  const section = $('#client-portfolio-section');
  const root = $('#client-portfolio-items');
  section.hidden = !items.length;
  root.innerHTML = items.map((item) => `<article class="published-creation"><img src="${escapeHtml(portfolioImageUrl(item.image_path))}" alt="${escapeHtml(item.title)}" loading="lazy"><div class="published-creation-copy"><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(PORTFOLIO_SERVICE_LABELS[item.service] || item.service)}${item.caption ? ` · ${escapeHtml(item.caption)}` : ''}</span></div></article>`).join('');
}
async function loadClientPortfolio() {
  if (!cloudEnabled) return;
  const { data, error } = await supabaseClient.from('portfolio_items').select('id,title,service,caption,image_path,created_at').eq('is_active', true).order('created_at', { ascending: false });
  if (error) { console.error('Portfolio client non chargé:', error.message); return; }
  renderClientPortfolio(data || []);
}
async function loadAdminPortfolio() {
  if (!cloudEnabled || !isAdminSession(adminSession)) return;
  const { data, error } = await supabaseClient.from('portfolio_items').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  const root = $('#admin-portfolio-list');
  if (!data?.length) { root.innerHTML = '<p class="portfolio-empty">Aucune création ajoutée.</p>'; return; }
  root.innerHTML = data.map((item) => `<article class="admin-portfolio-row"><img src="${escapeHtml(portfolioImageUrl(item.image_path))}" alt="" loading="lazy"><div><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(PORTFOLIO_SERVICE_LABELS[item.service] || item.service)}${item.caption ? ` · ${escapeHtml(item.caption)}` : ''}</small></div><button class="portfolio-visibility ${item.is_active ? '' : 'is-hidden'}" type="button" data-portfolio-toggle="${escapeHtml(item.id)}" aria-label="${item.is_active ? 'Masquer' : 'Publier'} ${escapeHtml(item.title)}">${item.is_active ? 'Publié' : 'Masqué'}</button><button class="portfolio-delete" type="button" data-portfolio-delete="${escapeHtml(item.id)}">Supprimer</button></article>`).join('');
}
function setPortfolioStatus(message, state = '') { const status = $('#portfolio-form-status'); status.textContent = message; status.className = `portfolio-form-status${state ? ` is-${state}` : ''}`; }
async function refreshPortfolio() { try { await Promise.all([loadAdminPortfolio(), loadClientPortfolio()]); } catch (error) { setPortfolioStatus(`Chargement impossible : ${error.message}`, 'error'); } }
$('#portfolio-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!cloudEnabled || !isAdminSession(adminSession)) { setPortfolioStatus('Connecte Supabase et un compte administrateur pour publier une galerie partagée.', 'error'); return; }
  const file = $('#portfolio-image').files[0];
  const allowedTypes = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
  if (!file || !allowedTypes[file.type] || file.size > 8 * 1024 * 1024) { setPortfolioStatus('Choisis une image JPG, PNG ou WebP de 8 Mo maximum.', 'error'); return; }
  const button = $('#portfolio-submit');
  const title = $('#portfolio-title').value.trim();
  const service = $('#portfolio-service').value;
  const caption = $('#portfolio-caption').value.trim();
  const isActive = $('#portfolio-publish').checked;
  const suffix = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2,10)}`;
  const imagePath = `${Date.now()}-${suffix}.${allowedTypes[file.type]}`;
  button.disabled = true;
  setPortfolioStatus('Téléversement et publication en cours…');
  try {
    const { error: uploadError } = await supabaseClient.storage.from(PORTFOLIO_BUCKET).upload(imagePath, file, { contentType: file.type, cacheControl: '31536000', upsert: false });
    if (uploadError) throw uploadError;
    const { error: insertError } = await supabaseClient.from('portfolio_items').insert({ title, service, caption, image_path: imagePath, is_active: isActive });
    if (insertError) {
      await supabaseClient.storage.from(PORTFOLIO_BUCKET).remove([imagePath]);
      throw insertError;
    }
    event.currentTarget.reset();
    $('#portfolio-publish').checked = true;
    setPortfolioStatus(isActive ? 'Création publiée dans la galerie client.' : 'Création enregistrée comme masquée.', 'success');
    await refreshPortfolio();
  } catch (error) {
    setPortfolioStatus(`Aucune création publiée : ${error.message}`, 'error');
  } finally { button.disabled = false; }
});
$('#admin-portfolio-list').addEventListener('click', async (event) => {
  const toggle = event.target.closest('[data-portfolio-toggle]');
  const remove = event.target.closest('[data-portfolio-delete]');
  if (!toggle && !remove) return;
  if (!isAdminSession(adminSession)) { setPortfolioStatus('Connexion administrateur requise.', 'error'); return; }
  const id = toggle?.dataset.portfolioToggle || remove?.dataset.portfolioDelete;
  const { data: current, error: fetchError } = await supabaseClient.from('portfolio_items').select('*').eq('id', id).single();
  if (fetchError) { setPortfolioStatus(`Action impossible : ${fetchError.message}`, 'error'); return; }
  if (toggle) {
    const { error } = await supabaseClient.from('portfolio_items').update({ is_active: !current.is_active }).eq('id', id);
    if (error) { setPortfolioStatus(`Publication non modifiée : ${error.message}`, 'error'); return; }
    setPortfolioStatus(current.is_active ? 'Création masquée de la galerie client.' : 'Création publiée dans la galerie client.', 'success');
  } else {
    if (!window.confirm(`Supprimer définitivement « ${current.title} » de la galerie ?`)) return;
    const { error } = await supabaseClient.from('portfolio_items').delete().eq('id', id);
    if (error) { setPortfolioStatus(`Suppression impossible : ${error.message}`, 'error'); return; }
    await supabaseClient.storage.from(PORTFOLIO_BUCKET).remove([current.image_path]);
    setPortfolioStatus('Création supprimée.', 'success');
  }
  await refreshPortfolio();
});

function isAdminSession(session) { return Boolean(session?.user?.id && session.user.id === adminUserId); }
async function verifyAdminSession(session) {
  adminSession = session;
  adminUserId = null;
  if (!session || !supabaseClient) return false;
  const { data, error } = await supabaseClient.rpc('is_senpub_admin');
  if (!error && data === true) adminUserId = session.user.id;
  return Boolean(adminUserId);
}
function renderAdminAccess() {
  const panel = $('#admin-access-panel');
  if (!panel) return;
  panel.hidden = !cloudConfigured;
  const authorized = isAdminSession(adminSession);
  $('#admin-dashboard-content').hidden = cloudConfigured && (!cloudEnabled || !authorized);
  $('#admin-local-notice').hidden = cloudConfigured;
  $('#admin-login-form').hidden = !cloudEnabled || authorized;
  $('#admin-logout').hidden = !authorized;
  $('#portfolio-submit').disabled = !cloudEnabled || !authorized;
  if (!cloudEnabled) setPortfolioStatus(cloudConfigured ? 'Configuration Supabase invalide; la galerie partagée reste indisponible.' : 'Configure Supabase et connecte-toi en admin pour publier des créations visibles par les clients.');
  $('#admin-access-message').textContent = cloudConfigured && !cloudConfigComplete
      ? 'Configuration Supabase incomplète : renseigne l’URL et la clé anon publique. Le dashboard reste verrouillé.'
      : cloudConfigured && !isHttpsUrl(backendConfig.supabaseUrl)
      ? 'L’URL Supabase doit commencer par https://. Le dashboard reste verrouillé.'
      : cloudConfigured && !cloudEnabled
        ? 'Connexion Supabase indisponible. Vérifie le chargement du SDK; le dashboard reste verrouillé.'
      : authorized
      ? `Connecté en tant que ${adminSession.user.email}.`
      : adminSession
        ? 'Ce compte ne possède pas le rôle administrateur.'
        : 'Connecte-toi avec le compte administrateur créé dans Supabase.';
}
async function loadAdminWorkspace() {
  if (!cloudEnabled || !adminSession) { renderAdminAccess(); return; }
  const authorized = await verifyAdminSession(adminSession);
  renderAdminAccess();
  if (!authorized) {
    requests = requests.filter((request) => !request.isCloud);
    if (currentRequest?.isCloud) currentRequest = null;
    saveState();
    renderRequestCount();
    return;
  }
  try { await Promise.all([loadCloudRequests(), loadAdminPortfolio()]); }
  catch (error) { $('#requests-list').innerHTML = `<div class="empty-requests"><strong>Chargement impossible</strong><p>${escapeHtml(error.message)}</p></div>`; }
}
async function saveGeneratedRequest(request) {
  updatePaymentUI(request);
  await saveGeneratedRequestBase(request);
  updatePaymentUI(request);
}
async function saveGeneratedRequestBase(request) {
  const status = $('#delivery-status');
  if (!cloudEnabled) {
    status.textContent = cloudConfigured ? 'Backend Supabase invalide ou indisponible; enregistrement cloud non confirmé.' : 'Non enregistré dans un dashboard partagé : configure Supabase. Ce dossier reste enregistré dans ce navigateur.';
    return;
  }
  status.textContent = 'Enregistrement sécurisé de la demande…';
  try {
    await submitRequestToCloud(request);
    request.isCloud = true;
    saveState();
    status.textContent = 'Demande enregistrée dans le dashboard sécurisé.';
    status.className = 'delivery-status is-success';
  } catch (error) {
    status.textContent = `Enregistrement cloud non confirmé (${error.message}). Le JSON reste disponible dans ce navigateur.`;
    status.className = 'delivery-status is-error';
  }
}

// ---- Paiement PayTech (via l'Edge Function Supabase ; aucune clé PayTech dans le navigateur) ----
const PAYMENT_FUNCTION_URL = cloudEnabled ? `${backendConfig.supabaseUrl.replace(/\/+$/, '')}/functions/v1/paytech-create-payment` : '';
let paymentInProgress = false;
function setPaymentStatus(text, isError = false) { const el = $('#payment-status'); el.textContent = text; el.classList.toggle('is-error', isError); }
function updatePaymentUI(request = currentRequest) {
  if (PORTAL !== 'client') return;
  const button = $('#pay-button');
  const price = request?.result ? ORDER_PRICES[request.service] : null;
  button.hidden = !price;
  if (!price || paymentInProgress) return;
  $('#pay-amount').textContent = `${price.toLocaleString('fr-FR')} FCFA`;
  const ready = Boolean(PAYMENT_FUNCTION_URL && request.isCloud);
  button.disabled = !ready;
  if (ready) setPaymentStatus('Paiement sécurisé par PayTech : Wave, Orange Money ou carte bancaire.');
  else if (!PAYMENT_FUNCTION_URL) setPaymentStatus('Le paiement en ligne n’est pas disponible pour le moment.');
  else setPaymentStatus('Le paiement sera disponible dès que la demande est enregistrée.');
}
async function startPayment() {
  const request = currentRequest;
  const price = request ? ORDER_PRICES[request.service] : null;
  if (!request?.isCloud || !price || !PAYMENT_FUNCTION_URL || paymentInProgress) return;
  const button = $('#pay-button');
  paymentInProgress = true;
  button.disabled = true;
  setPaymentStatus('Redirection vers PayTech…');
  const label = SERVICE_LABELS[request.service] || request.service;
  try {
    const response = await fetch(PAYMENT_FUNCTION_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: backendConfig.supabaseAnonKey },
      body: JSON.stringify({ item_name: label, item_price: price, ref_command: request.id, command_name: `SenPub AI – ${label} ${request.id}` }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || data.success !== 1 || !data.redirect_url) throw new Error(data.message || `Erreur ${response.status}`);
    const target = new URL(data.redirect_url);
    if (target.protocol !== 'https:' || !/(^|\.)paytech\.sn$/.test(target.hostname)) throw new Error('Adresse de paiement inattendue.');
    window.location.assign(target.href);
  } catch (error) {
    paymentInProgress = false;
    button.disabled = false;
    setPaymentStatus(`Paiement impossible pour le moment (${error.message}). Ta demande est bien enregistrée : réessaie dans un instant.`, true);
  }
}
$('#pay-button').addEventListener('click', startPayment);
window.addEventListener('pageshow', (event) => { if (event.persisted) { paymentInProgress = false; updatePaymentUI(); } });

$('#admin-login-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!supabaseClient) return;
  const button = event.currentTarget.querySelector('button[type="submit"]');
  button.disabled = true;
  $('#admin-access-message').textContent = 'Connexion en cours…';
  const { data, error } = await supabaseClient.auth.signInWithPassword({ email: $('#admin-email').value.trim(), password: $('#admin-password').value });
  button.disabled = false;
  if (error) { $('#admin-access-message').textContent = `Connexion refusée : ${error.message}`; return; }
  $('#admin-password').value = '';
  const authorized = await verifyAdminSession(data.session);
  if (!authorized) { await supabaseClient.auth.signOut(); adminSession = null; adminUserId = null; }
  await loadAdminWorkspace();
});
$('#admin-forgot-password').addEventListener('click', async (event) => {
  const emailInput = $('#admin-email');
  const email = emailInput.value.trim();
  if (!supabaseClient) { $('#admin-access-message').textContent = 'La récupération de mot de passe est indisponible : Supabase n’est pas configuré.'; return; }
  if (!email) { emailInput.focus(); $('#admin-access-message').textContent = 'Saisis ton adresse e-mail admin pour recevoir un lien de récupération.'; return; }
  const button = event.currentTarget;
  button.disabled = true;
  $('#admin-access-message').textContent = 'Envoi du lien de récupération…';
  try {
    const { error } = await supabaseClient.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
    if (error) {
      const rateLimited = error.status === 429 || /rate.?limit|too many|email.*limit/i.test(error.message || '');
      $('#admin-access-message').textContent = rateLimited
        ? 'La limite d’envoi d’e-mails Supabase est atteinte. Réessaie plus tard ou configure un SMTP personnalisé dans Supabase Auth.'
        : `Envoi impossible : ${error.message}`;
    } else {
      $('#admin-access-message').textContent = 'Si cette adresse correspond à un compte, un lien de récupération a été envoyé. Vérifie aussi tes courriers indésirables.';
    }
  } catch {
    $('#admin-access-message').textContent = 'Service de récupération temporairement indisponible. Réessaie plus tard.';
  } finally {
    button.disabled = false;
  }
});
$('#admin-logout').addEventListener('click', async () => { if (supabaseClient) await supabaseClient.auth.signOut(); adminSession = null; adminUserId = null; requests = requests.filter((request) => !request.isCloud); saveState(); renderAdminAccess(); renderRequestCount(); });
if (supabaseClient) {
  supabaseClient.auth.onAuthStateChange((_event, session) => { adminSession = session; adminUserId = null; if (!session) { requests = requests.filter((request) => !request.isCloud); if (currentRequest?.isCloud) currentRequest = null; saveState(); } renderAdminAccess(); window.setTimeout(async () => { await verifyAdminSession(session); if (PORTAL === 'admin') loadAdminWorkspace(); else renderAdminAccess(); }, 0); });
  supabaseClient.auth.getSession().then(async ({ data }) => { await verifyAdminSession(data.session); renderAdminAccess(); if (PORTAL === 'admin') loadAdminWorkspace(); });
}

function addMessage(text, role = 'assistant', choices = []) {
  const row = document.createElement('div'); row.className = `message-row ${role === 'user' ? 'user-row' : 'assistant-row'}`;
  const choiceMarkup = choices.map((choice) => `<button class="choice-button" data-choice="${escapeHtml(choice.value)}" type="button">${escapeHtml(choice.label)}</button>`).join('');
  row.innerHTML = `<div class="message-avatar" aria-hidden="true">${role === 'user' ? 'SN' : 'S'}</div><div class="message-content"><div class="message-meta">${role === 'user' ? 'VOUS' : 'SENPUB AI'}<time>maintenant</time></div><div class="message-bubble">${escapeHtml(text)}</div>${choiceMarkup ? `<div class="choice-list">${choiceMarkup}</div>` : ''}</div>`;
  conversation.append(row); conversation.scrollTop = conversation.scrollHeight;
  row.querySelectorAll('[data-choice]').forEach((button) => button.addEventListener('click', () => {
    const value = button.dataset.choice;
    if (currentRequest && !currentRequest.service && SERVICE_LABELS[value]) { addMessage(SERVICE_LABELS[value], 'user'); selectService(value); }
    else answerQuestion(value, button.textContent);
  }));
}

function detectService(text) { const s = text.toLocaleLowerCase('fr'); if (/\b(logo|identité visuelle|identite visuelle|emblème|embleme)\b/.test(s)) return 'logo'; if (/\b(vidéo|video|spot|reel|réel|tiktok|animation)\b/.test(s)) return 'video'; if (/\b(affiche|flyer|poster|visuel|publication)\b/.test(s)) return 'affiche'; return null; }
function extractFields(text, service) {
  const fields = {}; const quoted = text.match(/[«"]([^»"]{2,60})[»"]/); if (quoted) fields[service === 'logo' ? 'company' : 'product'] = quoted[1].trim();
  const named = text.match(/(?:lait corporel|huile|savon|crème|creme|restaurant|marque|produit|entreprise|boutique)\s+([A-ZÀ-Ý][\p{L}\d-]{2,})/u); if (named) fields[service === 'logo' ? 'company' : 'product'] ||= named[1];
  const platform = text.match(/\b(tiktok|instagram|facebook|youtube|whatsapp|snapchat|linkedin)\b/i); if (platform) fields.platform = platform[1][0].toUpperCase() + platform[1].slice(1);
  const price = text.match(/(?:\d[\d .]*\s?(?:fcfa|f cfa|cfa|francs?))|(?:\d[\d .]*\s?f\b)/i); if (price) fields.price = price[0].trim();
  const phone = text.match(/(?:\+?221[\s.-]?)?(?:7[06789])(?:[\s.-]?\d){7}/); if (phone) fields.phone = phone[0].trim();
  const duration = text.match(/\b\d+\s?(?:secondes?|sec|minutes?|min)\b/i); if (duration) fields.duration = duration[0];
  if (/\b9\s?:?\s?16\b|vertical/i.test(text)) fields.format = 'Vertical 9:16'; if (/\b16\s?:?\s?9\b|horizontal/i.test(text)) fields.format = 'Horizontal 16:9';
  if (/\bwolof\b/i.test(text)) fields.language = 'Wolof'; else if (/\bfrançais|francais\b/i.test(text)) fields.language = 'Français';
  const style = text.match(/\b(élégant|elegant|premium|luxe|minimaliste|naturel|cinématique|cinematique|moderne|traditionnel|drôle|drole|énergique|energetique)\b/i); if (style) fields.style = style[0];
  const colors = text.match(/\b(?:(?:vert|jaune|rouge|noir|blanc|bleu|rose|doré|dore|or)(?:\s+(?:et|,|\/|&)\s+)?){1,4}\b/i); if (colors) fields.colors = colors[0];
  const audience = text.match(/(?:destiné(?:e)?\s+(?:à|au|aux)|pour)\s+([^.,;!?]+)/i);
  if (audience && !/^(tiktok|instagram|facebook|youtube|whatsapp|snapchat|linkedin)\b/i.test(audience[1].trim())) fields.audience = audience[1].trim();
  const description = text.match(/(?:qui|avec|enrichi(?:e)?\s+(?:au|à la|en)|pour\s+une\s+peau)\s+([^.,;!?]+)/i); if (description) fields.description ||= description[0].trim();
  return fields;
}

function setActiveRequest(request = currentRequest) {
  currentRequest = request; const service = request?.service;
  $('#brief-title').textContent = service ? (request.fields.product || request.fields.company || SERVICE_LABELS[service]) : 'Votre projet commence ici.';
  $('#brief-intro').textContent = service ? SERVICE_LABELS[service] : 'Les détails partagés apparaîtront au fur et à mesure de la conversation.';
  $('#brief-service-icon').textContent = service ? SERVICE_ICONS[service] : '✳';
  $('#brief-state').textContent = request?.result ? 'PROMPT PRÊT' : request ? 'EN COURS' : 'EN ATTENTE'; $('#brief-state').className = `brief-state${request?.result ? ' is-ready' : request ? ' is-progress' : ''}`;
  $('#request-id-label').textContent = request ? request.id.slice(-8).toUpperCase() : 'BROUILLON'; $('#request-id').classList.toggle('is-active', Boolean(request));
  $('#brief-facts').innerHTML = request ? [['Service', SERVICE_LABELS[service] || 'À préciser'], [service === 'logo' ? 'Entreprise' : 'Produit', request.fields.product || request.fields.company || 'À préciser'], ['Public cible', request.fields.audience || request.fields.activity || 'À préciser'], ['Plateforme / style', request.fields.platform || request.fields.style || 'À préciser'], ['Tarif commande', orderPriceLabel(service)]].map(([label,value]) => `<div class="fact-row"><span class="fact-label">${escapeHtml(label)}</span><span class="fact-value" title="${escapeHtml(value)}">${escapeHtml(value)}</span></div>`).join('') : '<div class="empty-fact"><span></span><span></span></div><div class="empty-fact short"><span></span><span></span></div><div class="empty-fact"><span></span><span></span></div>';
  const progress = $('#question-progress'); progress.hidden = !request?.service || request.result || !questionQueue.length;
  if (!progress.hidden) { const total = QUESTIONS[service].length; $('#progress-fill').style.width = `${Math.max(4, ((total - questionQueue.length) / total) * 100)}%`; $('#progress-label').textContent = `${total - questionQueue.length + 1} / ${total}`; }
  $('#brief-actions').hidden = !(request && service && !request.result && !questionQueue.length); $('#result-card').hidden = !request?.result;
  if (request?.result) renderResult(request);
}

function queueMissingQuestions(service, fields) { return QUESTIONS[service].filter((question) => !fields[question.key]); }
function startRequest(description) {
  const service = detectService(description); const requestSuffix = globalThis.crypto?.randomUUID?.().slice(0,8) || Math.random().toString(36).slice(2,10); currentRequest = { id: `SP-${Date.now()}-${requestSuffix}`, client_description: description, service, fields: service ? extractFields(description, service) : {}, created_at: new Date().toISOString(), result: null, treated: false };
  conversation.innerHTML = ''; addMessage(description, 'user');
  if (!service) { addMessage(language === 'wo' ? 'Ban liggéey nga bëgg def?' : 'Quel type de création souhaitez-vous préparer ?', 'assistant', Object.entries(SERVICE_LABELS).map(([value,label]) => ({value,label}))); questionQueue = []; setActiveRequest(); saveState(); return; }
  addMessage(`${SERVICE_LABELS[service]} : j’ai relevé les éléments déjà présents dans votre description. Tarif de commande fixe : ${orderPriceLabel(service)}.`); questionQueue = queueMissingQuestions(service, currentRequest.fields); setActiveRequest(); askNextQuestion(); saveState();
}
document.querySelectorAll('[data-order-service]').forEach((button)=>button.addEventListener('click',()=>{const service=button.dataset.orderService;startRequest(`Je souhaite commander une ${service==='video'?'vidéo':'affiche'} publicitaire.`);conversation.scrollIntoView({behavior:'smooth',block:'center'});composerInput.focus({preventScroll:true});}));
function selectService(service) { currentRequest.service = service; questionQueue = queueMissingQuestions(service, currentRequest.fields); addMessage(`${SERVICE_LABELS[service]} : j’ai relevé les éléments déjà présents dans votre description. Tarif de commande fixe : ${orderPriceLabel(service)}.`); setActiveRequest(); askNextQuestion(); saveState(); }
function askNextQuestion() {
  if (!questionQueue.length) { currentQuestion = null; $('#send-label').textContent = 'Analyser'; $('#composer-input').placeholder = 'Écrivez un complément ou décrivez un nouveau projet...'; if (!currentRequest.result) { addMessage(language === 'wo' ? WOLOF.done : "J'ai suffisamment d'informations pour préparer votre projet."); generateResult(currentRequest); } setActiveRequest(); saveState(); return; }
  currentQuestion = questionQueue[0]; $('#send-label').textContent = 'Répondre'; $('#composer-input').placeholder = currentQuestion.placeholder;
  const choices = currentQuestion.required ? [] : [{label:'Passer cette question',value:'__skip__'}];
  addMessage(language === 'wo' ? WOLOF.prompts[currentQuestion.key] || currentQuestion.label : currentQuestion.label, 'assistant', choices);
}
function answerQuestion(value, visible = value) { if (!currentRequest) return; if (value !== '__skip__' && currentQuestion) currentRequest.fields[currentQuestion.key] = value.trim(); addMessage(visible, 'user'); if (questionQueue.length) questionQueue.shift(); currentQuestion = null; setActiveRequest(); askNextQuestion(); saveState(); }

function buildBrief(r) {
  const labels = {product:'Produit / marque',company:'Entreprise',activity:'Activité',description:'Description',benefits:'Avantages',price:'Prix / offre',audience:'Public cible',platform:'Plateforme',duration:'Durée',format:'Format',language:'Langue',style:'Style',message:'Message principal',display_text:'Texte à afficher',phone:'Téléphone / WhatsApp',cta:'Appel à l’action',address:'Adresse',socials:'Réseaux sociaux',colors:'Couleurs',slogan:'Slogan',symbol:'Symbole'};
  const details = Object.entries(r.fields).filter(([key]) => labels[key]).map(([key,value]) => `- ${labels[key]} : ${value}`);
  return `Service : ${SERVICE_LABELS[r.service]}\nDescription initiale : ${r.client_description}\n\nÉléments du brief :\n${details.length ? details.join('\n') : '- Informations complémentaires non précisées'}\n\nObjectif : ${r.fields.cta || 'Créer un support publicitaire clair et engageant pour présenter l’offre au public cible.'}`;
}
function buildPrompt(r) {
  const f = r.fields;
  if (r.service === 'video') return `Créer une vidéo publicitaire professionnelle pour ${f.product || 'le produit du client'}.\n\nOBJECTIF ET MESSAGE\nPrésenter ${f.product || 'le produit'} à ${f.audience || 'son public cible'} et mettre en avant ${f.description || 'les bénéfices du produit'}. Message principal : ${f.message || 'faire découvrir le produit et donner envie de l’essayer'}.\n\nMISE EN SCÈNE\nPrésenter le produit dans un environnement sénégalais contemporain, crédible et soigné. Montrer son utilisation et un bénéfice concret. Alterner plan d’ambiance, plan rapproché du produit et plan d’action.\n\nDIRECTION VISUELLE\nStyle ${f.style || 'moderne et soigné'}, lumière naturelle douce, couleurs fidèles au produit, cadrage net, caméra stable et mise au point sur le produit.\n\nFORMAT DE PRODUCTION\nDurée : ${f.duration || '15 à 20 secondes'}. Format : ${f.format || (f.platform?.toLowerCase().includes('tiktok') || f.platform?.toLowerCase().includes('reel') ? 'vertical 9:16' : 'à adapter à la plateforme')}. Plateforme : ${f.platform || 'à confirmer'}. Langue : ${f.language || 'français'}.\n\nTEXTE ET ACTION\nIntégrer un texte court lisible sur mobile : « ${f.message || f.description || f.product || 'Découvrez notre produit'} ». Ajouter voix ou sous-titres si approprié. Finir sur un packshot clair et l’appel à l’action : « ${f.cta || 'Contactez-nous pour commander'} ».${f.price ? ` Afficher l’offre : ${f.price}.` : ''}${f.phone ? ` Afficher le contact WhatsApp : ${f.phone}.` : ''}\n\nÉviter les promesses non vérifiées, le texte déformé, les logos inventés et les éléments visuels qui masquent le produit.`;
  if (r.service === 'affiche') return `Concevoir une affiche publicitaire professionnelle pour ${f.product || 'l’entreprise du client'}.\n\nOBJECTIF\nPrésenter clairement l’offre à ${f.audience || 'une clientèle locale'} et inciter à ${f.cta || 'prendre contact ou commander'}.\n\nCONTENU À INTÉGRER\nTitre exact : « ${f.display_text || f.product || 'Nom du produit'} ». Avantages : ${f.benefits || 'à mettre en avant selon les informations fournies'}.${f.price ? ` Prix ou promotion : ${f.price}.` : ''}${f.phone ? ` Téléphone / WhatsApp : ${f.phone}.` : ''}${f.address ? ` Adresse : ${f.address}.` : ''}${f.socials ? ` Réseaux sociaux : ${f.socials}.` : ''}\n\nDIRECTION ARTISTIQUE\nStyle ${f.style || 'moderne et professionnel'}.${f.colors ? ` Palette : ${f.colors}.` : ' Choisir une palette harmonieuse et lisible.'} Hiérarchie claire entre titre, visuel, bénéfices et contact. Utiliser un visuel principal authentique, une typographie nette et un contraste suffisant.\n\nLIVRABLE\nFormat vertical adapté aux réseaux sociaux, marges de sécurité et lecture mobile. Vérifier orthographe, coordonnées et lisibilité. Ne pas inventer prix, témoignages, certifications ou coordonnées.`;
  return `Créer un logo professionnel distinctif pour « ${f.company || f.product || 'Nom de l’entreprise'} », spécialisé dans ${f.activity || 'son domaine d’activité'}.\n\nPOSITIONNEMENT\nPublic cible : ${f.audience || 'clientèle de la marque'}.${f.slogan ? ` Slogan exact : « ${f.slogan} ».` : ''}\n\nDIRECTION CRÉATIVE\nStyle ${f.style || 'moderne et mémorable'}.${f.colors ? ` Couleurs : ${f.colors}.` : ' Proposer une palette limitée et cohérente.'}${f.symbol ? ` Intégrer avec subtilité : ${f.symbol}.` : ' Explorer un symbole simple lié à l’activité sans cliché générique.'} Forme originale, équilibrée et lisible à petite taille.\n\nEXIGENCES DE PRODUCTION\nCréer un signe vectoriel propre sur fond uni, avec variantes couleur et monochrome. Le nom doit être correctement orthographié. Présenter le logo seul, sans maquette décorative ni effet 3D. Ne pas imiter une marque existante.`;
}
function buildScript(r) { if (r.service !== 'video') return ''; const f=r.fields; return `SCRIPT VIDÉO (${f.duration || '15 à 20 secondes'})\n\n0–3 s | ACCROCHE\nImage : plan attractif du produit dans un décor lumineux.\nVoix / texte (${f.language || 'français'}) : « Vous cherchez ${f.description || 'un produit de qualité'} ? »\n\n3–10 s | DÉCOUVERTE\nImage : montrer ${f.product || 'le produit'} en situation et faire ressortir ses bénéfices.\nVoix / texte : « Découvrez ${f.product || 'notre produit'}${f.description ? `, ${f.description}` : ''}. »\n\n10–15 s | CONVERSION\nImage : packshot final, nom de marque et coordonnées lisibles.\nVoix / texte : « ${f.cta || 'Commandez dès maintenant'}${f.price ? `, à ${f.price}` : ''}.${f.phone ? ` Contactez-nous au ${f.phone}.` : ''} »\n\nSous-titres lisibles sur mobile. Adapter le rythme à ${f.platform || 'la plateforme choisie'}.`; }
function buildProductionInfo(r) { const f=r.fields; const items=[`Service : ${SERVICE_LABELS[r.service]}`]; if(f.platform) items.push(`Plateforme : ${f.platform}`); if(f.format) items.push(`Format : ${f.format}`); else if(r.service==='video') items.push(`Format conseillé : vertical 9:16 pour ${f.platform || 'les réseaux sociaux'}`); if(f.duration) items.push(`Durée : ${f.duration}`); if(f.language) items.push(`Langue : ${f.language}`); else if(r.service==='video') items.push('Langue : français (par défaut)'); if(f.phone) items.push(`Contact : ${f.phone}`); if(f.price) items.push(`Prix / offre à vérifier avant publication : ${f.price}`); items.push('Vérifier l’orthographe, les coordonnées et les éléments de marque avant diffusion.'); return items.join('\n'); }
function generateResult(r) { r.result={service:SERVICE_LABELS[r.service],client_description:r.client_description,brief:buildBrief(r),prompt:buildPrompt(r),script:buildScript(r),production_info:buildProductionInfo(r),order_price_fcfa:ORDER_PRICES[r.service] ?? null,status:'prompt_ready'}; r.updated_at=new Date().toISOString(); const index=requests.findIndex((item)=>item.id===r.id); if(index<0) requests.unshift(r); else requests[index]=r; setActiveRequest(r); saveState(); renderRequestCount(); saveGeneratedRequest(r); }
function renderResult(r) { const d=r.result; const sections=[['RÉSUMÉ DE LA DEMANDE',d.client_description],['BRIEF PROFESSIONNEL',d.brief],['TARIF DE COMMANDE',d.order_price_fcfa == null ? 'Tarif à confirmer' : `${d.order_price_fcfa.toLocaleString('fr-FR')} FCFA · prix fixe`],['PROMPT FINAL',d.prompt],...(d.script?[['SCRIPT',d.script]]:[]),['INFORMATIONS DE PRODUCTION',d.production_info]]; $('#result-preview').innerHTML=sections.map(([h,v])=>`<section class="result-section"><h3>${h}</h3><p>${escapeHtml(v)}</p></section>`).join(''); $('#json-output').textContent=JSON.stringify(d,null,2); $('#webhook-send-button').hidden=!webhookUrl; $('#delivery-status').textContent=''; $('#delivery-status').className='delivery-status'; updatePaymentUI(r); }

$('#composer-form').addEventListener('submit',(event)=>{event.preventDefault();const text=composerInput.value.trim();if(!text)return;composerInput.value='';if(!currentRequest||currentRequest.result){startRequest(text);return;}if(!currentRequest.service){currentRequest.client_description+=`\n${text}`;currentRequest.service=detectService(text);if(currentRequest.service)selectService(currentRequest.service);else{addMessage('Choisissez un service pour continuer.','assistant',Object.entries(SERVICE_LABELS).map(([value,label])=>({value,label})));saveState();}return;}if(currentQuestion){answerQuestion(text);return;}addMessage(text,'user');currentRequest.client_description+=`\nComplément : ${text}`;Object.assign(currentRequest.fields,extractFields(text,currentRequest.service));questionQueue=queueMissingQuestions(currentRequest.service,currentRequest.fields);addMessage('Merci, j’ajoute ces précisions à votre demande.');askNextQuestion();saveState();});
$('#generate-button').addEventListener('click',()=>{if(currentRequest&&!currentRequest.result){addMessage(language==='wo'?WOLOF.done:WOLOF.done);generateResult(currentRequest);}});
$('#reset-button').addEventListener('click',()=>{currentRequest=null;currentQuestion=null;questionQueue=[];conversation.innerHTML='';addMessage(language==='wo'?'Nanga def ? Waxal lu nga bëgg def.':'Nanga def ? Décrivez simplement ce que vous souhaitez créer. Je vous aiderai à préparer votre demande.');composerInput.value='';composerInput.placeholder='Ex. Une vidéo TikTok pour mon lait corporel Brownskin...';$('#send-label').textContent='Analyser';setActiveRequest(null);saveState();});
document.querySelectorAll('[data-result-tab]').forEach((button)=>button.addEventListener('click',()=>{document.querySelectorAll('[data-result-tab]').forEach((tab)=>{tab.classList.toggle('is-active',tab===button);tab.setAttribute('aria-selected',String(tab===button));});const json=button.dataset.resultTab==='json';$('#result-preview').hidden=json;$('#result-json').hidden=!json;}));
$('#copy-button').addEventListener('click',async()=>{if(!currentRequest?.result)return;try{await navigator.clipboard.writeText(currentRequest.result.prompt);toast('Prompt copié dans le presse-papiers.');}catch{toast('Copie indisponible. Sélectionnez le prompt dans l’aperçu JSON.');}});
$('#download-button').addEventListener('click',()=>{if(!currentRequest?.result)return;const blob=new Blob([JSON.stringify(currentRequest.result,null,2)],{type:'application/json'});const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download=`${currentRequest.id.toLowerCase()}-senpub.json`;link.click();URL.revokeObjectURL(link.href);});
$('#webhook-form').addEventListener('submit',(event)=>{event.preventDefault();const input=$('#webhook-url');if(input.value.trim()&&!input.checkValidity()){input.reportValidity();return;}webhookUrl=input.value.trim();saveState();$('#webhook-note').textContent=webhookUrl?'URL enregistrée dans ce navigateur. Aucun envoi n’a encore été effectué.':'Aucune URL configurée. Les résultats restent disponibles en JSON.';if(currentRequest?.result)$('#webhook-send-button').hidden=!webhookUrl;toast(webhookUrl?'URL de webhook enregistrée.':'URL de webhook supprimée.');});
$('#webhook-send-button').addEventListener('click',async()=>{if(!currentRequest?.result||!webhookUrl)return;const button=$('#webhook-send-button'),status=$('#delivery-status');button.disabled=true;button.textContent='Envoi en cours…';status.textContent='';status.className='delivery-status';try{const response=await fetch(webhookUrl,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(currentRequest.result)});if(!response.ok)throw new Error(`HTTP ${response.status}`);status.textContent='Envoi confirmé par le webhook.';status.classList.add('is-success');}catch(error){status.textContent=`Envoi non confirmé (${error.message}). Le JSON reste disponible ici.`;status.classList.add('is-error');}finally{button.disabled=false;button.innerHTML='Envoyer au dashboard <span aria-hidden="true">↗</span>';}});
function renderRequestCount(){ $('#request-count').textContent=String(requests.length); $('#metric-total').textContent=String(requests.length); $('#metric-new').textContent=String(requests.filter((request)=>!request.treated).length); $('#metric-treated').textContent=String(requests.filter((request)=>request.treated).length); }
function switchView(name, updateLocation=true){if(PORTAL==='client')name='create';if(cloudConfigured&&name==='integration'&&!isAdminSession(adminSession))name='dashboard';document.querySelectorAll('.page-view').forEach((view)=>{const active=view.id===`view-${name}`;view.hidden=!active;view.classList.toggle('is-visible',active);});document.querySelectorAll('.nav-item').forEach((item)=>item.classList.toggle('is-active',item.dataset.view===name));const isAdmin=PORTAL==='admin';document.body.classList.toggle('is-admin',isAdmin);document.body.classList.toggle('is-client',!isAdmin);$('#workspace-label').textContent=isAdmin?'ESPACE ADMIN':'ESPACE CLIENT';document.querySelectorAll('.portal-option').forEach((item)=>{const active=item.dataset.portal===(isAdmin?'admin':'client');item.classList.toggle('is-active',active);item.setAttribute('aria-pressed',String(active));});$('#breadcrumb-page').textContent={create:PORTAL==='admin'?'Dossier client':'Nouvelle demande',dashboard:'Dashboard',integration:'Intégration'}[name];if(name==='dashboard'){if(cloudEnabled)loadAdminWorkspace();else if(!cloudConfigured)renderRequests();else renderAdminAccess();}if(updateLocation&&PORTAL==='admin'){const hash={create:'#dossier',dashboard:'#dashboard',integration:'#integration'}[name];if(location.hash!==hash)location.hash=hash;}}
document.querySelectorAll('.nav-item').forEach((button)=>button.addEventListener('click',()=>switchView(button.dataset.view)));
document.querySelectorAll('.portal-option').forEach((button)=>button.addEventListener('click',()=>switchView(button.dataset.portal==='admin'?'dashboard':'create')));
window.addEventListener('hashchange',()=>{if(PORTAL!=='admin')return;const view=location.hash==='#integration'?'integration':location.hash==='#dossier'?'create':'dashboard';switchView(view,false);});
function openRequest(id){const request=requests.find((item)=>item.id===id);if(!request)return;currentRequest=request;questionQueue=[];currentQuestion=null;conversation.innerHTML='';addMessage(request.client_description,'user');addMessage(WOLOF.done);setActiveRequest();switchView('create');saveState();}
function renderRequests(){const root=$('#requests-list');renderRequestCount();if(!requests.length){root.innerHTML='<div class="empty-requests"><div class="empty-requests-mark" aria-hidden="true">▦</div><strong>Aucune demande pour le moment</strong><p>Votre prochain dossier apparaîtra ici après sa génération.</p></div>';return;}const rows=requests.map((r)=>`<tr><td><strong>${escapeHtml(r.id)}</strong></td><td>${escapeHtml(SERVICE_LABELS[r.service])}</td><td class="client-description" title="${escapeHtml(r.client_description)}">${escapeHtml(r.client_description)}</td><td><span class="status-pill ${r.treated?'is-treated':''}">${r.treated?'Traité':'Nouveau'}</span></td><td><div class="row-actions"><button class="row-button" data-open="${r.id}" type="button">Voir</button><button class="row-button" data-copy="${r.id}" type="button">Copier</button><button class="row-button" data-edit="${r.id}" type="button">Modifier</button><button class="row-button" data-treated="${r.id}" type="button">${r.treated?'Rouvrir':'Traiter'}</button></div></td></tr>`).join('');const cards=requests.map((r)=>`<article class="request-mobile-card"><div class="request-mobile-top"><strong>${escapeHtml(r.id)} · ${escapeHtml(SERVICE_LABELS[r.service])}</strong><span class="status-pill ${r.treated?'is-treated':''}">${r.treated?'Traité':'Nouveau'}</span></div><p>${escapeHtml(r.client_description)}</p><div class="row-actions"><button class="row-button" data-open="${r.id}" type="button">Voir</button><button class="row-button" data-copy="${r.id}" type="button">Copier</button><button class="row-button" data-edit="${r.id}" type="button">Modifier</button><button class="row-button" data-treated="${r.id}" type="button">${r.treated?'Rouvrir':'Traiter'}</button></div></article>`).join('');root.innerHTML=`<div class="requests-toolbar"><span><strong>${requests.length}</strong> dossier${requests.length>1?'s':''}</span><span>Enregistrés dans ce navigateur</span></div><div class="request-table-wrap"><table class="request-table"><thead><tr><th>RÉFÉRENCE</th><th>SERVICE</th><th>DESCRIPTION</th><th>STATUT</th><th>ACTIONS</th></tr></thead><tbody>${rows}</tbody></table></div><div class="requests-mobile">${cards}</div>`;root.querySelectorAll('[data-open]').forEach((b)=>b.addEventListener('click',()=>openRequest(b.dataset.open)));root.querySelectorAll('[data-copy]').forEach((b)=>b.addEventListener('click',async()=>{const r=requests.find((item)=>item.id===b.dataset.copy);try{await navigator.clipboard.writeText(r.result.prompt);toast('Prompt copié.');}catch{toast('La copie est indisponible dans ce navigateur.');}}));root.querySelectorAll('[data-edit]').forEach((b)=>b.addEventListener('click',()=>{const r=requests.find((item)=>item.id===b.dataset.edit);const edited=window.prompt('Modifier le prompt',r.result.prompt);if(edited===null)return;r.result.prompt=edited;r.updated_at=new Date().toISOString();saveState();renderRequests();if(currentRequest?.id===r.id)renderResult(r);toast('Prompt modifié et enregistré.');}));root.querySelectorAll('[data-treated]').forEach((b)=>b.addEventListener('click',()=>{const r=requests.find((item)=>item.id===b.dataset.treated);r.treated=!r.treated;saveState();renderRequests();}));}
$('#requests-list').addEventListener('click',(event)=>{const action=event.target.closest('[data-edit], [data-treated]');if(!action)return;const request=requests.find((item)=>item.id===(action.dataset.edit||action.dataset.treated));if(!request?.isCloud)return;window.setTimeout(()=>updateCloudRequest(request,{prompt:request.result.prompt,treated:request.treated}),0);},true);
$('#response-language').value=language;$('#response-language').addEventListener('change',(event)=>{language=event.target.value;localStorage.setItem(STORAGE.language,language);});$('#webhook-url').value=webhookUrl;$('#webhook-note').textContent=webhookUrl?'URL enregistrée dans ce navigateur. Aucun envoi n’a encore été effectué.':'Aucune URL configurée. Les résultats restent disponibles en JSON.';
function restore(){renderRequestCount();if(!conversationState?.request)return;currentRequest=conversationState.request;questionQueue=(conversationState.questionKeys||[]).map((key)=>QUESTIONS[currentRequest.service]?.find((q)=>q.key===key)).filter(Boolean);currentQuestion=questionQueue[0]||null;conversation.innerHTML='';addMessage(currentRequest.client_description,'user');if(currentRequest.result){addMessage(WOLOF.done);setActiveRequest();return;}if(!currentRequest.service){addMessage('Quel type de création souhaitez-vous préparer ?','assistant',Object.entries(SERVICE_LABELS).map(([value,label])=>({value,label})));setActiveRequest();return;}addMessage(`${SERVICE_LABELS[currentRequest.service]} : reprenons les informations manquantes.`);setActiveRequest();if(currentQuestion){const choices=currentQuestion.required?[]:[{label:'Passer cette question',value:'__skip__'}];addMessage(language==='wo'?WOLOF.prompts[currentQuestion.key]||currentQuestion.label:currentQuestion.label,'assistant',choices);}}
restore();
renderAdminAccess();
switchView(PORTAL==='admin'&&location.hash==='#integration'?'integration':PORTAL==='admin'?'dashboard':'create',false);
if(cloudEnabled&&PORTAL==='client')loadClientPortfolio();