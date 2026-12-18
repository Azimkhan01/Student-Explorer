"use client";
import { useEffect, useState } from "react";

import {
  Plus,
  FileText,
  Eye,
  Pencil,
  Trash2,
  Users,
  GraduationCap,
  UserRound,
  Bell,
  Search,
  Loader2,
} from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

const API_URL = "/server/notes";

const AdminDashboard = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");

  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetMode, setSheetMode] = useState("create");

  const [selectedNote, setSelectedNote] = useState(null);

  const [form, setForm] = useState({
    title: "",
    content: "",
    audienceType: "ROLE",
    role: "STUDENT",
  });

  // Fetch notes
  const fetchNotes = async () => {
    try {
      setLoading(true);

      const response = await fetch(API_URL, {
        method: "GET",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Failed to fetch notes");
      }

      const data = await response.json();

      setNotes(data);
    } catch (error) {
      console.error(error);
      toast(<div className="text-red-700">{error.message}</div>);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // Open create sheet
  const openCreateSheet = () => {
    setSheetMode("create");
    setSelectedNote(null);

    setForm({
      title: "",
      content: "",
      audienceType: "ROLE",
      role: "STUDENT",
    });

    setSheetOpen(true);
  };

  // Open view sheet
  const openViewSheet = (note) => {
    setSelectedNote(note);
    setSheetMode("view");
    setSheetOpen(true);
  };

  // Open edit sheet
  const openEditSheet = (note) => {
    setSelectedNote(note);

    setForm({
      title: note.title,
      content: note.content,
      audienceType: "ROLE",
      role: "STUDENT",
    });

    setSheetMode("edit");
    setSheetOpen(true);
  };

  // Create or update note
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const payload = {
        title: form.title,
        content: form.content,
        audiences: [
          {
            audienceType: form.audienceType,
            ...(form.audienceType === "ROLE" && {
              role: form.role,
            }),
          },
        ],
      };

      const isEdit = sheetMode === "edit";

      const response = await fetch(
        isEdit ? `${API_URL}/${selectedNote.id}` : API_URL,
        {
          method: isEdit ? "PATCH" : "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        },
      );

      if (!response.ok) {
        throw new Error("Unable to save note");
      }

      setSheetOpen(false);
      await fetchNotes();

      toast(isEdit ? "Note updated successfully" : "Note created successfully");
    } catch (error) {
      console.error(error);
      toast(<div className="text-red-700">{error.message}</div>);
    } finally {
      setSaving(false);
    }
  };

  // Delete note
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this note?",
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Unable to delete note");
      }

      setSheetOpen(false);
      await fetchNotes();
      toast("Note deleted successfully");
    } catch (error) {
      console.error(error);
      toast(<div className="text-red-700">{error.message}</div>);
    }
  };

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-8 p-6">
      {/* Dashboard Heading */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="mt-2 text-muted-foreground">
          Manage your academic announcements and notes.
        </p>
      </div>

      {/* Note Tools */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          <h2 className="text-xl font-semibold">Note Tools</h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Create Note */}
          <Card
            className="cursor-pointer transition hover:shadow-md"
            onClick={openCreateSheet}
          >
            <CardHeader>
              <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-lg bg-blue-600/10">
                <Plus className="h-6 w-6  text-blue-600" />
              </div>

              <CardTitle>Create Note</CardTitle>
              <CardDescription>
                Create and publish a new announcement.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Button className="w-full bg-blue-600" onClick={openCreateSheet}>
                <Plus className="mr-2 h-4 w-4" />
                Create Note
              </Button>
            </CardContent>
          </Card>

          {/* View Notes */}
          <Card className="transition hover:shadow-md">
            <CardHeader>
              <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-lg bg-blue-500/10">
                <Eye className="h-6 w-6 text-blue-500" />
              </div>

              <CardTitle>View Notes</CardTitle>
              <CardDescription>
                View and manage all your announcements.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Button
                variant="outline"
                className="w-full"
                onClick={() =>
                  document.getElementById("notes-list")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
              >
                <FileText className="mr-2 h-4 w-4" />
                View Notes ({notes.length})
              </Button>
            </CardContent>
          </Card>

          {/* Note Statistics */}
          <Card>
            <CardHeader>
              <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-lg bg-green-500/10">
                <Users className="h-6 w-6 text-green-500" />
              </div>

              <CardTitle>Total Notes</CardTitle>
              <CardDescription>
                Number of announcements available.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <p className="text-3xl font-bold text-blue-700">{notes.length}</p>
              <p className="text-sm text-muted-foreground">
                Published announcements
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator />

      {/* Notes List */}
      <section id="notes-list" className="space-y-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-semibold">All Notes</h2>
            <p className="text-sm text-muted-foreground">
              Manage your published announcements.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search notes..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-7 w-7 animate-spin" />
          </div>
        ) : filteredNotes.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
              <FileText className="mb-3 h-10 w-10 text-muted-foreground" />

              <h3 className="font-semibold">No notes found</h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Create your first announcement to get started.
              </p>

              <Button className="mt-4" onClick={openCreateSheet}>
                <Plus className="mr-2 h-4 w-4" />
                Create Note
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredNotes.map((note) => (
              <Card key={note.id} className="flex flex-col">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2 ">
                    <CardTitle className="line-clamp-1">{note.title}</CardTitle>

                    <Badge variant="secondary">Published</Badge>
                  </div>

                  <CardDescription>
                    {new Date(note.createdAt).toLocaleDateString()}
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col">
                  <p className="mb-5 line-clamp-3 text-sm text-muted-foreground">
                    {note.content}
                  </p>

                  <div className="mt-auto flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => openViewSheet(note)}
                    >
                      <Eye className="mr-1 h-4 w-4" />
                      View
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => openEditSheet(note)}
                    >
                      <Pencil className="mr-1 h-4 w-4" />
                      Edit
                    </Button>

                    <Button
                      size="icon"
                      variant="destructive"
                      className="ml-auto h-9 w-9"
                      onClick={() => handleDelete(note.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Create / Edit / View Sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
          <SheetHeader>
            <SheetTitle>
              {sheetMode === "create"
                ? "Create New Note"
                : sheetMode === "edit"
                  ? "Edit Note"
                  : "Note Details"}
            </SheetTitle>

            <SheetDescription>
              {sheetMode === "view"
                ? "View your announcement details."
                : "Fill in the information below."}
            </SheetDescription>
          </SheetHeader>

          <Separator className="my-5" />

          {sheetMode === "view" ? (
            <div className="space-y-5">
              <div className="px-3">
                <Badge>Published</Badge>

                <h2 className="mt-3 text-2xl font-bold">
                  {selectedNote?.title}
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  Created on{" "}
                  {selectedNote?.createdAt
                    ? new Date(selectedNote.createdAt).toLocaleString()
                    : ""}
                </p>
              </div>

              <Separator />

              <div className="px-3">
                <h3 className="mb-2 font-semibold">Content</h3>
                <p className="whitespace-pre-wrap text-sm leading-7 text-muted-foreground">
                  {selectedNote?.content}
                </p>
              </div>

              <Separator />

              <div className="flex gap-2 px-3">
                <Button
                  className="flex-1"
                  onClick={() => openEditSheet(selectedNote)}
                >
                  <Pencil className="mr-2 h-4 w-4" />
                  Edit Note
                </Button>

                <Button
                  variant="destructive"
                  onClick={() => handleDelete(selectedNote.id)}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 px-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Note Title</label>

                <Input
                  placeholder="Enter note title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Note Content</label>

                <Textarea
                  placeholder="Write your announcement..."
                  rows={7}
                  value={form.content}
                  onChange={(e) =>
                    setForm({ ...form, content: e.target.value })
                  }
                  required
                />
              </div>

              <Separator />

              <div className="space-y-3">
                <h3 className="font-semibold">Select Audience</h3>

                <div className={`grid grid-cols-2 gap-2`}>
                  <Button
                    type="button"
                    variant={
                      form.audienceType === "ALL" ? "default" : "outline"
                    }
                    onClick={() => setForm({ ...form, audienceType: "ALL" })}
                  >
                    <Users className="mr-2 h-4 w-4" />
                    Everyone
                  </Button>

                  <Button
                    type="button"
                    variant={
                      form.audienceType === "ROLE" && form.role === "STUDENT"
                        ? "default"
                        : "outline"
                    }
                    onClick={() =>
                      setForm({
                        ...form,
                        audienceType: "ROLE",
                        role: "STUDENT",
                      })
                    }
                  >
                    <GraduationCap className="mr-2 h-4 w-4" />
                    Students
                  </Button>

                  <Button
                    type="button"
                    variant={
                      form.audienceType === "ROLE" && form.role === "TEACHER"
                        ? "default"
                        : "outline"
                    }
                    onClick={() =>
                      setForm({
                        ...form,
                        audienceType: "ROLE",
                        role: "TEACHER",
                      })
                    }
                  >
                    <UserRound className="mr-2 h-4 w-4" />
                    Teachers
                  </Button>
                </div>
              </div>

              <SheetFooter className="pt-5">
                <Button
                  type="submit"
                  className="w-full bg-blue-600"
                  disabled={saving}
                >
                  {saving ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Plus className="mr-2 h-4 w-4" />
                      {sheetMode === "edit" ? "Update Note" : "Publish Note"}
                    </>
                  )}
                </Button>
              </SheetFooter>
            </form>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default AdminDashboard;
