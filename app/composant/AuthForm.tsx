"use client";

import React, { useState } from "react";
import { supabase } from "../lib/supabase";
import Button from "./Button";

export default function AuthForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleSignUp() {
    console.log("email:", email, "password:", password);
    const { data,error } = await supabase.auth.signUp({ email, password });
    console.log("data:", data, "error:", error);
    setMessage(error ? error.message :"compte créé! Vérifiez votre email.");
  }
  async function handleSignIn() {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setMessage(error ? error.message:"connecté !");
  }
   
  return (
   <section className="py-24 px-6 max-w-md mx-auto">
    <h2 className="flex flex-semibold text-center mb-8">Mon Compte</h2>

    <div className="flex flex-col gap-4">
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}
      className="rounded-xl border border-[#2D3B2E]/15 bg-white/60 px-4 py-3 outline-none focus: border-[#2D3B2E]/40"/>
      <input type="password" placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)}
      className="rounded-xl border border-[#2D3B2E]/15 bg-white/60 px-4 py-3 outline-none focus:border-[#2D3B2E]/40"
      />
      <div className="flex gap-4 justify-center mt-2">
        <Button variant="primary" onClick={handleSignIn}> Se connecter</Button>
        <Button variant="secondary" onClick={handleSignUp}> S'inscrire</Button>
      </div>
      {message && <p className="text-center text-sm text-[#6B5D4F] mt-4"></p>}
    </div>
   </section>
  );

}