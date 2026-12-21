import React, {
  useEffect,
  useState,
} from "react";

import {
  RefreshCw,
  TreePine,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import Dashboard from "./pages/Dashboard";
import ImageAnalysis from "./pages/ImageAnalysis";
import SatellitePage from "./pages/Satellite";
import ChangeDetection from "./pages/ChangeDetection";
import Forecast from "./pages/Forecast";

import {
  api,
} from "./services/api";


/* =========================================================
   DEFAULT FORECAST STATE
========================================================= */

const DEFAULT_FORECAST_STATE = {
  latitude: 11.0168,
  longitude: 76.9558,

  country: "India",
  stateName: "Tamil Nadu",
  city: "Coimbatore",

  locationMessage: "",

  year: 2023,

  radius: 1000,

  result: null,

  error: "",
};


/* =========================================================
   DEFAULT SATELLITE STATE
========================================================= */

const DEFAULT_SATELLITE_STATE = {
  latitude:
    10.1,

  longitude:
    77.05,

  radius:
    2000,

  locationName:
    "Forest Area",

  startDate:
    "2025-06-01",

  endDate:
    "2026-02-28",

  cloudPct:
    15,

  result:
    null,

  satelliteImage:
    null,

  error:
    "",

  sendingToAnalysis:
    false,
};


/* =========================================================
   APP
========================================================= */

export default function App() {


  /* =======================================================
     CURRENT PAGE
  ======================================================= */

  const [
    page,
    setPage,
  ] = useState(
    "dashboard"
  );


  /* =======================================================
     MOBILE MENU
  ======================================================= */

  const [
    mobileOpen,
    setMobileOpen,
  ] = useState(
    false
  );


  /* =======================================================
     BACKEND
  ======================================================= */

  const [
    backendOnline,
    setBackendOnline,
  ] = useState(
    false
  );


  const [
    backendStatus,
    setBackendStatus,
  ] = useState(
    null
  );


  /* =======================================================
     GLOBAL ANALYSIS RESULT
  ======================================================= */

  const [
    analysis,
    setAnalysis,
  ] = useState(
    null
  );


  /* =======================================================
     GLOBAL ANALYSIS STATE
  ======================================================= */

  const [
    analysisRunning,
    setAnalysisRunning,
  ] = useState(
    false
  );


  const [
    analysisType,
    setAnalysisType,
  ] = useState(
    ""
  );


  const [
    analysisStatus,
    setAnalysisStatus,
  ] = useState(
    ""
  );


  const [
    analysisError,
    setAnalysisError,
  ] = useState(
    ""
  );


  /* =======================================================
     IMAGE STATE
  ======================================================= */

  const [
    selectedFile,
    setSelectedFile,
  ] = useState(
    null
  );


  const [
    selectedFileUrl,
    setSelectedFileUrl,
  ] = useState(
    ""
  );


  /* =======================================================
     FORECAST STATE
  ======================================================= */

  const [
    forecastState,
    setForecastState,
  ] = useState(
    DEFAULT_FORECAST_STATE
  );


  function updateForecastState(
    updates
  ) {

    setForecastState(
      previous => ({
        ...previous,
        ...updates,
      })
    );

  }


  /* =======================================================
     SATELLITE STATE
     
     IMPORTANT:
     This state belongs to App so it survives
     page navigation.
  ======================================================= */

  const [
    satelliteState,
    setSatelliteState,
  ] = useState(
    DEFAULT_SATELLITE_STATE
  );


  /* =======================================================
     BACKEND HEALTH
  ======================================================= */

  async function checkBackend() {

    try {

      const data =
        await api.status();


      setBackendStatus(
        data
      );


      setBackendOnline(
        true
      );

    } catch {

      setBackendOnline(
        false
      );

    }

  }


  useEffect(() => {

    let mounted =
      true;


    async function initialCheck() {

      try {

        const data =
          await api.status();


        if (!mounted) {
          return;
        }


        setBackendStatus(
          data
        );


        setBackendOnline(
          true
        );

      } catch {

        if (!mounted) {
          return;
        }


        setBackendOnline(
          false
        );

      }

    }


    initialCheck();


    const timer =
      setInterval(
        () => {

          if (mounted) {

            checkBackend();

          }

        },
        15000
      );


    return () => {

      mounted =
        false;

      clearInterval(
        timer
      );

    };

  }, []);


  /* =======================================================
     CLEAN IMAGE PREVIEW
  ======================================================= */

  useEffect(() => {

    return () => {

      if (
        selectedFileUrl &&
        selectedFileUrl.startsWith(
          "blob:"
        )
      ) {

        URL.revokeObjectURL(
          selectedFileUrl
        );

      }

    };

  }, [
    selectedFileUrl,
  ]);


  /* =======================================================
     STATUS
  ======================================================= */

  /* =======================================================
     NAVIGATION
  ======================================================= */

  function navigate(
    nextPage
  ) {

    setPage(
      nextPage
    );

  }


  /* =======================================================
     SATELLITE IMAGE HANDOFF
  ======================================================= */

  function handleSatelliteImageReady(
    file
  ) {

    if (!file) {
      return;
    }


    console.log(
      "Satellite image received by App:",
      file
    );


    setSelectedFile(
      file
    );


    const previewUrl =
      URL.createObjectURL(
        file
      );


    setSelectedFileUrl(
      previousUrl => {

        if (
          previousUrl &&
          previousUrl.startsWith(
            "blob:"
          )
        ) {

          URL.revokeObjectURL(
            previousUrl
          );

        }


        return previewUrl;

      }
    );


    setAnalysisError(
      ""
    );

  }


  /* =======================================================
     GLOBAL ANALYSIS FUNCTIONS
  ======================================================= */

  function startGlobalAnalysis(
    type,
    message = "Analysis running..."
  ) {

    setAnalysisRunning(
      true
    );


    setAnalysisType(
      type
    );


    setAnalysisStatus(
      message
    );


    setAnalysisError(
      ""
    );

  }


  function updateGlobalAnalysis(
    message
  ) {

    setAnalysisStatus(
      message
    );

  }


  function finishGlobalAnalysis(
    result = null
  ) {

    if (
      result !== null &&
      result !== undefined
    ) {

      setAnalysis(
        result
      );

    }


    setAnalysisRunning(
      false
    );


    setAnalysisStatus(
      "Analysis completed"
    );


    setAnalysisError(
      ""
    );

  }


  function failGlobalAnalysis(
    error
  ) {

    setAnalysisRunning(
      false
    );


    setAnalysisError(
      error?.message ||
      String(error) ||
      "Analysis failed."
    );


    setAnalysisStatus(
      "Analysis failed"
    );

  }


  /* =======================================================
     CLEAR GLOBAL ANALYSIS
  ======================================================= */

  function clearAnalysis() {

    if (
      analysisRunning
    ) {

      return;

    }


    setAnalysis(
      null
    );


    setAnalysisType(
      ""
    );


    setAnalysisStatus(
      ""
    );


    setAnalysisError(
      ""
    );

  }


  /* =======================================================
     CLEAR SELECTED IMAGE
  ======================================================= */

  function clearSelectedImage() {

    setSelectedFile(
      null
    );


    setSelectedFileUrl(
      previousUrl => {

        if (
          previousUrl &&
          previousUrl.startsWith(
            "blob:"
          )
        ) {

          URL.revokeObjectURL(
            previousUrl
          );

        }


        return "";

      }
    );

  }


  /* =======================================================
     RENDER PAGE
  ======================================================= */

  function renderPage() {

    switch (page) {


      /* ===================================================
         IMAGE ANALYSIS
      =================================================== */

      case "image":

        return (

          <ImageAnalysis

            result={
              analysis
            }

            setResult={
              setAnalysis
            }

            setPage={
              navigate
            }

            file={
              selectedFile
            }

            setFile={
              setSelectedFile
            }

            fileUrl={
              selectedFileUrl
            }

            setFileUrl={
              setSelectedFileUrl
            }

            analysisRunning={
              analysisRunning
            }

            analysisType={
              analysisType
            }

            analysisStatus={
              analysisStatus
            }

            analysisError={
              analysisError
            }

            startAnalysis={
              startGlobalAnalysis
            }

            updateAnalysis={
              updateGlobalAnalysis
            }

            finishAnalysis={
              finishGlobalAnalysis
            }

            failAnalysis={
              failGlobalAnalysis
            }

            clearAnalysis={
              clearAnalysis
            }

          />

        );


      /* ===================================================
         SATELLITE INTELLIGENCE
      =================================================== */

      case "satellite":

        return (

          <SatellitePage

            onImageReady={
              handleSatelliteImageReady
            }

            onNavigate={
              navigate
            }


            /* GLOBAL ANALYSIS */

            analysis={
              analysis
            }

            analysisRunning={
              analysisRunning
            }

            analysisType={
              analysisType
            }

            analysisStatus={
              analysisStatus
            }

            analysisError={
              analysisError
            }

            startAnalysis={
              startGlobalAnalysis
            }

            updateAnalysis={
              updateGlobalAnalysis
            }

            finishAnalysis={
              finishGlobalAnalysis
            }

            failAnalysis={
              failGlobalAnalysis
            }

            clearAnalysis={
              clearAnalysis
            }


            /* =================================================
               IMPORTANT FIX
               
               Pass the REAL React state setter.
               
               OLD:
               setSatelliteState={updateSatelliteState}
               
               NEW:
               setSatelliteState={setSatelliteState}
            ================================================= */

            satelliteState={
              satelliteState
            }

            setSatelliteState={
              setSatelliteState
            }

          />

        );


      /* ===================================================
         CHANGE DETECTION
      =================================================== */

      case "change":

        return (

          <ChangeDetection

            analysis={
              analysis
            }

            setAnalysis={
              setAnalysis
            }

            analysisRunning={
              analysisRunning
            }

            analysisType={
              analysisType
            }

            analysisStatus={
              analysisStatus
            }

            analysisError={
              analysisError
            }

            startAnalysis={
              startGlobalAnalysis
            }

            updateAnalysis={
              updateGlobalAnalysis
            }

            finishAnalysis={
              finishGlobalAnalysis
            }

            failAnalysis={
              failGlobalAnalysis
            }

            clearAnalysis={
              clearAnalysis
            }

          />

        );


      /* ===================================================
         AGB FORECAST
      =================================================== */

      case "forecast":

        return (

          <Forecast

            forecastState={
              forecastState
            }

            setForecastState={
              updateForecastState
            }

            analysis={
              analysis
            }

            analysisRunning={
              analysisRunning
            }

            analysisType={
              analysisType
            }

            analysisStatus={
              analysisStatus
            }

            analysisError={
              analysisError
            }

            startAnalysis={
              startGlobalAnalysis
            }

            updateAnalysis={
              updateGlobalAnalysis
            }

            finishAnalysis={
              finishGlobalAnalysis
            }

            failAnalysis={
              failGlobalAnalysis
            }

            clearAnalysis={
              clearAnalysis
            }

          />

        );


      /* ===================================================
         DASHBOARD
      =================================================== */

      case "dashboard":

      default:

        return (

          <Dashboard

            result={
              analysis
            }

            backendOnline={
              backendOnline
            }

            setPage={
              navigate
            }

            analysisRunning={
              analysisRunning
            }

            analysisType={
              analysisType
            }

            analysisStatus={
              analysisStatus
            }

            analysisError={
              analysisError
            }

            clearAnalysis={
              clearAnalysis
            }

          />

        );

    }

  }


  /* =======================================================
     UI
  ======================================================= */

  return (
    <div className="app-shell app-shell-no-sidebar">
      <main className="content content-no-sidebar">
        <header className="topbar topbar-centered">
          {page !== "dashboard" ? (
            <button
              type="button"
              className="back-dashboard-btn"
              onClick={() => navigate("dashboard")}
            >
              <span aria-hidden="true">←</span> Dashboard
            </button>
          ) : <span className="topbar-spacer" />}

          <button
            type="button"
            className="topbar-brand"
            onClick={() => navigate("dashboard")}
            aria-label="SylvaSense home"
          >
            <span className="topbar-brand-mark"><TreePine size={21} /></span>
            <span className="topbar-brand-name">SylvaSense</span>
          </button>

          <div className="topbar-right">
            {analysisRunning && (
              <div className="global-analysis-indicator">
                <LoaderCircle size={17} className="spin" />
                <span>{analysisType ? `${analysisType}: ` : ""}{analysisStatus || "Analysis running..."}</span>
              </div>
            )}
            <div className="connection">
              <span className={`connection-dot ${backendOnline ? "online" : "offline"}`} />
              <span>{backendOnline ? "PLATFORM OPERATIONAL" : "SERVICES UNAVAILABLE"}</span>
            </div>
            <button
              className="icon-btn"
              title="Refresh platform status"
              onClick={checkBackend}
            >
              <RefreshCw size={17} />
            </button>
          </div>
        </header>

        {(analysisRunning || analysisStatus || analysisError) && (
          <div className={
            analysisError
              ? "global-analysis-bar error"
              : analysisRunning
              ? "global-analysis-bar running"
              : "global-analysis-bar complete"
          }>
            {analysisError ? (
              <AlertCircle size={18} />
            ) : analysisRunning ? (
              <LoaderCircle size={18} className="spin" />
            ) : (
              <CheckCircle2 size={18} />
            )}
            <div>
              <strong>{analysisType || "Analysis"}</strong>
              <span>{analysisError || analysisStatus || "Ready"}</span>
            </div>
            {!analysisRunning && (
              <button
                type="button"
                onClick={() => {
                  setAnalysisStatus("");
                  setAnalysisType("");
                  setAnalysisError("");
                }}
                aria-label="Close analysis status"
              >×</button>
            )}
          </div>
        )}

        <div className="page">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}
