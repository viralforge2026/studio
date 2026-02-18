
"use client";

import { useEffect } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { useUser, useFirestore } from "@/firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = useUser();
  const db = useFirestore();

  useEffect(() => {
    async function initializeUser() {
      if (user && db) {
        const userRef = doc(db, "users", user.uid);
        const userSnap = await getDoc(userRef);
        
        if (!userSnap.exists()) {
          // Initialisation du document utilisateur - Plan gratuit illimité pour le moment
          await setDoc(userRef, {
            id: user.uid,
            name: user.displayName || "Utilisateur ViralForge",
            email: user.email || "",
            plan: "Premium (Beta)",
            createdAt: new Date().toISOString(),
            tiktokConnected: false,
            totalIdeasGenerated: 0,
            totalScriptsGenerated: 0,
            totalTrendScans: 0,
            niche: "General",
            preferences: "{}",
          });
        }
      }
    }
    initializeUser();
  }, [user, db]);

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 lg:ml-64 flex flex-col">
        <Topbar />
        <div className="p-6 md:p-8 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
}
