import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Label } from "@/components/ui/input";
import {
  CalendarIcon,
  MapPinIcon,
  UsersIcon,
  SendIcon,
  HeartIcon,
  ArrowLeftIcon,
  SparklesIcon,
  UserIcon,
  MessageCircleIcon,
} from "lucide-react";
import { useStories } from "@/context/useStories";

export function SharedStoryPage() {
  const { shareId } = useParams();
  const { getCardByShareId, addPerspective } = useStories();
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const card = getCardByShareId(shareId);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "long",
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

  if (!card) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <Card className="max-w-md mx-auto py-12">
          <CardContent className="pt-6 space-y-4">
            <div className="w-16 h-16 bg-secondary border-3 border-foreground mx-auto flex items-center justify-center">
              <SparklesIcon className="h-8 w-8 text-foreground" />
            </div>
            <h2 className="text-xl font-black">Story Not Found</h2>
            <p className="text-muted-foreground">
              This shared story link is invalid or the story no longer exists.
            </p>
            <Link to="/login">
              <Button variant="outline" className="gap-2 mt-2">
                <ArrowLeftIcon className="h-4 w-4" />
                Go to App
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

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
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-3xl">
      {/* Story Card */}
      <Card className="overflow-hidden mb-8">
        {/* Hero image */}
        <div className="relative h-64 sm:h-80 border-b-3 border-foreground">
          <img
            src={card.image}
            alt={card.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <h1 className="text-2xl sm:text-3xl font-black mb-2">{card.title}</h1>
            <div className="flex items-center gap-4 text-white/80 text-sm">
              <div className="flex items-center gap-1.5">
                <CalendarIcon className="h-4 w-4" />
                {formatDate(card.date)}
              </div>
              {card.location && (
                <div className="flex items-center gap-1.5">
                  <MapPinIcon className="h-4 w-4" />
                  {card.location}
                </div>
              )}
            </div>
          </div>
        </div>

        {card.description && (
          <CardContent className="p-6">
            <p className="text-foreground/90 leading-relaxed">{card.description}</p>
          </CardContent>
        )}
      </Card>

      {/* Perspectives Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <UsersIcon className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-bold">Perspectives</h2>
          <span className="text-sm text-muted-foreground">
            ({perspectives.length})
          </span>
        </div>

        {/* Existing perspectives */}
        {perspectives.length > 0 ? (
          <div className="space-y-4">
            {perspectives.map((p) => (
              <Card key={p.id} className="overflow-hidden">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 border-3 border-foreground flex items-center justify-center text-sm font-bold shrink-0 ${getColor(p.name)}`}>
                      {p.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2 mb-1">
                        <span className="font-semibold text-sm">{p.name}</span>
                        {p.relation && (
                          <span className="text-xs text-muted-foreground">
                            {p.relation}
                          </span>
                        )}
                        <span className="text-xs text-muted-foreground ml-auto shrink-0">
                          {formatDate(p.createdAt)}
                        </span>
                      </div>
                      <p className="text-sm text-foreground/85 leading-relaxed">
                        {p.text}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="text-center py-10">
            <CardContent>
              <HeartIcon className="h-10 w-10 mx-auto text-muted-foreground/30 mb-3" />
              <p className="text-muted-foreground">
                No perspectives yet. Be the first to share how you remember this moment!
              </p>
            </CardContent>
          </Card>
        )}

        {/* Add perspective form */}
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <MessageCircleIcon className="h-4 w-4 text-primary" />
              Share your perspective
            </h3>

            {submitted && (
              <div className="bg-green-50 border border-green-200 text-green-700 rounded-lg p-3 mb-4 text-sm flex items-center gap-2">
                <HeartIcon className="h-4 w-4" />
                Thank you for sharing your perspective!
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="s-name" className="text-sm">
                    <span className="flex items-center gap-1.5">
                      <UserIcon className="h-3.5 w-3.5 text-muted-foreground" />
                      Your name <span className="text-destructive">*</span>
                    </span>
                  </Label>
                  <Input
                    id="s-name"
                    type="text"
                    placeholder="What's your name?"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="s-relation" className="text-sm">
                    Relationship
                  </Label>
                  <Input
                    id="s-relation"
                    type="text"
                    placeholder="e.g. Sister, Best Friend, Colleague"
                    value={relation}
                    onChange={(e) => setRelation(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="s-text" className="text-sm">
                  Your memory of this moment <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="s-text"
                  placeholder="How do you remember this moment? What made it special for you?"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  rows={4}
                  required
                />
              </div>
              <Button
                type="submit"
                disabled={!name.trim() || !text.trim()}
                className="w-full sm:w-auto gap-2"
              >
                <SendIcon className="h-4 w-4" />
                Share Perspective
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
