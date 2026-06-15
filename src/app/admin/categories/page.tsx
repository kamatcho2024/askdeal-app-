"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

type Category = { id: string; name: string; active: boolean };

export default function AdminCategoriesPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [newName, setNewName] = useState("");
  const [error, setError] = useState("");

  const role = (session?.user as any)?.role;

  useEffect(() => {
    if (status === "authenticated" && role !== "ADMIN") {
      router.push("/");
    }
  }, [status, role, router]);

  function load() {
    fetch("/api/categories")
      .then((r) => r.json())
      .then((d) => setCategories(d.categories ?? []));
  }

  useEffect(() => {
    if (status === "authenticated" && role === "ADMIN") load();
  }, [status, role]);

  async function create() {
    setError("");
    const res = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newName }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "Erreur.");
      return;
    }
    setNewName("");
    load();
  }

  async function toggleActive(c: Category) {
    await fetch(`/api/categories/${c.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active: !c.active }),
    });
    load();
  }

  async function rename(c: Category) {
    const name = window.prompt("Nouveau nom de la categorie :", c.name);
    if (!name) return;
    await fetch(`/api/categories/${c.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    load();
  }

  if (status === "loading") return <p>Chargement...</p>;
  if (role !== "ADMIN") return <p>Acces reserve a l&apos;administrateur.</p>;

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Gestion des categories</h1>

      <div className="card flex items-end gap-3">
        <div className="flex-1">
          <label className="field-label">Nouvelle categorie</label>
          <input className="field-input" value={newName} onChange={(e) => setNewName(e.target.value)} />
        </div>
        <button className="btn-primary" onClick={create}>Ajouter</button>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="card divide-y divide-line">
        {categories.map((c) => (
          <div key={c.id} className="flex items-center justify-between py-3">
            <div>
              <span className="font-medium">{c.name}</span>
              {!c.active && <span className="ml-2 text-xs text-amber">(desactivee)</span>}
            </div>
            <div className="flex gap-3 text-sm">
              <button className="text-signal hover:underline" onClick={() => rename(c)}>Renommer</button>
              <button className="text-ink/60 hover:underline" onClick={() => toggleActive(c)}>
                {c.active ? "Desactiver" : "Reactiver"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
