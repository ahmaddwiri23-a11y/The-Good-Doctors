/**
 * TGD – The Good Doctors | Supabase REST Client
 * Lightweight native fetch integration for public Supabase tables.
 *
 * SETUP INSTRUCTIONS:
 * Replace the two placeholder values below with your actual Supabase
 * Project URL and Publishable Key (from Supabase Dashboard -> Project Settings -> API).
 *
 * SECURITY NOTE:
 * ONLY use the public Publishable Key (sb_publishable_... or anon key) here.
 * NEVER place a service_role or secret key in frontend code.
 */
(function (global) {
  'use strict';

  const TGD_SUPABASE_CONFIG = {
    projectUrl: 'https://vmgjiedbxtruyxefqyrq.supabase.co',
    publishableKey: 'sb_publishable_VNQIZagT3XUq-mkwHSnNHA_3WbUs-PV'
  };

  function getNormalizedUrl() {
    return String(TGD_SUPABASE_CONFIG.projectUrl || '')
      .trim()
      .replace(/\/+$/, '')
      .replace(/\/rest\/v1$/i, '');
  }

  function getPublishableKey() {
    return String(TGD_SUPABASE_CONFIG.publishableKey || '').trim();
  }

  function isConfigured() {
    const url = getNormalizedUrl();
    const key = getPublishableKey();
    return Boolean(
      url &&
      key &&
      url !== 'YOUR_SUPABASE_PROJECT_URL' &&
      key !== 'YOUR_SUPABASE_PUBLISHABLE_KEY' &&
      /^https?:\/\//i.test(url)
    );
  }

  /**
   * Inserts a Contact Us message into public.contact_messages.
   * Exact table columns: name, email, phone (nullable), inquiry_purpose, message.
   * Uses Prefer: return=minimal to work safely with INSERT-only RLS policies.
   */
  async function submitContactMessage({ name, email, phone, inquiry_purpose, message }) {
    if (!isConfigured()) {
      const err = new Error('Supabase is not configured yet. Please set projectUrl and publishableKey in assets/js/tgd-supabase.js.');
      err.code = 'SUPABASE_NOT_CONFIGURED';
      throw err;
    }

    const endpoint = `${getNormalizedUrl()}/rest/v1/contact_messages`;
    const key = getPublishableKey();

    const headers = {
      'Content-Type': 'application/json',
      'apikey': key,
      'Prefer': 'return=minimal'
    };

    // Include Authorization Bearer header when using a JWT anon key
    if (/^eyJ/.test(key)) {
      headers['Authorization'] = `Bearer ${key}`;
    }

    const payload = {
      name: String(name || '').trim(),
      email: String(email || '').trim(),
      phone: phone && String(phone).trim() ? String(phone).trim() : null,
      inquiry_purpose: String(inquiry_purpose || '').trim(),
      message: String(message || '').trim()
    };

    const response = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      let detail = `HTTP ${response.status}`;
      try {
        const errBody = await response.json();
        if (errBody && (errBody.message || errBody.error)) {
          detail = errBody.message || errBody.error;
        }
      } catch (_) {
        // Ignore JSON parse errors on empty error bodies
      }
      const err = new Error(`Failed to submit contact message: ${detail}`);
      err.status = response.status;
      throw err;
    }

    return { ok: true };
  }

  global.tgdSupabase = {
    config: TGD_SUPABASE_CONFIG,
    isConfigured,
    submitContactMessage
  };
})(window);
