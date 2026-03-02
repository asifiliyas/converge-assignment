"use client";

import { createClient } from "@/lib/supabase/client";
import { useState, useEffect } from "react";

export function useAuth() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Check local storage for simulated session
    const savedUser = localStorage.getItem("electro-user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const signIn = async (email: string) => {
    // Simulated Sign In for demo
    const name = email.split('@')[0];
    const userData = { email, name: name.charAt(0).toUpperCase() + name.slice(1) };
    localStorage.setItem("electro-user", JSON.stringify(userData));
    setUser(userData);
    window.location.href = "/";
  };

  const signUp = async (name: string, email: string) => {
    // Simulated Sign Up for demo - logged in immediately as requested
    const userData = { name, email };
    localStorage.setItem("electro-user", JSON.stringify(userData));
    setUser(userData);
    window.location.href = "/";
  };

  const signOut = async () => {
    localStorage.removeItem("electro-user");
    setUser(null);
    window.location.href = "/auth/signin";
  };

  return { user, signIn, signUp, signOut };
}
