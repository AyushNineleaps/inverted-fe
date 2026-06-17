import React from "react";
import ThemeToggle from '@/components/theme-toggle';
const Home = () => {
  console.log("TT");

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 bg-white dark:bg-zinc-900 text-black dark:text-white">

      <h1 className="text-3xl font-bold">Theme Demo</h1>
    </main>
  );
};

export default Home;
