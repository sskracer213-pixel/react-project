import React, { useState, useRef, useEffect } from 'react';
import {
  ImagePlus,
  Camera,
  Video,
  Mic,
  Square,
  AlertTriangle,
  ScanSearch,
  CheckCircle2,
  Stethoscope,
  Sparkles,
} from 'lucide-react';
import { CROP_CATEGORIES } from '../data/crops';
import { SAMPLE_PROMPTS, analyzeCropProblem } from '../data/demoAnalysis';

export default function CropAnalysis({
  t,
  analyses,
  onSaveAnalysis,
  apiConfig,
}) {
  const [selectedCrop, setSelectedCrop] = useState(CROP_CATEGORIES[0].nameEn);
  const [activeMethod, setActiveMethod] = useState('image'); // 'image' | 'camera' | 'video' | 'voice'
  const [description, setDescription] = useState('');

  // Media previews
  const [imagePreview, setImagePreview] = useState('');
  const [videoPreview, setVideoPreview] = useState('');
  const [audioPreview, setAudioPreview] = useState('');

  // Camera state
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  // Voice recording state
  const [recording, setRecording] = useState(false);
  const [micError, setMicError] = useState('');
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const micStreamRef = useRef(null);

  // Result state
  const [currentResult, setCurrentResult] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  const stopMicrophone = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((track) => track.stop());
      micStreamRef.current = null;
    }
    setRecording(false);
  };

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
      if (micStreamRef.current) {
        micStreamRef.current.getTracks().forEach((track) => track.stop());
        micStreamRef.current = null;
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(String(reader.result || ''));
    };
    reader.readAsDataURL(file);
  };

  const handleVideoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setVideoPreview(url);
  };

  const startCamera = async () => {
    setCameraError('');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError(
        'Camera API is not supported in this browser. Please use the Image Upload or Text fallback below.'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      streamRef.current = stream;
      setCameraActive(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 50);
    } catch (err) {
      setCameraError(
        `Camera permission denied or device unavailable (${err.name}). Please switch to Image Upload or Text fallback below.`
      );
      setCameraActive(false);
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;
    const videoEl = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = videoEl.videoWidth || 640;
    canvas.height = videoEl.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/png');
      setImagePreview(dataUrl);
      stopCamera();
    }
  };

  const startVoiceRecording = async () => {
    setMicError('');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      setMicError(
        'Microphone recording is not supported in this browser. Please use the Text Description fallback below.'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;
      audioChunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) {
          audioChunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setAudioPreview(url);
        if (micStreamRef.current) {
          micStreamRef.current.getTracks().forEach((track) => track.stop());
          micStreamRef.current = null;
        }
      };

      recorder.start();
      setRecording(true);
    } catch (err) {
      setMicError(
        `Microphone permission denied or unavailable (${err.name}). Please type your crop problem in the Text Description box below.`
      );
      setRecording(false);
    }
  };

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setAnalyzing(true);
    const hasMedia = Boolean(imagePreview || videoPreview || audioPreview);
    const res = await analyzeCropProblem({
      crop: selectedCrop,
      description,
      mediaType: activeMethod,
      hasMedia,
      apiConfig,
    });

    const record = {
      ...res,
      imageSnapshot: imagePreview || '',
      descriptionText: description.trim(),
    };
    setCurrentResult(record);
    onSaveAnalysis(record);
    setAnalyzing(false);
  };

  const methodTabs = [
    { id: 'image', label: t.analysis.tabUploadImage, icon: ImagePlus },
    { id: 'camera', label: t.analysis.tabCamera, icon: Camera },
    { id: 'video', label: t.analysis.tabVideo, icon: Video },
    { id: 'voice', label: t.analysis.tabVoice, icon: Mic },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          {t.analysis.title}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {t.analysis.subtitle}
        </p>
      </div>

      {/* Illustrative Demo Notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-4 text-sm text-amber-950 dark:text-amber-200">
        <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
        <div>
          <p className="font-bold">{t.analysis.aiDisclaimerTitle}</p>
          <p className="mt-1 text-xs leading-relaxed opacity-90">
            {t.analysis.aiDisclaimerBody}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: 4-Method Input Form */}
        <form
          onSubmit={handleAnalyze}
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-5"
        >
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              {t.analysis.selectCrop}
            </label>
            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white"
            >
              {CROP_CATEGORIES.map((c) => (
                <option key={c.id} value={c.nameEn}>
                  {c.nameEn}
                </option>
              ))}
            </select>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              {t.analysis.inputMethodTitle}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {methodTabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeMethod === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      if (tab.id !== 'camera') stopCamera();
                      setActiveMethod(tab.id);
                    }}
                    className={`flex flex-col items-center gap-1.5 rounded-xl border p-3 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="text-center leading-tight">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Method 1: Upload Image */}
          {activeMethod === 'image' && (
            <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 p-4 space-y-3">
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {t.analysis.uploadImageHint}
              </p>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="block w-full text-xs text-slate-600 dark:text-slate-300 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-600 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-emerald-700 cursor-pointer"
              />
              {imagePreview && (
                <img
                  src={imagePreview}
                  alt="Uploaded crop preview"
                  className="max-h-48 w-full rounded-xl object-contain bg-slate-900/5 border border-slate-200 dark:border-slate-700"
                />
              )}
            </div>
          )}

          {/* Method 2: Live Camera */}
          {activeMethod === 'camera' && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 p-4 space-y-3">
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {t.analysis.cameraHint}
              </p>

              <div className="flex flex-wrap gap-2">
                {!cameraActive ? (
                  <button
                    type="button"
                    onClick={startCamera}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer"
                  >
                    <Camera className="h-4 w-4" />
                    {t.analysis.startCamera}
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={capturePhoto}
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer"
                    >
                      <Camera className="h-4 w-4" />
                      {t.analysis.capturePhoto}
                    </button>
                    <button
                      type="button"
                      onClick={stopCamera}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-600 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      <Square className="h-3.5 w-3.5" />
                      {t.analysis.stopCamera}
                    </button>
                  </>
                )}
              </div>

              {cameraError && (
                <div className="rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 p-3 text-xs text-red-800 dark:text-red-300 space-y-2">
                  <p className="font-semibold">{cameraError}</p>
                  <button
                    type="button"
                    onClick={() => setActiveMethod('image')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700 cursor-pointer"
                  >
                    <ImagePlus className="h-3.5 w-3.5" />
                    {t.analysis.useImageFallback}
                  </button>
                </div>
              )}

              {cameraActive && (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full max-h-56 rounded-xl bg-black object-cover"
                />
              )}

              {imagePreview && !cameraActive && (
                <img
                  src={imagePreview}
                  alt="Captured crop photo"
                  className="max-h-48 w-full rounded-xl object-contain border border-slate-200 dark:border-slate-700"
                />
              )}
            </div>
          )}

          {/* Method 3: Upload Video */}
          {activeMethod === 'video' && (
            <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 p-4 space-y-3">
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {t.analysis.videoHint}
              </p>
              <input
                type="file"
                accept="video/*"
                onChange={handleVideoUpload}
                className="block w-full text-xs text-slate-600 dark:text-slate-300 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-600 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-emerald-700 cursor-pointer"
              />
              {videoPreview && (
                <video
                  src={videoPreview}
                  controls
                  className="max-h-52 w-full rounded-xl bg-black"
                />
              )}
            </div>
          )}

          {/* Method 4: Voice Recording */}
          {activeMethod === 'voice' && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 p-4 space-y-3">
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {t.analysis.voiceHint}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {!recording ? (
                  <button
                    type="button"
                    onClick={startVoiceRecording}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer"
                  >
                    <Mic className="h-4 w-4" />
                    {t.analysis.startRecording}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={stopMicrophone}
                    className="inline-flex items-center gap-2 rounded-xl bg-red-600 hover:bg-red-700 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer"
                  >
                    <Square className="h-3.5 w-3.5" />
                    {t.analysis.stopRecording}
                  </button>
                )}
                {recording && (
                  <span className="text-xs font-semibold text-red-600 dark:text-red-400">
                    {t.analysis.recordingActive}
                  </span>
                )}
              </div>

              {micError && (
                <div className="rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 p-3 text-xs text-red-800 dark:text-red-300">
                  <p className="font-semibold">{micError}</p>
                </div>
              )}

              {audioPreview && (
                <audio src={audioPreview} controls className="w-full" />
              )}
            </div>
          )}

          {/* Always-Available Text Fallback */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              {t.analysis.descriptionLabel}
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t.analysis.descriptionPlaceholder}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
            />
            <div className="space-y-1.5">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t.analysis.samplePromptsLabel}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SAMPLE_PROMPTS.map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => {
                      setSelectedCrop(sample.crop);
                      setDescription(sample.textEn);
                    }}
                    className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:text-slate-300 hover:border-emerald-500 cursor-pointer text-left"
                  >
                    {sample.textEn}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={analyzing}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors cursor-pointer"
          >
            <ScanSearch className="h-4 w-4" />
            {t.analysis.analyzeBtn}
          </button>
        </form>

        {/* Right: AI-Ready Crop Image Analysis Output */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-emerald-600" />
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                {t.analysis.resultTitle}
              </h3>
            </div>
            <span className="rounded-full bg-amber-100 dark:bg-amber-950/70 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
              {t.common.illustrativeBadge}
            </span>
          </div>

          {!currentResult ? (
            <div className="py-12 text-center space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <ScanSearch className="h-10 w-10 mx-auto text-emerald-600/50" />
              <p>
                Attach media or enter symptoms on the left and click Run Illustrative Crop Analysis.
              </p>
              <p className="text-xs text-slate-400">
                API Endpoint Hook Ready: {apiConfig?.endpointUrl}
              </p>
            </div>
          ) : (
            <div className="space-y-4 text-sm">
              {currentResult.imageSnapshot && (
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                    {t.analysis.uploadedMediaLabel}
                  </p>
                  <img
                    src={currentResult.imageSnapshot}
                    alt="Analyzed crop"
                    className="max-h-44 w-full rounded-xl object-contain bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {t.analysis.selectedCropLabel}
                  </p>
                  <p className="mt-0.5 font-bold text-slate-900 dark:text-white">
                    {currentResult.crop}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {t.analysis.analysisResultLabel}
                  </p>
                  <p className="mt-0.5 font-semibold text-emerald-700 dark:text-emerald-400">
                    {currentResult.resultEn}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/50 dark:bg-emerald-950/30 p-3.5">
                <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                  {t.analysis.possibleDiseaseLabel}
                </p>
                <p className="mt-1 font-bold text-slate-900 dark:text-white">
                  {currentResult.possibleDiseaseEn}
                </p>
              </div>

              <div className="space-y-2.5">
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {t.analysis.visibleSymptomsLabel}
                  </p>
                  <p className="mt-0.5 text-slate-800 dark:text-slate-200">
                    {currentResult.symptomsEn}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {t.analysis.possibleCausesLabel}
                  </p>
                  <p className="mt-0.5 text-slate-800 dark:text-slate-200">
                    {currentResult.causesEn}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    {t.analysis.nextStepsLabel}
                  </p>
                  <ul className="space-y-1.5">
                    {currentResult.stepsEn.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-slate-800 dark:text-slate-200">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-900 p-3 text-xs text-sky-900 dark:text-sky-200">
                <Stethoscope className="h-4 w-4 shrink-0 text-sky-600 mt-0.5" />
                <p>{t.analysis.expertReferral}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Saved History */}
      {analyses.length > 0 && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-3">
            {t.analysis.historyTitle}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {analyses.slice(0, 4).map((item, idx) => (
              <button
                key={item.analyzedAt + idx}
                type="button"
                onClick={() => setCurrentResult(item)}
                className="text-left rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 hover:border-emerald-400 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    {item.crop}
                  </span>
                  <span className="text-slate-400">
                    {new Date(item.analyzedAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-slate-900 dark:text-white line-clamp-1">
                  {item.possibleDiseaseEn}
                </p>
                {item.descriptionText && (
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                    “{item.descriptionText}”
                  </p>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
