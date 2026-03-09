import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Label } from "@/components/ui/input";
import {
  UsersIcon,
  SendIcon,
  TrashIcon,
  ShareIcon,
  CheckIcon,
  CopyIcon,
  MessageCircleIcon,
  UserIcon,
  HeartIcon,
} from "lucide-react";
import { useStories } from "@/context/useStories";

export function PerspectivesDialog({ isOpen, onClose, card }) {
  const { addPerspective, deletePerspective } = useStories();
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  if (!card) return null;

  const perspectives = card.perspectives || [];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;

    addPerspective(card.id, {
      name: name.trim(),
      relation: relation.trim(),
      text: text.trim(),
    });

    setName("");
    setRelation("");
    setText("");
  };

  const shareUrl = `${window.location.origin}/shared/${card.shareId}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = shareUrl;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const relationColors = [
    "bg-blue-100 text-blue-700",
    "bg-green-100 text-green-700",
    "bg-purple-100 text-purple-700",
    "bg-amber-100 text-amber-700",
    "bg-rose-100 text-rose-700",
    "bg-teal-100 text-teal-700",
  ];

  const getColor = (name) => {
    const index = name.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0) % relationColors.length;
    return relationColors[index];
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <UsersIcon className="h-5 w-5 text-primary" />
            Perspectives
          </DialogTitle>
          <DialogDescription>
            How others remember "{card.title}"
          </DialogDescription>
        </DialogHeader>

        {/* Share link section */}
        <div className="bg-secondary/30 border-3 border-foreground p-4 space-y-2">
          <div className="flex items-center gap-2 text-sm font-medium">
            <ShareIcon className="h-4 w-4 text-primary" />
            Invite others to share their perspective
          </div>
          <div className="flex items-center gap-2">
            <Input
              value={shareUrl}
              readOnly
              className="text-xs bg-background"
              onClick={(e) => e.target.select()}
            />
            <Button
              type="button"
              size="sm"
              variant={copied ? "default" : "outline"}
              onClick={handleCopyLink}
              className="shrink-0 gap-1.5"
            >
              {copied ? (
                <>
                  <CheckIcon className="h-3.5 w-3.5" />
                  Copied
                </>
              ) : (
                <>
                  <CopyIcon className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Share this link with friends & family so they can add their memory of this moment.
          </p>
        </div>

        {/* Existing perspectives */}
        {perspectives.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <MessageCircleIcon className="h-4 w-4" />
              {perspectives.length} {perspectives.length === 1 ? "perspective" : "perspectives"}
            </div>
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {perspectives.map((p) => (
                <div
                  key={p.id}
                  className="relative group bg-muted/30 border-3 border-foreground p-4 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 border-2 border-foreground flex items-center justify-center text-xs font-bold ${getColor(p.name)}`}>
                        {p.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <span className="font-medium text-sm">{p.name}</span>
                        {p.relation && (
                          <span className="ml-2 text-xs text-muted-foreground">
                            ({p.relation})
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        {formatDate(p.createdAt)}
                      </span>
                      <button
                        onClick={() => deletePerspective(card.id, p.id)}
                        className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition-all"
                      >
                        <TrashIcon className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-foreground/90 leading-relaxed pl-10">
                    {p.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {perspectives.length === 0 && (
          <div className="text-center py-6">
            <HeartIcon className="h-10 w-10 mx-auto text-muted-foreground/30 mb-3" />
            <p className="text-sm text-muted-foreground">
              No perspectives yet. Be the first to share how you remember this moment!
            </p>
          </div>
        )}

        {/* Add perspective form */}
        <div className="border-t-3 border-foreground pt-4">
          <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
            <UserIcon className="h-4 w-4 text-muted-foreground" />
            Add a perspective
          </h4>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label htmlFor="p-name" className="text-xs">
                  Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="p-name"
                  type="text"
                  placeholder="Who are you?"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="p-relation" className="text-xs">
                  Relation
                </Label>
                <Input
                  id="p-relation"
                  type="text"
                  placeholder="e.g. Sister, Friend"
                  value={relation}
                  onChange={(e) => setRelation(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-1">
              <Label htmlFor="p-text" className="text-xs">
                Your perspective <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="p-text"
                placeholder="How do you remember this moment?"
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={3}
                required
              />
            </div>
            <Button
              type="submit"
              size="sm"
              disabled={!name.trim() || !text.trim()}
              className="w-full gap-2"
            >
              <SendIcon className="h-3.5 w-3.5" />
              Share Perspective
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
