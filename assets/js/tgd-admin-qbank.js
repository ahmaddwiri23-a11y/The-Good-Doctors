/**
 * TGD Admin – Intelligent Question Bank Controller
 * Powers: Editable Preview, AI Medical Explanation Generation (Single & Batch),
 * Image-Aware Question Editing, Manual Question Creation, Centralized Bank,
 * and Question Revision History.
 */
(function () {
  'use strict';

  const CLASSIFICATIONS = [
    'Clinical Reasoning',
    'Pathophysiology',
    'Diagnosis',
    'Management',
    'Pharmacology',
    'Anatomy',
    'Microbiology',
    'General'
  ];
  const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  let pendingParsedQuestions = [];
  let selectedCentralIds = new Set();
  let manualModalState = null;

  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getActiveEditorName() {
    const badge = document.getElementById('active-role-badge');
    return badge ? badge.textContent.trim() : 'Academic Reviewer';
  }

  function ensureNormalizedQuestion(q, trackId, subjectId, subjectName) {
    const opts = Array.isArray(q.options) && q.options.length >= 2 ? q.options.slice() : ['', '', '', ''];
    const cIdx = typeof q.correctIndex === 'number' && q.correctIndex >= 0 && q.correctIndex < opts.length ? q.correctIndex : 0;
    return {
      id: q.id || ('tmp-' + Date.now() + '-' + Math.floor(Math.random() * 10000)),
      centralId: q.centralId || null,
      trackId: q.trackId || trackId || 'clinical',
      subjectId: q.subjectId || subjectId || 'internal-medicine',
      subjectName: q.subjectName || subjectName || 'General Medicine',
      question: String(q.question || '').trim(),
      options: opts,
      correctIndex: cIdx,
      image: q.image || '',
      imageCaption: q.imageCaption || '',
      classification: q.classification || 'Clinical Reasoning',
      difficulty: q.difficulty || 'Medium',
      reviewStatus: q.reviewStatus || (q.aiExplanation ? 'pending_review' : 'draft'),
      answerKeyFlag: q.answerKeyFlag || null,
      imageFlag: q.imageFlag || null,
      aiStatus: q.aiStatus || 'idle', // idle | generating | done | error | skipped
      aiError: q.aiError || '',
      aiExplanation: q.aiExplanation || null,
      approvedExplanation: q.approvedExplanation || null,
      explanation: q.explanation || ''
    };
  }

  function getEditableExplanation(q) {
    if (q.approvedExplanation) return q.approvedExplanation;
    if (q.aiExplanation) return q.aiExplanation;
    return {
      correctAnswerExplanation: q.explanation || '',
      optionExplanations: q.options.map((opt, idx) => ({
        optionIndex: idx,
        optionText: opt,
        isCorrect: idx === q.correctIndex,
        explanation: '',
        whenCouldBeCorrect: ''
      })),
      keyLearningPoints: [],
      references: []
    };
  }

  // ----------------------------------------------------
  // AI ENGINE SETTINGS BAR
  // ----------------------------------------------------
  window.toggleQBankAiSettings = function () {
    const panel = document.getElementById('qbank-ai-settings-panel');
    if (!panel) return;
    panel.classList.toggle('hidden');
    if (!panel.classList.contains('hidden') && window.TGDQBankAI) {
      const cfg = window.TGDQBankAI.getAiConfig();
      const input = document.getElementById('qbank-gemini-key');
      if (input) input.value = cfg.apiKey || '';
    }
  };

  window.saveQBankAiSettings = function () {
    if (!window.TGDQBankAI) return;
    const key = (document.getElementById('qbank-gemini-key')?.value || '').trim();
    window.TGDQBankAI.saveAiConfig({ apiKey: key });
    updateQBankAiBadge();
    document.getElementById('qbank-ai-settings-panel')?.classList.add('hidden');
    window.tgdToast(key ? 'AI Medical Explanation Engine key saved.' : 'AI API key cleared.', 'success');
  };

  function updateQBankAiBadge() {
    const badge = document.getElementById('qbank-ai-status-badge');
    if (!badge || !window.TGDQBankAI) return;
    const cfg = window.TGDQBankAI.getAiConfig();
    if (cfg.apiKey) {
      badge.className = 'px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200';
      badge.textContent = `AI Engine Ready (${cfg.model})`;
    } else {
      badge.className = 'px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200';
      badge.textContent = 'AI Key Not Configured';
    }
  }

  // ----------------------------------------------------
  // INTERACTIVE EDITABLE PREVIEW LIST
  // ----------------------------------------------------
  function renderStatusBadge(q) {
    if (q.aiStatus === 'generating') {
      return `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200 animate-pulse">Generating AI Explanation...</span>`;
    }
    if (q.aiStatus === 'error') {
      return `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">AI Failed (Retry Available)</span>`;
    }
    if (q.reviewStatus === 'approved') {
      return `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">✓ Approved</span>`;
    }
    if (q.reviewStatus === 'rejected') {
      return `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-800 border border-rose-200">✕ Rejected</span>`;
    }
    if (q.aiExplanation) {
      return `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">AI Generated – Pending Review</span>`;
    }
    return `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">Draft</span>`;
  }

  window.renderQuizPreviewList = function () {
    const box = document.getElementById('quiz-parsed-preview-box');
    const list = document.getElementById('quiz-parsed-preview-list');
    const previewEl = document.getElementById('quiz-parse-preview');
    if (!box || !list) return;

    if (!pendingParsedQuestions.length) {
      box.classList.add('hidden');
      list.innerHTML = '';
      return;
    }

    box.classList.remove('hidden');
    list.innerHTML = pendingParsedQuestions.map((q, qIdx) => {
      const exp = getEditableExplanation(q);
      const isRejected = q.reviewStatus === 'rejected';
      const refs = Array.isArray(exp.references) ? exp.references : [];
      const pearls = Array.isArray(exp.keyLearningPoints) ? exp.keyLearningPoints : [];
      const optExps = q.options.map((opt, oIdx) => {
        const found = (exp.optionExplanations || []).find(o => o.optionIndex === oIdx);
        return found || { optionIndex: oIdx, explanation: '', whenCouldBeCorrect: '' };
      });

      return `
        <div class="bg-white rounded-2xl border ${isRejected ? 'border-rose-300 opacity-60' : q.answerKeyFlag ? 'border-amber-400' : 'border-slate-200'} p-4 space-y-3 shadow-sm">
          <!-- Header Row -->
          <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="px-2 py-0.5 rounded bg-[#0B1B3D] text-white font-mono text-[11px] font-bold">Q${qIdx + 1}</span>
              ${renderStatusBadge(q)}
              ${q.answerKeyFlag ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-300">⚠ ${escHtml(q.answerKeyFlag)}</span>` : ''}
              ${q.imageFlag ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300">🖼 ${escHtml(q.imageFlag)}</span>` : ''}
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              <button type="button" onclick="generateSinglePreviewAI(${qIdx}, ${q.aiExplanation ? 'true' : 'false'})" class="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold transition">
                ✨ ${q.aiExplanation ? 'Regenerate AI' : 'Generate AI Explanation'}
              </button>
              <button type="button" onclick="approvePreviewQuestion(${qIdx})" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold transition">
                ✓ Approve
              </button>
              <button type="button" onclick="rejectPreviewQuestion(${qIdx})" class="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-[11px] font-bold transition">
                Reject
              </button>
              <button type="button" onclick="removePendingQuizQuestion(${qIdx})" class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold transition">
                Remove
              </button>
            </div>
          </div>

          ${q.aiError ? `<div class="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-[11px] text-rose-800 font-semibold">AI Error: ${escHtml(q.aiError)}</div>` : ''}
          ${q.aiExplanation?.verification?.reviewReason && !q.aiExplanation.verification.agreesWithAnswerKey ? `
            <div class="p-3 rounded-xl bg-amber-50 border border-amber-300 text-[11px] text-amber-950">
              <strong>Answer Key Discrepancy Flagged (Original key preserved):</strong> ${escHtml(q.aiExplanation.verification.reviewReason)}
              ${typeof q.aiExplanation.verification.suggestedAnswerIndex === 'number' ? `<span class="ml-1 font-bold">(AI suggests option ${LETTERS[q.aiExplanation.verification.suggestedAnswerIndex] || q.aiExplanation.verification.suggestedAnswerIndex + 1})</span>` : ''}
            </div>
          ` : ''}

          <!-- Classification, Difficulty & Image Upload -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px]">
            <div>
              <label class="block font-bold text-slate-600 mb-0.5">Classification</label>
              <select onchange="updatePreviewField(${qIdx}, 'classification', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-medium">
                ${CLASSIFICATIONS.map(c => `<option value="${c}" ${q.classification === c ? 'selected' : ''}>${c}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block font-bold text-slate-600 mb-0.5">Difficulty</label>
              <select onchange="updatePreviewField(${qIdx}, 'difficulty', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-medium">
                ${DIFFICULTIES.map(d => `<option value="${d}" ${q.difficulty === d ? 'selected' : ''}>${d}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block font-bold text-slate-600 mb-0.5">Medical Image (ECG/X-ray/Slide)</label>
              <input type="file" accept="image/*" onchange="uploadPreviewQuestionImage(${qIdx}, event)" class="w-full text-[10px] text-slate-600 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:bg-slate-200 file:font-bold cursor-pointer" />
            </div>
          </div>

          ${q.image ? `
            <div class="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <img src="${q.image}" alt="Question Image" class="w-24 h-20 object-cover rounded-lg border border-slate-300 bg-white" />
              <div class="flex-1 text-[11px]">
                <div class="font-bold text-slate-700">Attached Medical Image</div>
                ${q.aiExplanation?.imageAnalysis?.findings ? `<p class="text-slate-600 mt-0.5"><strong>AI Findings:</strong> ${escHtml(q.aiExplanation.imageAnalysis.findings)}</p>` : ''}
                <button type="button" onclick="clearPreviewQuestionImage(${qIdx})" class="text-rose-600 font-bold hover:underline mt-1">Remove Image</button>
              </div>
            </div>
          ` : ''}

          <!-- Editable Question Stem -->
          <div>
            <label class="block text-[11px] font-bold text-slate-600 mb-1">Question Text (Editable)</label>
            <textarea rows="2" onchange="updatePreviewField(${qIdx}, 'question', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-[#0B1B3D] outline-none focus:border-[#0B1B3D]">${escHtml(q.question)}</textarea>
          </div>

          <!-- Editable Answer Options + Correct Answer Selector + Per-Option Explanation -->
          <div class="space-y-2">
            <label class="block text-[11px] font-bold text-slate-600">Answer Options &amp; Individual Explanations (Click radio to set Correct Answer)</label>
            ${q.options.map((opt, oIdx) => {
              const isCorr = q.correctIndex === oIdx;
              const oExp = optExps[oIdx];
              return `
                <div class="p-2.5 rounded-xl border ${isCorr ? 'bg-emerald-50/70 border-emerald-400' : 'bg-slate-50 border-slate-200'} space-y-1.5">
                  <div class="flex items-center gap-2">
                    <input type="radio" name="preview-correct-${qIdx}" ${isCorr ? 'checked' : ''} onchange="setPendingQuizAnswer(${qIdx}, ${oIdx})" class="w-4 h-4 accent-emerald-600 cursor-pointer shrink-0" title="Mark as Correct Answer" />
                    <span class="font-mono font-bold text-xs text-slate-700 w-5 shrink-0">${LETTERS[oIdx] || oIdx + 1})</span>
                    <input type="text" value="${escHtml(opt)}" onchange="updatePreviewOptionText(${qIdx}, ${oIdx}, this.value)" class="flex-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-xs font-medium outline-none" />
                    ${isCorr ? '<span class="text-[10px] font-bold text-emerald-700 shrink-0">Correct ✓</span>' : ''}
                  </div>
                  <input type="text" value="${escHtml(oExp.explanation || '')}" placeholder="Why option ${LETTERS[oIdx]} is ${isCorr ? 'correct' : 'incorrect'} (editable independently)..." onchange="updatePreviewOptionExplanation(${qIdx}, ${oIdx}, this.value)" class="w-full px-2.5 py-1 rounded-lg border border-slate-200 bg-white/90 text-[11px] text-slate-600 outline-none" />
                </div>
              `;
            }).join('')}
          </div>

          <!-- Editable Correct Answer Explanation, Key Learning Points & References -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Correct Answer Medical Reasoning</label>
              <textarea rows="3" onchange="updatePreviewMainExplanation(${qIdx}, this.value)" placeholder="Pathophysiology, clinical reasoning, diagnostic criteria..." class="w-full px-3 py-2 rounded-xl border border-slate-300 text-[11px] text-slate-700 outline-none">${escHtml(exp.correctAnswerExplanation || '')}</textarea>
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">Key Learning Points / Clinical Pearls (one per line)</label>
              <textarea rows="3" onchange="updatePreviewPearls(${qIdx}, this.value)" placeholder="High-yield pearl 1&#10;High-yield pearl 2" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-[11px] text-slate-700 outline-none">${escHtml(pearls.join('\n'))}</textarea>
            </div>
          </div>

          ${refs.length > 0 || q.aiExplanation?.needsVerification ? `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] space-y-1">
              <div class="font-bold text-[#0B1B3D] flex items-center justify-between">
                <span>Scientific References (${refs.length})</span>
                ${q.aiExplanation?.aiMeta ? `<span class="font-mono text-[10px] text-slate-400">${escHtml(q.aiExplanation.aiMeta.model)} • ${q.aiExplanation.aiMeta.generatedAt.slice(0, 10)}</span>` : ''}
              </div>
              ${refs.map(r => `
                <div class="text-slate-600">
                  • <strong>${escHtml(r.title)}</strong>${r.organizationOrAuthors ? ` — ${escHtml(r.organizationOrAuthors)}` : ''}${r.year ? ` (${escHtml(r.year)})` : ''}
                  ${r.url ? ` <a href="${escHtml(r.url)}" target="_blank" rel="noopener noreferrer" class="text-teal-700 font-bold hover:underline">Link ↗</a>` : ''}
                </div>
              `).join('')}
              ${q.aiExplanation?.needsVerification ? `<div class="text-amber-700 font-semibold mt-1">⚠ Some citations could not be directly verified with URLs — reviewer verification recommended.</div>` : ''}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');

    if (previewEl) {
      const approvedCount = pendingParsedQuestions.filter(q => q.reviewStatus === 'approved').length;
      const activeCount = pendingParsedQuestions.filter(q => q.reviewStatus !== 'rejected').length;
      previewEl.innerHTML = `<span class="text-emerald-700 font-bold">✓ ${activeCount} question(s) ready (${approvedCount} approved). Edit, generate AI explanations, approve, and click Publish.</span>`;
    }
  };

  // Preview Mutation Helpers
  window.updatePreviewField = function (qIdx, field, val) {
    if (!pendingParsedQuestions[qIdx]) return;
    pendingParsedQuestions[qIdx][field] = val;
  };

  window.updatePreviewOptionText = function (qIdx, oIdx, val) {
    const q = pendingParsedQuestions[qIdx];
    if (!q || !q.options[oIdx] === undefined) return;
    q.options[oIdx] = val;
  };

  window.setPendingQuizAnswer = function (qIdx, oIdx) {
    const q = pendingParsedQuestions[qIdx];
    if (!q) return;
    q.correctIndex = oIdx;
    q.answerKeyFlag = null;
    window.renderQuizPreviewList();
  };

  function ensureEditableTarget(q) {
    if (!q.approvedExplanation && !q.aiExplanation) {
      q.aiExplanation = getEditableExplanation(q);
    }
    return q.approvedExplanation || q.aiExplanation;
  }

  window.updatePreviewMainExplanation = function (qIdx, val) {
    const q = pendingParsedQuestions[qIdx];
    if (!q) return;
    const target = ensureEditableTarget(q);
    target.correctAnswerExplanation = val.trim();
    q.explanation = val.trim();
  };

  window.updatePreviewOptionExplanation = function (qIdx, oIdx, val) {
    const q = pendingParsedQuestions[qIdx];
    if (!q) return;
    const target = ensureEditableTarget(q);
    if (!Array.isArray(target.optionExplanations)) target.optionExplanations = [];
    let entry = target.optionExplanations.find(o => o.optionIndex === oIdx);
    if (!entry) {
      entry = { optionIndex: oIdx, optionText: q.options[oIdx], isCorrect: oIdx === q.correctIndex, explanation: '', whenCouldBeCorrect: '' };
      target.optionExplanations.push(entry);
    }
    entry.explanation = val.trim();
  };

  window.updatePreviewPearls = function (qIdx, val) {
    const q = pendingParsedQuestions[qIdx];
    if (!q) return;
    const target = ensureEditableTarget(q);
    target.keyLearningPoints = val.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  };

  window.uploadPreviewQuestionImage = function (qIdx, event) {
    const file = event.target.files?.[0];
    const q = pendingParsedQuestions[qIdx];
    if (!file || !q) return;
    const reader = new FileReader();
    reader.onload = function (evt) {
      q.image = evt.target.result;
      q.imageFlag = null;
      window.renderQuizPreviewList();
      window.tgdToast('Medical image attached to Q' + (qIdx + 1), 'success');
    };
    reader.readAsDataURL(file);
  };

  window.clearPreviewQuestionImage = function (qIdx) {
    if (!pendingParsedQuestions[qIdx]) return;
    pendingParsedQuestions[qIdx].image = '';
    window.renderQuizPreviewList();
  };

  window.approvePreviewQuestion = function (qIdx) {
    const q = pendingParsedQuestions[qIdx];
    if (!q) return;
    const source = q.approvedExplanation || q.aiExplanation || getEditableExplanation(q);
    q.approvedExplanation = {
      correctAnswerExplanation: source.correctAnswerExplanation || q.explanation || '',
      optionExplanations: JSON.parse(JSON.stringify(source.optionExplanations || [])),
      keyLearningPoints: (source.keyLearningPoints || []).slice(),
      references: JSON.parse(JSON.stringify(source.references || [])),
      approvedBy: getActiveEditorName(),
      approvedAt: new Date().toISOString()
    };
    q.explanation = q.approvedExplanation.correctAnswerExplanation;
    q.reviewStatus = 'approved';
    window.renderQuizPreviewList();
    window.tgdToast(`Q${qIdx + 1} approved with explanation!`, 'success');
  };

  window.approveAllPreviewQuestions = function () {
    pendingParsedQuestions.forEach((q, idx) => {
      if (q.reviewStatus !== 'rejected') {
        window.approvePreviewQuestion(idx);
      }
    });
  };

  window.rejectPreviewQuestion = function (qIdx) {
    if (!pendingParsedQuestions[qIdx]) return;
    pendingParsedQuestions[qIdx].reviewStatus = 'rejected';
    window.renderQuizPreviewList();
  };

  window.removePendingQuizQuestion = function (qIdx) {
    pendingParsedQuestions.splice(qIdx, 1);
    window.renderQuizPreviewList();
  };

  // Single & Batch AI Generation
  window.generateSinglePreviewAI = async function (qIdx, forceRegenerate) {
    const q = pendingParsedQuestions[qIdx];
    if (!q || !window.TGDQBankAI) return;

    q.aiStatus = 'generating';
    q.aiError = '';
    window.renderQuizPreviewList();

    const res = await window.TGDQBankAI.generateExplanation(q, { forceRegenerate: Boolean(forceRegenerate) });
    if (res.status === 'success') {
      q.aiExplanation = res.aiExplanation;
      q.reviewStatus = 'pending_review';
      q.answerKeyFlag = res.answerKeyFlag;
      q.imageFlag = res.imageFlag;
      q.explanation = res.aiExplanation.correctAnswerExplanation;
      q.aiStatus = 'done';
      window.tgdToast(`AI explanation generated for Q${qIdx + 1} (Pending Review).`, 'success');
    } else if (res.status === 'skipped') {
      q.aiStatus = 'skipped';
      window.tgdToast(`Q${qIdx + 1} is already approved. Click Regenerate AI to override.`, 'info');
    } else {
      q.aiStatus = 'error';
      q.aiError = res.error || 'Failed to generate explanation.';
      window.tgdToast(q.aiError, 'error');
    }
    window.renderQuizPreviewList();
  };

  window.batchGeneratePreviewAI = async function () {
    if (!pendingParsedQuestions.length || !window.TGDQBankAI) return;
    const active = pendingParsedQuestions.filter(q => q.reviewStatus !== 'rejected');
    if (!active.length) return;

    const btn = document.getElementById('btn-batch-ai-explain');
    if (btn) {
      btn.disabled = true;
      btn.textContent = '✨ Generating Batch...';
    }

    await window.TGDQBankAI.batchGenerateExplanations(active, {
      forceRegenerate: false,
      onProgress: ({ status, result, question }) => {
        if (status === 'generating') {
          question.aiStatus = 'generating';
          question.aiError = '';
        } else if (status === 'success' && result) {
          question.aiExplanation = result.aiExplanation;
          question.reviewStatus = 'pending_review';
          question.answerKeyFlag = result.answerKeyFlag;
          question.imageFlag = result.imageFlag;
          question.explanation = result.aiExplanation.correctAnswerExplanation;
          question.aiStatus = 'done';
        } else if (status === 'skipped') {
          question.aiStatus = 'skipped';
        } else if (result) {
          question.aiStatus = 'error';
          question.aiError = result.error || 'Generation failed.';
          if (status === 'no_api_key') {
            window.tgdToast(question.aiError, 'error');
          }
        }
        window.renderQuizPreviewList();
      }
    });

    if (btn) {
      btn.disabled = false;
      btn.textContent = '✨ Generate AI Explanations (All)';
    }
    window.tgdToast('Batch AI medical explanation processing finished.', 'info');
  };

  // Expose setters for admin.html file upload & submit handlers
  window.TGDAdminQBank = {
    init() {
      updateQBankAiBadge();
      renderCentralQuestionBank();
      populateManualSubjects();
    },
    setPendingQuestions(rawQuestions, trackId, subjectId, subjectName) {
      pendingParsedQuestions = (rawQuestions || []).map(q =>
        ensureNormalizedQuestion(q, trackId, subjectId, subjectName)
      );
      window.renderQuizPreviewList();
    },
    getPublishableQuestions() {
      const editor = getActiveEditorName();
      const valid = pendingParsedQuestions.filter(q => q.reviewStatus !== 'rejected' && q.question.trim() && q.options.length >= 2);
      return valid.map(q => {
        const saved = window.tgdStore.saveCentralQuestion(q, editor);
        return {
          id: saved.id,
          centralQuestionId: saved.id,
          questionVersion: saved.version,
          question: saved.question,
          options: saved.options.slice(),
          correctIndex: saved.correctIndex,
          image: saved.image || '',
          classification: saved.classification,
          difficulty: saved.difficulty,
          reviewStatus: saved.reviewStatus,
          answerKeyFlag: saved.answerKeyFlag,
          imageFlag: saved.imageFlag,
          approvedExplanation: saved.approvedExplanation,
          aiExplanation: saved.aiExplanation,
          explanation: saved.explanation
        };
      });
    },
    clearPending() {
      pendingParsedQuestions = [];
      window.renderQuizPreviewList();
    },
    renderCentralQuestionBank
  };

  // ----------------------------------------------------
  // MANUAL QUESTION CREATION & EDITING MODAL
  // ----------------------------------------------------
  window.populateManualSubjects = function () {
    const trackEl = document.getElementById('mq-track');
    const subEl = document.getElementById('mq-subject');
    if (!trackEl || !subEl || !window.tgdStore) return;
    const yearObj = window.tgdStore.getYearById(trackEl.value);
    if (!yearObj) return;
    subEl.innerHTML = yearObj.subjects.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  };

  window.openManualQuestionModal = function (centralId) {
    const modal = document.getElementById('modal-manual-question');
    if (!modal) return;
    document.getElementById('form-manual-question')?.reset();
    populateManualSubjects();

    if (centralId && window.tgdStore) {
      const existing = window.tgdStore.getCentralQuestionById(centralId);
      if (existing) {
        manualModalState = JSON.parse(JSON.stringify(existing));
        document.getElementById('mq-modal-title').textContent = `Edit Question (v${existing.version})`;
        document.getElementById('mq-track').value = existing.trackId || 'clinical';
        populateManualSubjects();
        document.getElementById('mq-subject').value = existing.subjectId || '';
        document.getElementById('mq-classification').value = existing.classification || 'Clinical Reasoning';
        document.getElementById('mq-difficulty').value = existing.difficulty || 'Medium';
        document.getElementById('mq-question').value = existing.question || '';
        ['A', 'B', 'C', 'D'].forEach((l, idx) => {
          const inp = document.getElementById(`mq-opt-${idx}`);
          if (inp) inp.value = existing.options?.[idx] || '';
        });
        document.getElementById('mq-correct').value = String(existing.correctIndex || 0);
        const exp = getEditableExplanation(existing);
        document.getElementById('mq-explanation').value = exp.correctAnswerExplanation || '';
        document.getElementById('mq-pearls').value = (exp.keyLearningPoints || []).join('\n');
        renderManualModalImage();
        renderManualAiStatus();
        modal.classList.remove('hidden');
        return;
      }
    }

    manualModalState = ensureNormalizedQuestion({ options: ['', '', '', ''] }, 'clinical', 'internal-medicine', 'Internal Medicine');
    document.getElementById('mq-modal-title').textContent = 'Create Medical Question Manually';
    renderManualModalImage();
    renderManualAiStatus();
    modal.classList.remove('hidden');
  };

  window.closeManualQuestionModal = function () {
    document.getElementById('modal-manual-question')?.classList.add('hidden');
  };

  function renderManualModalImage() {
    const wrap = document.getElementById('mq-image-preview-wrap');
    const img = document.getElementById('mq-image-preview');
    if (!wrap || !img) return;
    if (manualModalState?.image) {
      img.src = manualModalState.image;
      wrap.classList.remove('hidden');
    } else {
      wrap.classList.add('hidden');
    }
  }

  function renderManualAiStatus() {
    const box = document.getElementById('mq-ai-status-box');
    if (!box) return;
    if (!manualModalState?.aiExplanation) {
      box.classList.add('hidden');
      box.innerHTML = '';
      return;
    }
    const ai = manualModalState.aiExplanation;
    const refs = ai.references || [];
    box.classList.remove('hidden');
    box.innerHTML = `
      <div class="flex items-center justify-between">
        <span class="font-bold text-indigo-800">✨ AI Explanation Generated (${escHtml(ai.aiMeta?.model || 'Gemini')}) – Pending Review</span>
        ${manualModalState.answerKeyFlag ? `<span class="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-bold text-[10px]">⚠ ${escHtml(manualModalState.answerKeyFlag)}</span>` : ''}
      </div>
      ${ai.verification?.reviewReason && !ai.verification.agreesWithAnswerKey ? `<p class="text-amber-800 mt-1"><strong>Review Note:</strong> ${escHtml(ai.verification.reviewReason)}</p>` : ''}
      ${refs.length ? `<div class="mt-1 text-slate-600"><strong>References:</strong> ${refs.map(r => escHtml(r.title)).join(' • ')}</div>` : ''}
    `;
  }

  window.handleManualImageUpload = function (e) {
    const file = e.target.files?.[0];
    if (!file || !manualModalState) return;
    const reader = new FileReader();
    reader.onload = function (evt) {
      manualModalState.image = evt.target.result;
      renderManualModalImage();
    };
    reader.readAsDataURL(file);
  };

  window.clearManualImage = function () {
    if (!manualModalState) return;
    manualModalState.image = '';
    const inp = document.getElementById('mq-image-file');
    if (inp) inp.value = '';
    renderManualModalImage();
  };

  window.generateManualQuestionAI = async function () {
    if (!manualModalState || !window.TGDQBankAI) return;
    const qText = document.getElementById('mq-question').value.trim();
    const opts = [0, 1, 2, 3].map(i => (document.getElementById(`mq-opt-${i}`)?.value || '').trim()).filter(Boolean);
    if (!qText || opts.length < 2) {
      window.tgdToast('Enter the question and at least 2 options first.', 'error');
      return;
    }
    const subEl = document.getElementById('mq-subject');
    manualModalState.question = qText;
    manualModalState.options = opts;
    manualModalState.correctIndex = parseInt(document.getElementById('mq-correct').value, 10) || 0;
    manualModalState.subjectId = subEl.value;
    manualModalState.subjectName = subEl.options[subEl.selectedIndex]?.text || subEl.value;
    manualModalState.classification = document.getElementById('mq-classification').value;
    manualModalState.difficulty = document.getElementById('mq-difficulty').value;

    const btn = document.getElementById('btn-mq-generate-ai');
    if (btn) {
      btn.disabled = true;
      btn.textContent = '✨ Analyzing Medical Evidence...';
    }

    const res = await window.TGDQBankAI.generateExplanation(manualModalState, { forceRegenerate: true });
    if (btn) {
      btn.disabled = false;
      btn.textContent = '✨ Generate AI Medical Explanation';
    }

    if (res.status === 'success') {
      manualModalState.aiExplanation = res.aiExplanation;
      manualModalState.reviewStatus = 'pending_review';
      manualModalState.answerKeyFlag = res.answerKeyFlag;
      manualModalState.imageFlag = res.imageFlag;
      document.getElementById('mq-explanation').value = res.aiExplanation.correctAnswerExplanation || '';
      document.getElementById('mq-pearls').value = (res.aiExplanation.keyLearningPoints || []).join('\n');
      renderManualAiStatus();
      window.tgdToast('AI explanation & references generated! Review and save.', 'success');
    } else {
      window.tgdToast(res.error || 'Failed to generate AI explanation.', 'error');
    }
  };

  window.submitManualQuestionForm = function (e, approveImmediately) {
    if (e) e.preventDefault();
    if (!manualModalState || !window.tgdStore) return;
    const qText = document.getElementById('mq-question').value.trim();
    const opts = [0, 1, 2, 3].map(i => (document.getElementById(`mq-opt-${i}`)?.value || '').trim()).filter(Boolean);
    if (!qText || opts.length < 2) {
      window.tgdToast('Question text and at least 2 options are required.', 'error');
      return;
    }

    const subEl = document.getElementById('mq-subject');
    const mainExp = document.getElementById('mq-explanation').value.trim();
    const pearls = document.getElementById('mq-pearls').value.split(/\r?\n/).map(s => s.trim()).filter(Boolean);

    manualModalState.trackId = document.getElementById('mq-track').value;
    manualModalState.subjectId = subEl.value;
    manualModalState.subjectName = subEl.options[subEl.selectedIndex]?.text || subEl.value;
    manualModalState.classification = document.getElementById('mq-classification').value;
    manualModalState.difficulty = document.getElementById('mq-difficulty').value;
    manualModalState.question = qText;
    manualModalState.options = opts;
    manualModalState.correctIndex = Math.min(parseInt(document.getElementById('mq-correct').value, 10) || 0, opts.length - 1);
    manualModalState.explanation = mainExp;

    if (approveImmediately) {
      const base = manualModalState.aiExplanation || getEditableExplanation(manualModalState);
      manualModalState.approvedExplanation = {
        correctAnswerExplanation: mainExp,
        optionExplanations: base.optionExplanations || [],
        keyLearningPoints: pearls,
        references: base.references || [],
        approvedBy: getActiveEditorName(),
        approvedAt: new Date().toISOString()
      };
      manualModalState.reviewStatus = 'approved';
    }

    const saved = window.tgdStore.saveCentralQuestion(manualModalState, getActiveEditorName());
    window.closeManualQuestionModal();
    renderCentralQuestionBank();
    window.tgdToast(`Question saved to Central Bank (v${saved.version})!`, 'success');
  };

  // ----------------------------------------------------
  // CENTRALIZED QUESTION BANK & VERSION HISTORY
  // ----------------------------------------------------
  function renderCentralQuestionBank() {
    const container = document.getElementById('admin-central-qbank-list');
    const countEl = document.getElementById('central-qbank-count');
    if (!container || !window.tgdStore) return;

    const filterStatus = document.getElementById('central-qbank-status-filter')?.value || 'all';
    const all = window.tgdStore.getCentralQuestions();
    if (countEl) countEl.textContent = all.length;

    const filtered = all.filter(q => {
      if (filterStatus === 'all') return true;
      if (filterStatus === 'flagged') return Boolean(q.answerKeyFlag || q.imageFlag);
      return q.reviewStatus === filterStatus;
    });

    if (!filtered.length) {
      container.innerHTML = `<div class="p-6 text-center text-xs text-slate-400">No questions match this filter in the Central Question Bank.</div>`;
      return;
    }

    container.innerHTML = filtered.map(q => `
      <div class="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 transition">
        <div class="flex items-start gap-3 min-w-0">
          <input type="checkbox" ${selectedCentralIds.has(q.id) ? 'checked' : ''} onchange="toggleSelectCentralQuestion('${q.id}', this.checked)" class="mt-1 w-4 h-4 accent-teal-600 cursor-pointer shrink-0" />
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-1.5 mb-1">
              <span class="px-1.5 py-0.5 rounded bg-slate-200 text-slate-800 font-mono text-[10px] font-bold">v${q.version || 1}</span>
              <span class="text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded">${escHtml(q.subjectName)}</span>
              <span class="text-[10px] font-semibold text-slate-500">${escHtml(q.classification)} • ${escHtml(q.difficulty)}</span>
              ${renderStatusBadge(q)}
              ${q.answerKeyFlag ? `<span class="px-1.5 py-0.5 rounded bg-rose-100 text-rose-800 text-[10px] font-bold">⚠ Key Review</span>` : ''}
            </div>
            <div class="text-xs font-bold text-[#0B1B3D] line-clamp-2">${escHtml(q.question)}</div>
          </div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button onclick="openQuestionHistoryModal('${q.id}')" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-bold text-slate-700">History (${(q.revisions || []).length})</button>
          <button onclick="openManualQuestionModal('${q.id}')" class="px-2.5 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-[11px] font-bold text-indigo-700">Edit</button>
          <button onclick="deleteCentralQuestionItem('${q.id}')" class="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-[11px] font-bold text-rose-700">Delete</button>
        </div>
      </div>
    `).join('');
  }

  window.renderCentralQuestionBank = renderCentralQuestionBank;

  window.toggleSelectCentralQuestion = function (id, checked) {
    if (checked) selectedCentralIds.add(id);
    else selectedCentralIds.delete(id);
    const btn = document.getElementById('btn-generate-quiz-from-bank');
    if (btn) btn.textContent = `Generate Quiz from Selected (${selectedCentralIds.size})`;
  };

  window.generateQuizFromSelectedBank = function () {
    if (selectedCentralIds.size === 0) {
      window.tgdToast('Select at least one question from the Central Bank first.', 'error');
      return;
    }
    const all = window.tgdStore.getCentralQuestions();
    const chosen = all.filter(q => selectedCentralIds.has(q.id));
    const title = prompt('Enter title for the new Quiz:', `TGD Practice Quiz (${chosen[0].subjectName})`);
    if (!title || !title.trim()) return;

    const displayMode = document.getElementById('quiz-display-mode')?.value || 'immediate';
    window.tgdStore.addQuiz({
      title: title.trim(),
      academicYearId: chosen[0].trackId || 'clinical',
      subjectId: chosen[0].subjectId || 'internal-medicine',
      subjectName: chosen[0].subjectName || 'General Medicine',
      fileName: 'Central Question Bank',
      displayMode,
      questions: chosen.map(q => ({
        id: q.id,
        centralQuestionId: q.id,
        questionVersion: q.version,
        question: q.question,
        options: q.options.slice(),
        correctIndex: q.correctIndex,
        image: q.image || '',
        classification: q.classification,
        difficulty: q.difficulty,
        reviewStatus: q.reviewStatus,
        approvedExplanation: q.approvedExplanation,
        aiExplanation: q.aiExplanation,
        explanation: q.explanation
      }))
    });

    selectedCentralIds.clear();
    const btn = document.getElementById('btn-generate-quiz-from-bank');
    if (btn) btn.textContent = 'Generate Quiz from Selected (0)';
    renderCentralQuestionBank();
    if (typeof window.renderQuizzesTable === 'function') window.renderQuizzesTable();
    window.tgdToast(`Quiz "${title.trim()}" published with ${chosen.length} versioned questions!`, 'success');
  };

  window.deleteCentralQuestionItem = function (id) {
    if (confirm('Delete this question from the Central Question Bank? (Previous quiz attempts remain preserved.)')) {
      window.tgdStore.deleteCentralQuestion(id);
      selectedCentralIds.delete(id);
      renderCentralQuestionBank();
      window.tgdToast('Question removed from Central Bank.', 'info');
    }
  };

  window.openQuestionHistoryModal = function (id) {
    const modal = document.getElementById('modal-question-history');
    const body = document.getElementById('question-history-body');
    const q = window.tgdStore.getCentralQuestionById(id);
    if (!modal || !body || !q) return;

    const revs = (q.revisions || []).slice().reverse();
    body.innerHTML = revs.map(r => `
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
        <div class="flex items-center justify-between">
          <span class="font-mono font-bold text-[#0B1B3D]">Version ${r.version}</span>
          <span class="text-[11px] text-slate-500">${escHtml(r.editor || 'Reviewer')} • ${escHtml((r.savedAt || '').replace('T', ' ').slice(0, 16))}</span>
        </div>
        <div class="font-bold text-slate-800">${escHtml(r.question)}</div>
        <div class="text-[11px] text-slate-600">Correct Option: <strong>${LETTERS[r.correctIndex] || r.correctIndex + 1}) ${escHtml(r.options?.[r.correctIndex] || '')}</strong> • Status: <strong>${escHtml(r.reviewStatus)}</strong></div>
        ${r.explanation ? `<div class="text-[11px] text-teal-800 bg-teal-50 p-2 rounded-lg">${escHtml(r.explanation)}</div>` : ''}
      </div>
    `).join('');
    modal.classList.remove('hidden');
  };

  window.closeQuestionHistoryModal = function () {
    document.getElementById('modal-question-history')?.classList.add('hidden');
  };
})();
