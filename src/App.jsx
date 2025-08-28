import React, { Suspense } from "react";
import Routes from "./Routes";

// Loading fallback component
const AppLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-neutral-50">
    <div className="animate-pulse space-y-4 text-center">
      <div className="w-16 h-16 bg-primary/20 rounded-lg mx-auto"></div>
      <div className="text-gray-600">Loading...</div>
    </div>
  </div>
);

function App() {
  return (
    <Suspense fallback={<AppLoader />}>
      <Routes />
    </Suspense>
  );
}

export default App;
