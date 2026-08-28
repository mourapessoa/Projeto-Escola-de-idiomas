"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import AdminTable from "@/components/admin-table";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { InputField } from "@/components/ui/input-field";
import type { Profile } from "@/types/database";

export default function AdminStudentsPage() {
  const [students, setStudents] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const fetchStudents = async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("role", "student")
      .order("created_at", { ascending: false });

    setStudents(data || []);
    setLoading(false);
  };

  useEffect(() => {
    async function load() {
      await fetchStudents();
    }
    load();
  }, []);

  const validateCreate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!newName || newName.length < 2) {
      newErrors.name = "Nome deve ter pelo menos 2 caracteres.";
    }
    if (!newEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
      newErrors.email = "Email inválido.";
    }
    if (!newPassword || newPassword.length < 6) {
      newErrors.password = "Senha deve ter pelo menos 6 caracteres.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateCreate()) return;

    setCreating(true);

    const supabase = createClient();

    const { data, error } = await supabase.auth.admin.createUser({
      email: newEmail,
      password: newPassword,
      email_confirm: true,
      user_metadata: { name: newName },
    });

    if (error) {
      setErrors({
        submit:
          error.message.includes("already")
            ? "Este email já está cadastrado."
            : "Erro ao criar aluno. Tente novamente.",
      });
      setCreating(false);
      return;
    }

    if (data.user) {
      const { error: profileError } = await supabase.from("profiles").insert({
        id: data.user.id,
        name: newName,
        email: newEmail,
        role: "student",
      });

      if (profileError) {
        console.error("Error creating profile:", profileError);
      }
    }

    setCreating(false);
    setShowCreateModal(false);
    setNewName("");
    setNewEmail("");
    setNewPassword("");
    setErrors({});
    fetchStudents();
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);

    const supabase = createClient();
    await supabase.auth.admin.deleteUser(deleteId);
    await supabase.from("profiles").delete().eq("id", deleteId);

    setDeleting(false);
    setDeleteId(null);
    fetchStudents();
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <h1 className="text-2xl font-bold text-foreground">Gerenciar Alunos</h1>
        <Button onClick={() => setShowCreateModal(true)} className="min-h-11 w-full sm:w-auto">+ Novo Aluno</Button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-muted">Carregando...</div>
      ) : (
        <AdminTable
          data={students as unknown as Record<string, unknown>[]}
          searchKey="name"
          searchPlaceholder="Buscar aluno..."
          columns={[
            { key: "name", label: "Nome" },
            { key: "email", label: "Email" },
            { key: "created_at", label: "Criado em", render: (item) => <span>{new Date(String(item.created_at)).toLocaleDateString("pt-BR")}</span> },
          ]}
          actions={(item) => (
            <div className="flex items-center gap-2 justify-end">
              <button
                onClick={() => setDeleteId(String(item.id))}
                className="text-xs text-danger hover:underline min-h-11 min-w-11 flex items-center justify-center"
              >
                Excluir
              </button>
            </div>
          )}
          emptyMessage="Nenhum aluno encontrado."
        />
      )}

      <Dialog open={showCreateModal} onOpenChange={(open) => {
        if (!open) {
          setShowCreateModal(false);
          setErrors({});
        }
      }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Adicionar Aluno</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4">
            {errors.submit && (
              <div className="p-3 bg-danger-light text-danger text-sm rounded-lg">
                {errors.submit}
              </div>
            )}

            <InputField
              id="newName"
              label="Nome"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              error={errors.name}
              placeholder="Nome do aluno"
            />

            <InputField
              id="newEmail"
              label="Email"
              type="email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              error={errors.email}
              placeholder="aluno@email.com"
            />

            <InputField
              id="newPassword"
              label="Senha"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              error={errors.password}
              placeholder="Mínimo 6 caracteres"
            />

            <div className="flex flex-col sm:flex-row gap-3 justify-end">
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setShowCreateModal(false);
                  setErrors({});
                }}
                className="min-h-11 w-full sm:w-auto"
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={creating} className="min-h-11 w-full sm:w-auto">
                {creating ? "Criando..." : "Criar Aluno"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!deleteId} onOpenChange={(open) => { if (!open) setDeleteId(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar exclusão</DialogTitle>
          </DialogHeader>
          <p className="text-muted mb-6">
            Tem certeza que deseja excluir este aluno? Esta ação não pode ser
            desfeita.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-end">
            <Button variant="ghost" onClick={() => setDeleteId(null)} className="min-h-11 w-full sm:w-auto">
              Cancelar
            </Button>
            <Button variant="destructive" onClick={handleDelete} disabled={deleting} className="min-h-11 w-full sm:w-auto">
              {deleting ? "Excluindo..." : "Excluir"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
