import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import FarmerRegistration from './pages/FarmerRegistration';
import Seeds from './pages/Seeds';
import CropDays from './pages/CropDays';
import CropAnalysis from './pages/CropAnalysis';
import Medicine from './pages/Medicine';
import TankCalculator from './pages/TankCalculator';
import Prescription from './pages/Prescription';
import NaturalFarming from './pages/NaturalFarming';
import Notifications from './pages/Notifications';
import Settings from './pages/Settings';
import { useLanguage } from './hooks/useLanguage';
import { useTheme } from './hooks/useTheme';
import { INITIAL_SEEDS } from './data/seeds';
import {
  STORAGE_KEYS,
  loadFromStorage,
  saveToStorage,
  DEFAULT_FARMER,
  DEFAULT_LANDS,
  DEFAULT_NOTIFICATIONS,
  DEFAULT_ACTIVITIES,
  DEFAULT_EMAIL_PREFS,
  DEFAULT_API_CONFIG,
  DEFAULT_CROP_PLAN,
  DEFAULT_PROTECTION_PLAN,
  DEFAULT_EMAIL_SERVICE,
} from './utils/storage';

export default function App() {
  const { t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [farmer, setFarmer] = useState(() =>
    loadFromStorage(STORAGE_KEYS.FARMER, DEFAULT_FARMER)
  );
  const [lands, setLands] = useState(() =>
    loadFromStorage(STORAGE_KEYS.LANDS, DEFAULT_LANDS)
  );
  const [customSeeds, setCustomSeeds] = useState(() =>
    loadFromStorage(STORAGE_KEYS.CUSTOM_SEEDS, [])
  );
  const [cropPlan, setCropPlan] = useState(() =>
    loadFromStorage(STORAGE_KEYS.CROP_PLAN, DEFAULT_CROP_PLAN)
  );
  const [protectionPlan, setProtectionPlan] = useState(() =>
    loadFromStorage(STORAGE_KEYS.PROTECTION_PLAN, DEFAULT_PROTECTION_PLAN)
  );
  const [prescriptions, setPrescriptions] = useState(() =>
    loadFromStorage(STORAGE_KEYS.PRESCRIPTIONS, [])
  );
  const [analyses, setAnalyses] = useState(() =>
    loadFromStorage(STORAGE_KEYS.ANALYSES, [])
  );
  const [notifications, setNotifications] = useState(() =>
    loadFromStorage(STORAGE_KEYS.NOTIFICATIONS, DEFAULT_NOTIFICATIONS)
  );
  const [activities, setActivities] = useState(() =>
    loadFromStorage(STORAGE_KEYS.ACTIVITIES, DEFAULT_ACTIVITIES)
  );
  const [emailPrefs, setEmailPrefs] = useState(() =>
    loadFromStorage(STORAGE_KEYS.EMAIL_PREFS, DEFAULT_EMAIL_PREFS)
  );
  const [emailService, setEmailService] = useState(() =>
    loadFromStorage(STORAGE_KEYS.EMAIL_SERVICE, DEFAULT_EMAIL_SERVICE)
  );
  const [apiConfig, setApiConfig] = useState(() =>
    loadFromStorage(STORAGE_KEYS.API_CONFIG, DEFAULT_API_CONFIG)
  );

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.FARMER, farmer);
  }, [farmer]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.LANDS, lands);
  }, [lands]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.CUSTOM_SEEDS, customSeeds);
  }, [customSeeds]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.CROP_PLAN, cropPlan);
  }, [cropPlan]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.PROTECTION_PLAN, protectionPlan);
  }, [protectionPlan]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.PRESCRIPTIONS, prescriptions);
  }, [prescriptions]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.ANALYSES, analyses);
  }, [analyses]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.NOTIFICATIONS, notifications);
  }, [notifications]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.ACTIVITIES, activities);
  }, [activities]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.EMAIL_PREFS, emailPrefs);
  }, [emailPrefs]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.EMAIL_SERVICE, emailService);
  }, [emailService]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.API_CONFIG, apiConfig);
  }, [apiConfig]);

  const allSeeds = [...customSeeds, ...INITIAL_SEEDS];

  const pushActivity = useCallback((type, titleEn) => {
    const newAct = {
      id: `act-${Date.now()}`,
      type,
      titleEn,
      timestamp: new Date().toISOString(),
    };
    setActivities((prev) => [newAct, ...prev].slice(0, 20));
  }, []);

  const pushNotification = useCallback(
    ({ category, titleEn, messageEn, subjectEn }) => {
      const newNotif = {
        id: `notif-${Date.now()}`,
        category,
        titleEn,
        messageEn,
        emailPreviewSubjectEn: subjectEn || `[Smart Farmer Preview] ${titleEn}`,
        createdAt: new Date().toISOString(),
        read: false,
      };
      setNotifications((prev) => [newNotif, ...prev]);
    },
    []
  );

  // Sync crop and land size automatically from Farmer Registration lands
  const syncCropAndLandFromLands = useCallback(
    (updatedLands, preferredCrop) => {
      const totalAcres = updatedLands.reduce(
        (sum, l) => sum + (Number(l.sizeAcres) || 0),
        0
      );
      const targetCrop =
        preferredCrop || updatedLands[0]?.currentCrop || 'Paddy';

      setCropPlan((prev) => {
        if (prev.crop === targetCrop) return prev;
        const matchingSeed = allSeeds.find((s) => s.category === targetCrop);
        return {
          ...prev,
          crop: targetCrop,
          seedId: matchingSeed ? matchingSeed.id : '',
          variety: matchingSeed ? matchingSeed.variety : 'Standard',
          hybridType: matchingSeed ? matchingSeed.hybridType || 'Non-Hybrid' : 'Non-Hybrid',
          seedPrice: matchingSeed ? Number(matchingSeed.seedPrice) || 0 : 0,
        };
      });

      setProtectionPlan((prev) => ({
        ...prev,
        tankCalculation: {
          ...prev.tankCalculation,
          crop: targetCrop,
          landSizeAcres: Number(totalAcres.toFixed(2)) || prev.tankCalculation.landSizeAcres,
        },
      }));
    },
    [allSeeds]
  );

  const handleSaveFarmer = (updatedFarmer) => {
    setFarmer(updatedFarmer);
    pushActivity('registration', `Updated farmer profile for ${updatedFarmer.name}`);
    if (emailPrefs.registrationAlerts) {
      pushNotification({
        category: 'registration',
        titleEn: 'Farmer Profile Saved',
        messageEn: `Profile for ${updatedFarmer.name} (${updatedFarmer.email}) saved locally.`,
      });
    }
  };

  const handleAddLand = (landInput) => {
    const newLand = {
      ...landInput,
      id: `land-${Date.now()}`,
      addedAt: new Date().toISOString(),
    };
    const nextLands = [newLand, ...lands];
    setLands(nextLands);
    syncCropAndLandFromLands(nextLands, newLand.currentCrop);

    pushActivity(
      'land',
      `Saved land: ${newLand.name} (${newLand.sizeAcres} Acres - ${newLand.currentCrop})`
    );
    if (emailPrefs.landManagementAlerts) {
      pushNotification({
        category: 'land',
        titleEn: `Land Details Saved: ${newLand.name}`,
        messageEn: `${newLand.sizeAcres} Acres (${newLand.soilType}, ${newLand.waterSource}) saved for ${newLand.currentCrop}.`,
      });
    }
  };

  const handleUpdateLand = (updatedLand) => {
    const nextLands = lands.map((l) => (l.id === updatedLand.id ? updatedLand : l));
    setLands(nextLands);
    syncCropAndLandFromLands(nextLands, updatedLand.currentCrop);
    pushActivity('land', `Updated land details: ${updatedLand.name}`);
  };

  const handleDeleteLand = (landId) => {
    const target = lands.find((l) => l.id === landId);
    const nextLands = lands.filter((l) => l.id !== landId);
    setLands(nextLands);
    syncCropAndLandFromLands(nextLands);
    if (target) {
      pushActivity('land', `Removed land: ${target.name}`);
    }
  };

  const handleSwitchRegisteredCrop = (cropName) => {
    syncCropAndLandFromLands(lands, cropName);
  };

  const handleAddSeed = (seedInput) => {
    const newSeed = {
      ...seedInput,
      id: `seed-custom-${Date.now()}`,
    };
    setCustomSeeds((prev) => [newSeed, ...prev]);
    pushActivity('seed', `Added seed variety: ${newSeed.variety} (${newSeed.cropNameEn})`);
  };

  const handleSelectSeedVariety = (seed) => {
    setCropPlan((prev) => ({
      ...prev,
      crop: seed.category,
      seedId: seed.id,
      variety: seed.variety,
      hybridType: seed.hybridType || 'Non-Hybrid',
      seedPrice: Number(seed.seedPrice) || 0,
    }));
    pushActivity(
      'seed',
      `Selected ${seed.category} · ${seed.variety} (${seed.hybridType || 'Non-Hybrid'})`
    );
  };

  const handleSelectProduct = (categoryType, product) => {
    setProtectionPlan((prev) => ({
      ...prev,
      ...(categoryType === 'liquid'
        ? {
            selectedLiquidId: product.id,
            liquidCustomPrice: product.priceAmount,
          }
        : {
            selectedPowderId: product.id,
            powderCustomPrice: product.priceAmount,
          }),
    }));
    pushActivity(
      'treatment',
      `Selected ${categoryType} product: ${product.nameEn} (₹${product.priceAmount})`
    );
  };

  const handleSaveTankPlan = (snapshot) => {
    setProtectionPlan((prev) => ({
      ...prev,
      ...snapshot,
    }));
  };

  const handleGeneratePrescription = (report) => {
    setPrescriptions((prev) => [report, ...prev].slice(0, 20));
    pushActivity(
      'prescription',
      `Generated Farmer Prescription ${report.id} (${report.crop.name} · ${report.crop.variety})`
    );
    if (emailPrefs.treatmentReminders) {
      pushNotification({
        category: 'treatment',
        titleEn: `Farmer Prescription Ready: ${report.id}`,
        messageEn: `Prescription for ${report.crop.name} (${report.crop.variety}), ${report.summary.totalAcres} Acres, ${report.summary.tanksCount} tanks saved.`,
      });
    }
  };

  const handleSendEmailPrescription = (report) => {
    pushNotification({
      category: 'treatment',
      titleEn: `Email Dispatched (Configured Service): ${report.id}`,
      messageEn: `Prescription ${report.id} prepared for ${farmer.email} via ${emailService.providerName}.`,
    });
  };

  const handleSaveAnalysis = (record) => {
    setAnalyses((prev) => [record, ...prev].slice(0, 15));
    pushActivity('analysis', `Completed illustrative crop check for ${record.crop}`);
    if (emailPrefs.cropAnalysisAlerts) {
      pushNotification({
        category: 'analysis',
        titleEn: `Crop Check Summary: ${record.crop}`,
        messageEn: `${record.possibleDiseaseEn}. Remember: illustrative check only—verify with your local Agriculture Officer.`,
      });
    }
  };

  const handleLogTankCalculation = ({ crop, acres, totalWater, tankCapacity, tanksRequired }) => {
    pushActivity(
      'tank',
      `Tank Calc: ${crop} · ${acres} ac → ${totalWater} L (${tanksRequired} × ${tankCapacity} L tanks)`
    );
    if (emailPrefs.treatmentReminders) {
      pushNotification({
        category: 'treatment',
        titleEn: `Spray Tank Plan Saved (${crop})`,
        messageEn: `Total water ${totalWater} L across ${tanksRequired} × ${tankCapacity} L tank loads. Verify chemical/bio rate on physical label before mixing.`,
      });
    }
  };

  const handleMarkRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleResetDemoData = () => {
    setFarmer(DEFAULT_FARMER);
    setLands(DEFAULT_LANDS);
    setCustomSeeds([]);
    setCropPlan(DEFAULT_CROP_PLAN);
    setProtectionPlan(DEFAULT_PROTECTION_PLAN);
    setPrescriptions([]);
    setAnalyses([]);
    setNotifications(DEFAULT_NOTIFICATIONS);
    setActivities(DEFAULT_ACTIVITIES);
    setEmailPrefs(DEFAULT_EMAIL_PREFS);
    setEmailService(DEFAULT_EMAIL_SERVICE);
    setApiConfig(DEFAULT_API_CONFIG);
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return (
          <Dashboard
            t={t}
            farmer={farmer}
            lands={lands}
            seeds={allSeeds}
            cropPlan={cropPlan}
            protectionPlan={protectionPlan}
            notifications={notifications}
            activities={activities}
            onNavigate={setActivePage}
          />
        );
      case 'registration':
        return (
          <FarmerRegistration
            t={t}
            farmer={farmer}
            onSaveFarmer={handleSaveFarmer}
            lands={lands}
            onAddLand={handleAddLand}
            onUpdateLand={handleUpdateLand}
            onDeleteLand={handleDeleteLand}
            emailPrefs={emailPrefs}
            onSaveEmailPrefs={setEmailPrefs}
          />
        );
      case 'seeds':
        return (
          <Seeds
            t={t}
            seeds={allSeeds}
            lands={lands}
            onAddSeed={handleAddSeed}
            cropPlan={cropPlan}
            onSelectSeedVariety={handleSelectSeedVariety}
            onSwitchRegisteredCrop={handleSwitchRegisteredCrop}
            onNavigate={setActivePage}
          />
        );
      case 'cropDays':
        return (
          <CropDays
            t={t}
            cropPlan={cropPlan}
            onUpdateCropPlan={setCropPlan}
            onNavigate={setActivePage}
          />
        );
      case 'analysis':
        return (
          <CropAnalysis
            t={t}
            analyses={analyses}
            onSaveAnalysis={handleSaveAnalysis}
            apiConfig={apiConfig}
          />
        );
      case 'medicine':
        return (
          <Medicine
            t={t}
            lands={lands}
            cropPlan={cropPlan}
            protectionPlan={protectionPlan}
            onSelectProduct={handleSelectProduct}
          />
        );
      case 'calculator':
        return (
          <TankCalculator
            t={t}
            lands={lands}
            cropPlan={cropPlan}
            protectionPlan={protectionPlan}
            onSaveTankPlan={handleSaveTankPlan}
            onLogTankCalculation={handleLogTankCalculation}
            onNavigate={setActivePage}
          />
        );
      case 'prescription':
        return (
          <Prescription
            t={t}
            farmer={farmer}
            lands={lands}
            cropPlan={cropPlan}
            protectionPlan={protectionPlan}
            prescriptions={prescriptions}
            onGeneratePrescription={handleGeneratePrescription}
            emailService={emailService}
            onSendEmailPrescription={handleSendEmailPrescription}
          />
        );
      case 'naturalFarming':
        return <NaturalFarming t={t} />;
      case 'notifications':
        return (
          <Notifications
            t={t}
            farmer={farmer}
            notifications={notifications}
            onMarkRead={handleMarkRead}
            onMarkAllRead={handleMarkAllRead}
          />
        );
      case 'settings':
        return (
          <Settings
            t={t}
            theme={theme}
            onToggleTheme={toggleTheme}
            apiConfig={apiConfig}
            onSaveApiConfig={setApiConfig}
            emailService={emailService}
            onSaveEmailService={setEmailService}
            onResetDemoData={handleResetDemoData}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        t={t}
        unreadCount={unreadCount}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar
          onMenuToggle={() => setSidebarOpen((prev) => !prev)}
          theme={theme}
          onToggleTheme={toggleTheme}
          t={t}
          unreadCount={unreadCount}
          onNavigate={setActivePage}
          farmerName={farmer.name}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
