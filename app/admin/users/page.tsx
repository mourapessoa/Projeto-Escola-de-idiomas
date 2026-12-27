"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  UserPlus,
  Trash2,
  Shield,
  GraduationCap,
  Mail,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

interface UserRow {
  id: string;
  email: string;
  name: string;
  role: "admin" | "student";
  created_at: string;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<"admin" | "student">("student");
  const [password, setPassword] = useState("");
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadUsers() {
    const supabase = createClient();
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: false });
    setUsers(data || []);
    setLoading(false);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- carga inicial assíncrona dos usuários
    loadUsers();
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setCreating(true);

    const supabase = createClient();

    // Create auth user ÔÇö trigger auto-creates profile with role='student'
    const { error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name },
        emailRedirectTo: `${window.location.origin}/dashboard`,
      },
    });

    if (authError) {
      setError(authError.message || "Erro ao criar usu├írio.");
      setCreating(false);
      return;
    }

    // Wait a moment for the trigger to fire
    await new Promise((r) => setTimeout(r, 1000));

    // If role is admin, update the profile (trigger created it as student)
    if (role === "admin") {
      // Find the user by email ÔÇö the trigger created the profile
      const { data: profiles } = await supabase
        .from("profiles")
        .select("id")
        .eq("email", email)
        .limit(1);

      if (profiles && profiles.length > 0) {
        await supabase
          .from("profiles")
          .update({ role: "admin", name })
          .eq("id", profiles[0].id);
      }
    }

    setSuccess(`Usu├írio ${email} criado com sucesso!`);
    setEmail("");
    setName("");
    setPassword("");
    setRole("student");
    setOpen(false);
    loadUsers();
    setCreating(false);
  }

  async function handleDelete(userId: string, userEmail: string) {
    if (!confirm(`Remover o usu├írio ${userEmail}? Isso n├úo remove a conta Auth.`)) return;
    const supabase = createClient();
    await supabase.from("profiles").delete().eq("id", userId);
    loadUsers();
  }

  async function handleRoleChange(userId: string, newRole: "admin" | "student") {
    const supabase = createClient();
    await supabase.from("profiles").update({ role: newRole }).eq("id", userId);
    loadUsers();
  }

  const admins = users.filter((u) => u.role === "admin");
  const students = users.filter((u) => u.role === "student");

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-foreground">
            Gerenciar Usuários
          </h1>
          <p className="text-base text-muted mt-1">
            Crie e gerencie acessos ao portal.
          </p>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={<Button className="h-12 px-5 text-base font-bold" />}>
            <UserPlus className="h-5 w-5 mr-2" />
            Criar Usuário
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-xl font-extrabold">Criar Novo Usuário</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4 mt-4">
              <div>
                <Label htmlFor="user-name" className="text-base font-semibold">
                  Nome
                </Label>
                <Input
                  id="user-name"
                  placeholder="Nome do usuário"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="mt-2 h-12 text-base bg-surface border-border"
                />
              </div>
              <div>
                <Label htmlFor="user-email" className="text-base font-semibold">
                  Email
                </Label>
                <Input
                  id="user-email"
                  type="email"
                  placeholder="usuario@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="mt-2 h-12 text-base bg-surface border-border"
                />
              </div>
              <div>
                <Label htmlFor="user-password" className="text-base font-semibold">
                  Senha
                </Label>
                <Input
                  id="user-password"
                  type="password"
                  placeholder="Mínimo 6 caracteres"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="mt-2 h-12 text-base bg-surface border-border"
                />
              </div>
              <div>
                <Label className="text-base font-semibold">Perfil</Label>
                <Select value={role} onValueChange={(v) => setRole(v as "admin" | "student")}>
                  <SelectTrigger className="mt-2 h-12">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="student">
                      <div className="flex items-center gap-2">
                        <GraduationCap className="h-4 w-4" />
                        Aluno
                      </div>
                    </SelectItem>
                    <SelectItem value="admin">
                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4" />
                        Administrador
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {error && (
                <div className="flex items-center gap-2 text-base text-danger bg-danger-light rounded-lg p-3">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  {error}
                </div>
              )}

              <Button
                type="submit"
                disabled={creating}
                className="w-full h-13 text-base font-bold"
              >
                {creating ? "Criando..." : "Criar Usuário"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {success && (
        <div className="flex items-center gap-2 text-base text-success bg-success-light rounded-lg p-3 mb-4">
          <CheckCircle2 className="h-4 w-4" />
          {success}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <Card className="border-border bg-surface">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="h-5 w-5 text-primary" />
              <span className="text-sm font-semibold text-muted">Admins</span>
            </div>
            <div className="text-3xl font-extrabold text-foreground">{admins.length}</div>
          </CardContent>
        </Card>
        <Card className="border-border bg-surface">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-2">
              <GraduationCap className="h-5 w-5 text-success" />
              <span className="text-sm font-semibold text-muted">Alunos</span>
            </div>
            <div className="text-3xl font-extrabold text-foreground">{students.length}</div>
          </CardContent>
        </Card>
      </div>

      {/* User List */}
      <div className="border border-border rounded-xl bg-surface overflow-hidden">
        {loading ? (
          <div className="text-center py-12 text-base text-muted">
            Carregando...
          </div>
        ) : users.length === 0 ? (
          <div className="text-center py-12 text-base text-muted">
            Nenhum usuário encontrado.
          </div>
        ) : (
          <div className="divide-y divide-border">
            {users.map((user) => (
              <div
                key={user.id}
                className="flex items-center gap-4 px-5 py-4"
              >
                <div className="flex-shrink-0 h-11 w-11 rounded-full bg-background border border-border flex items-center justify-center text-base font-bold text-muted">
                  {user.name?.charAt(0)?.toUpperCase() || user.email.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold text-foreground truncate">
                      {user.name || "Sem nome"}
                    </span>
                    <Badge
                      variant={user.role === "admin" ? "default" : "secondary"}
                      className={`text-xs font-semibold px-2 py-0.5 flex-shrink-0 ${
                        user.role === "admin" ? "bg-primary-light text-primary" : "bg-surface-hover text-muted"
                      }`}
                    >
                      {user.role === "admin" ? "Admin" : "Aluno"}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-muted mt-0.5">
                    <Mail className="h-3.5 w-3.5" />
                    {user.email}
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Select
                    value={user.role}
                    onValueChange={(v) => handleRoleChange(user.id, v as "admin" | "student")}
                  >
                    <SelectTrigger className="h-9 w-32 text-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="student">Aluno</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 text-muted hover:text-danger"
                    onClick={() => handleDelete(user.id, user.email)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
