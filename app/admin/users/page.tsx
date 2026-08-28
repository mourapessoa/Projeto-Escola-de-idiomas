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
          <h1 className="text-2xl font-extrabold text-foreground">
            Gerenciar Usu├írios
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Crie e gerencie acessos ao portal.
          </p>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={<Button className="h-11 px-4 text-sm font-bold" />}>
            <UserPlus className="h-4 w-4 mr-2" />
            Criar Usu├írio
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Criar Novo Usu├írio</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4 mt-4">
              <div>
                <Label htmlFor="user-name" className="text-sm font-semibold">
                  Nome
                </Label>
                <Input
                  id="user-name"
                  placeholder="Nome do usu├írio"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="mt-1.5 h-11"
                />
              </div>
              <div>
                <Label htmlFor="user-email" className="text-sm font-semibold">
                  Email
                </Label>
                <Input
                  id="user-email"
                  type="email"
                  placeholder="usuario@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="mt-1.5 h-11"
                />
              </div>
              <div>
                <Label htmlFor="user-password" className="text-sm font-semibold">
                  Senha
                </Label>
                <Input
                  id="user-password"
                  type="password"
                  placeholder="M├¡nimo 6 caracteres"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="mt-1.5 h-11"
                />
              </div>
              <div>
                <Label className="text-sm font-semibold">Perfil</Label>
                <Select value={role} onValueChange={(v) => setRole(v as "admin" | "student")}>
                  <SelectTrigger className="mt-1.5 h-11">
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
                <div className="flex items-center gap-2 text-sm text-danger bg-danger-light rounded-lg p-3">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  {error}
                </div>
              )}

              <Button
                type="submit"
                disabled={creating}
                className="w-full h-11 text-sm font-bold"
              >
                {creating ? "Criando..." : "Criar Usu├írio"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {success && (
        <div className="flex items-center gap-2 text-sm text-success bg-success-light rounded-lg p-3 mb-4">
          <CheckCircle2 className="h-4 w-4" />
          {success}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <Shield className="h-4 w-4 text-primary" />
              <span className="text-xs font-medium text-muted-foreground">Admins</span>
            </div>
            <div className="text-2xl font-extrabold text-foreground">{admins.length}</div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <GraduationCap className="h-4 w-4 text-success" />
              <span className="text-xs font-medium text-muted-foreground">Alunos</span>
            </div>
            <div className="text-2xl font-extrabold text-foreground">{students.length}</div>
          </CardContent>
        </Card>
      </div>

      {/* User List */}
      <div className="border border-border rounded-xl bg-white overflow-hidden">
        {loading ? (
          <div className="text-center py-12 text-sm text-muted-foreground">
            Carregando...
          </div>
        ) : users.length === 0 ? (
          <div className="text-center py-12 text-sm text-muted-foreground">
            Nenhum usu├írio encontrado.
          </div>
        ) : (
          <div className="divide-y divide-border">
            {users.map((user) => (
              <div
                key={user.id}
                className="flex items-center gap-3 px-4 py-3 sm:px-5"
              >
                <div className="flex-shrink-0 h-9 w-9 rounded-full bg-surface flex items-center justify-center text-sm font-bold text-muted-foreground">
                  {user.name?.charAt(0)?.toUpperCase() || user.email.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-foreground truncate">
                      {user.name || "Sem nome"}
                    </span>
                    <Badge
                      variant={user.role === "admin" ? "default" : "secondary"}
                      className="text-[10px] font-semibold px-1.5 py-0 flex-shrink-0"
                    >
                      {user.role === "admin" ? "Admin" : "Aluno"}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                    <Mail className="h-3 w-3" />
                    {user.email}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <Select
                    value={user.role}
                    onValueChange={(v) => handleRoleChange(user.id, v as "admin" | "student")}
                  >
                    <SelectTrigger className="h-8 w-28 text-xs">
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
                    className="h-8 w-8 text-muted-foreground hover:text-danger"
                    onClick={() => handleDelete(user.id, user.email)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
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
