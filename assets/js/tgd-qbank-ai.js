/**
 * TGD – AI-Powered Medical Explanation & Verification Engine
 * Independent service integrated into the TGD Question Bank workflow.
 * Supports multimodal (text + medical image) analysis via Gemini,
 * strict anti-hallucination citation rules, answer-key verification flags,
 * and cost-efficient single & batch processing.
 */
(function (global) {
  'use strict';

  const AI_CONFIG_KEY = 'tgd_qbank_ai_config_v1';
  const DEFAULT_MODEL = 'gemini-2.5-flash';

  function getAiConfig() {
    try {
      const saved = JSON.parse(localStorage.getItem(AI_CONFIG_KEY) || '{}');
      return {
        apiKey: saved.apiKey || '',
        model: saved.model || DEFAULT_MODEL
      };
    } catch (e) {
      return { apiKey: '', model: DEFAULT_MODEL };
    }
  }

  function saveAiConfig(cfg) {
    const current = getAiConfig();
    const next = {
      apiKey: typeof cfg.apiKey === 'string' ? cfg.apiKey.trim() : current.apiKey,
      model: cfg.model || current.model || DEFAULT_MODEL
    };
    localStorage.setItem(AI_CONFIG_KEY, JSON.stringify(next));
    return next;
  }

  function parseDataUrl(dataUrl) {
    if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) return null;
    const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!match) return null;
    return { mimeType: match[1], data: match[2] };
  }

  function questionMentionsVisual(text) {
    return /\b(ecg|ekg|x-?ray|radiograph|ct\s*scan|mri|histolog|histopatholog|biopsy|slide|microscop|image|figure|diagram|chart|photo|shown|pictured|ultrasound|fundoscop)\b|صورة|تخطيط قلب|أشعة|شريحة|موضح في الشكل/i.test(
      String(text || '')
    );
  }

  function buildMedicalExplanationPrompt(q) {
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
    const optionsList = (q.options || [])
      .map((opt, idx) => `${letters[idx] || idx + 1}) ${opt}`)
      .join('\n');
    const providedLetter = letters[q.correctIndex] || String((q.correctIndex || 0) + 1);
    const providedText = (q.options || [])[q.correctIndex] || '';
    const hasImage = Boolean(parseDataUrl(q.image));

    return `You are a board-certified medical educator and evidence-based medicine reviewer for The Good Doctors (TGD) medical student platform.
Analyze the following medical multiple-choice question${hasImage ? ' AND its attached medical image' : ''}.

STRICT SCIENTIFIC & VERIFICATION RULES:
1. Medical accuracy takes absolute priority. Verify the provided answer key against established medical evidence and current clinical guidelines.
2. NEVER silently overwrite the provided answer key. If you disagree with the provided answer key, or if the question is ambiguous/outdated or has multiple potentially correct answers, set "agreesWithAnswerKey": false and explain why in "reviewReason".
3. NEVER fabricate fictional references, fake article titles, fake DOIs, or unsupported URLs. Only cite real, established medical textbooks (e.g., Harrison's Principles of Internal Medicine, Robbins & Cotran Pathologic Basis of Disease, Katzung Basic & Clinical Pharmacology, First Aid, Nelson Pediatrics) or recognized guidelines/organizations (WHO, CDC, NICE, ACC/AHA, PubMed-indexed landmark guidelines). If you cannot provide a verified direct URL, leave "url" as "" and set "needsVerification": true.
4. IMAGE ANALYSIS:
   - If an image is attached, describe the key visual findings and integrate them into the explanation.
   - If the question depends on an image/ECG/X-ray/slide that is MISSING, unclear, or cannot be reliably interpreted, set "imageFlag": "Image Missing or Unclear" and DO NOT invent visual findings.
5. Match the language of the question (Arabic if the question is predominantly Arabic; English if English).

QUESTION METADATA:
- Subject: ${q.subjectName || q.subjectId || 'General Medicine'}
- Classification: ${q.classification || 'General'}
- Difficulty: ${q.difficulty || 'Medium'}
- Image Attached: ${hasImage ? 'YES (see attached image)' : 'NO'}

QUESTION:
${q.question}

OPTIONS:
${optionsList}

PROVIDED ANSWER KEY: ${providedLetter}) ${providedText}

Return ONLY valid JSON matching this exact schema:
{
  "correctAnswerExplanation": "Detailed medical reasoning (pathophysiology, clinical concepts, diagnostic criteria, treatment principles) explaining why the correct answer is right.",
  "optionExplanations": [
    {
      "optionIndex": 0,
      "isCorrect": false,
      "explanation": "Why this option is correct or incorrect, clarifying the misconception or clinical distinction.",
      "whenCouldBeCorrect": "Briefly explain when this distractor would be the right answer, or empty string if not applicable."
    }
  ],
  "keyLearningPoints": [
    "High-yield clinical pearl or key distinction 1",
    "High-yield clinical pearl or key distinction 2"
  ],
  "references": [
    {
      "title": "Exact textbook chapter or guideline title",
      "organizationOrAuthors": "WHO / CDC / NICE / Harrison's / specialty society",
      "year": "2024",
      "url": "https://... or empty string if exact URL cannot be verified"
    }
  ],
  "needsVerification": false,
  "imageAnalysis": {
    "imagePresent": ${hasImage},
    "findings": "Objective visual findings if an image is attached, otherwise empty string.",
    "imageFlag": ""
  },
  "verification": {
    "agreesWithAnswerKey": true,
    "suggestedAnswerIndex": null,
    "flags": [],
    "reviewReason": "",
    "currencyNote": "Brief note on guideline currency or areas of clinical uncertainty if relevant."
  }
}`;
  }

  /**
   * Generate a structured, evidence-based medical explanation for a single question.
   * Respects approved questions unless forceRegenerate is explicitly true.
   */
  async function generateExplanation(questionObj, options = {}) {
    if (!questionObj || !questionObj.question || !Array.isArray(questionObj.options) || questionObj.options.length < 2) {
      return { status: 'error', error: 'Invalid question or options.' };
    }

    if (questionObj.reviewStatus === 'approved' && !options.forceRegenerate) {
      return {
        status: 'skipped',
        reason: 'already_approved',
        aiExplanation: questionObj.aiExplanation
      };
    }

    const cfg = getAiConfig();
    const apiKey = options.apiKey || cfg.apiKey;
    const model = options.model || cfg.model || DEFAULT_MODEL;

    if (!apiKey) {
      return {
        status: 'no_api_key',
        error: 'Gemini API key is required for AI Medical Explanations. Add your key in the AI Settings bar above.'
      };
    }

    const promptText = buildMedicalExplanationPrompt(questionObj);
    const parts = [{ text: promptText }];

    const parsedImg = parseDataUrl(questionObj.image);
    if (parsedImg) {
      parts.push({
        inlineData: {
          mimeType: parsedImg.mimeType,
          data: parsedImg.data
        }
      });
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const body = {
      contents: [{ role: 'user', parts }],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: 'application/json'
      }
    };

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`Gemini API error (${res.status}): ${errText.slice(0, 180)}`);
      }

      const data = await res.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
      if (!rawText) throw new Error('Empty response from Gemini API.');

      const parsed = JSON.parse(rawText);
      const nowIso = new Date().toISOString();

      // Normalize per-option explanations to guarantee one entry per option
      const optionExplanations = questionObj.options.map((optText, idx) => {
        const found = Array.isArray(parsed.optionExplanations)
          ? parsed.optionExplanations.find(o => o.optionIndex === idx)
          : null;
        return {
          optionIndex: idx,
          optionText: optText,
          isCorrect: idx === questionObj.correctIndex,
          explanation: found?.explanation ? String(found.explanation).trim() : '',
          whenCouldBeCorrect: found?.whenCouldBeCorrect ? String(found.whenCouldBeCorrect).trim() : ''
        };
      });

      const references = Array.isArray(parsed.references)
        ? parsed.references
            .filter(r => r && r.title)
            .map(r => ({
              title: String(r.title).trim(),
              organizationOrAuthors: String(r.organizationOrAuthors || '').trim(),
              year: String(r.year || '').trim(),
              url: /^https?:\/\//i.test(String(r.url || '').trim()) ? String(r.url).trim() : ''
            }))
        : [];

      const verification = {
        agreesWithAnswerKey: parsed.verification?.agreesWithAnswerKey !== false,
        suggestedAnswerIndex:
          typeof parsed.verification?.suggestedAnswerIndex === 'number'
            ? parsed.verification.suggestedAnswerIndex
            : null,
        flags: Array.isArray(parsed.verification?.flags) ? parsed.verification.flags.map(String) : [],
        reviewReason: String(parsed.verification?.reviewReason || '').trim(),
        currencyNote: String(parsed.verification?.currencyNote || '').trim()
      };

      // Never overwrite original correctIndex; flag instead!
      const answerKeyFlag = !verification.agreesWithAnswerKey ? 'Answer Key Requires Review' : null;

      // Detect missing image if question references visual material without attached image
      let imageFlag = parsed.imageAnalysis?.imageFlag ? String(parsed.imageAnalysis.imageFlag).trim() : '';
      if (!parsedImg && questionMentionsVisual(questionObj.question) && !imageFlag) {
        imageFlag = 'Image Missing or Unclear';
      }

      const aiExplanation = {
        correctAnswerExplanation: String(parsed.correctAnswerExplanation || '').trim(),
        optionExplanations,
        keyLearningPoints: Array.isArray(parsed.keyLearningPoints)
          ? parsed.keyLearningPoints.map(p => String(p).trim()).filter(Boolean)
          : [],
        references,
        needsVerification: Boolean(parsed.needsVerification || references.length === 0),
        imageAnalysis: {
          imagePresent: Boolean(parsedImg),
          findings: String(parsed.imageAnalysis?.findings || '').trim(),
          imageFlag: imageFlag || null
        },
        verification,
        aiMeta: {
          model,
          generatedAt: nowIso,
          referenceRetrievedAt: nowIso,
          status: 'success'
        }
      };

      return {
        status: 'success',
        reviewStatus: 'pending_review',
        answerKeyFlag,
        imageFlag: imageFlag || null,
        aiExplanation
      };
    } catch (err) {
      return {
        status: 'error',
        error: err.message || 'AI explanation generation failed.'
      };
    }
  }

  /**
   * Batch-process multiple questions independently with progress callbacks,
   * skipping already-approved questions unless forceRegenerate is true.
   */
  async function batchGenerateExplanations(questions, options = {}) {
    const results = [];
    const total = questions.length;

    for (let i = 0; i < total; i++) {
      const q = questions[i];
      if (typeof options.onProgress === 'function') {
        options.onProgress({ index: i, total, status: 'generating', question: q });
      }

      const res = await generateExplanation(q, options);
      results.push({ index: i, ...res });

      if (typeof options.onProgress === 'function') {
        options.onProgress({ index: i, total, status: res.status, result: res, question: q });
      }

      // Stop batch immediately if no API key is configured
      if (res.status === 'no_api_key') {
        break;
      }
    }

    return results;
  }

  global.TGDQBankAI = {
    DEFAULT_MODEL,
    getAiConfig,
    saveAiConfig,
    questionMentionsVisual,
    generateExplanation,
    batchGenerateExplanations
  };
})(typeof window !== 'undefined' ? window : globalThis);
