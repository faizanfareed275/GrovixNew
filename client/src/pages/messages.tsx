import { useState, useRef, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Search,
  Send,
  MoreVertical,
  Phone,
  Video,
  Paperclip,
  Smile,
  Check,
  CheckCheck,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Message, User } from "@shared/schema";

interface Conversation {
  id: string;
  user: Partial<User>;
  lastMessage: string;
  timestamp: Date;
  unread: number;
  isOnline: boolean;
}

const mockConversations: Conversation[] = [
  {
    id: "1",
    user: { id: "1", name: "Alex Chen", username: "alexdev", avatarUrl: null, role: "recruiter" },
    lastMessage: "Thanks for applying! Can we schedule a call?",
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    unread: 2,
    isOnline: true,
  },
  {
    id: "2",
    user: { id: "2", name: "Sarah Miller", username: "sarahcodes", avatarUrl: null, role: "mentor" },
    lastMessage: "Great progress on your challenge submission!",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    unread: 0,
    isOnline: true,
  },
  {
    id: "3",
    user: { id: "3", name: "Mike Johnson", username: "mikej", avatarUrl: null, role: "recruiter" },
    lastMessage: "We'd love to have you on the team",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
    unread: 1,
    isOnline: false,
  },
  {
    id: "4",
    user: { id: "4", name: "Emma Wilson", username: "emmaw", avatarUrl: null, role: "user" },
    lastMessage: "Did you see the new challenge?",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48),
    unread: 0,
    isOnline: false,
  },
];

const mockMessages: { id: string; content: string; senderId: string; timestamp: Date; isRead: boolean }[] = [
  { id: "1", content: "Hi! I reviewed your profile and I'm impressed with your skills.", senderId: "1", timestamp: new Date(Date.now() - 1000 * 60 * 60), isRead: true },
  { id: "2", content: "Thank you! I'm very interested in the position.", senderId: "me", timestamp: new Date(Date.now() - 1000 * 60 * 55), isRead: true },
  { id: "3", content: "Great! Your experience with React and TypeScript is exactly what we're looking for.", senderId: "1", timestamp: new Date(Date.now() - 1000 * 60 * 50), isRead: true },
  { id: "4", content: "I noticed you've completed several challenges on the platform too.", senderId: "1", timestamp: new Date(Date.now() - 1000 * 60 * 45), isRead: true },
  { id: "5", content: "Yes, I've been focusing on improving my skills here. It's been a great learning experience.", senderId: "me", timestamp: new Date(Date.now() - 1000 * 60 * 30), isRead: true },
  { id: "6", content: "Thanks for applying! Can we schedule a call?", senderId: "1", timestamp: new Date(Date.now() - 1000 * 60 * 5), isRead: false },
];

function formatTime(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (minutes < 1) return "Now";
  if (minutes < 60) return `${minutes}m`;
  if (hours < 24) return `${hours}h`;
  if (days < 7) return `${days}d`;
  return date.toLocaleDateString();
}

function ConversationItem({
  conversation,
  isActive,
  onClick,
}: {
  conversation: Conversation;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all text-left ${
        isActive
          ? "bg-neon-blue/10 border border-neon-blue/30"
          : "hover-elevate"
      }`}
      data-testid={`conversation-${conversation.id}`}
    >
      <div className="relative">
        <Avatar className="h-12 w-12">
          <AvatarImage src={conversation.user.avatarUrl || undefined} />
          <AvatarFallback className="bg-neon-purple/20 text-neon-purple">
            {conversation.user.name?.charAt(0)}
          </AvatarFallback>
        </Avatar>
        {conversation.isOnline && (
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-status-online rounded-full ring-2 ring-background" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="font-semibold truncate">{conversation.user.name}</span>
          <span className="text-xs text-muted-foreground flex-shrink-0">
            {formatTime(conversation.timestamp)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage}</p>
          {conversation.unread > 0 && (
            <Badge className="h-5 min-w-[20px] flex items-center justify-center bg-neon-blue text-white text-xs px-1.5">
              {conversation.unread}
            </Badge>
          )}
        </div>
      </div>
    </button>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-4 py-2">
      <span className="w-2 h-2 rounded-full bg-muted-foreground animate-typing" style={{ animationDelay: "0ms" }} />
      <span className="w-2 h-2 rounded-full bg-muted-foreground animate-typing" style={{ animationDelay: "150ms" }} />
      <span className="w-2 h-2 rounded-full bg-muted-foreground animate-typing" style={{ animationDelay: "300ms" }} />
    </div>
  );
}

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(
    mockConversations[0]
  );
  const [message, setMessage] = useState("");
  const [showMobileChat, setShowMobileChat] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedConversation]);

  const handleSend = () => {
    if (!message.trim()) return;
    setMessage("");
  };

  const handleConversationClick = (conversation: Conversation) => {
    setSelectedConversation(conversation);
    setShowMobileChat(true);
  };

  return (
    <div className="container mx-auto px-0 md:px-4 py-0 md:py-8 h-[calc(100vh-4rem)] md:h-auto">
      <div className="flex h-full md:h-[calc(100vh-12rem)] bg-card/80 backdrop-blur-sm border-0 md:border md:border-border md:rounded-lg overflow-hidden">
        <div
          className={`w-full md:w-80 lg:w-96 border-r border-border flex-shrink-0 ${
            showMobileChat ? "hidden md:flex" : "flex"
          } flex-col`}
        >
          <div className="p-4 border-b border-border">
            <h2 className="font-display text-xl font-semibold mb-4">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search conversations..."
                className="pl-10 bg-muted/50"
                data-testid="input-search-messages"
              />
            </div>
          </div>
          <ScrollArea className="flex-1">
            <div className="p-2 space-y-1">
              {mockConversations.map((conversation) => (
                <ConversationItem
                  key={conversation.id}
                  conversation={conversation}
                  isActive={selectedConversation?.id === conversation.id}
                  onClick={() => handleConversationClick(conversation)}
                />
              ))}
            </div>
          </ScrollArea>
        </div>

        <div
          className={`flex-1 flex flex-col ${
            showMobileChat ? "flex" : "hidden md:flex"
          }`}
        >
          {selectedConversation ? (
            <>
              <div className="flex items-center justify-between gap-4 p-4 border-b border-border">
                <div className="flex items-center gap-3">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden"
                    onClick={() => setShowMobileChat(false)}
                    data-testid="button-back"
                  >
                    <ArrowLeft className="h-5 w-5" />
                  </Button>
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={selectedConversation.user.avatarUrl || undefined} />
                    <AvatarFallback className="bg-neon-purple/20 text-neon-purple">
                      {selectedConversation.user.name?.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{selectedConversation.user.name}</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      {selectedConversation.isOnline ? (
                        <>
                          <span className="w-2 h-2 rounded-full bg-status-online" />
                          Online
                        </>
                      ) : (
                        "Offline"
                      )}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" data-testid="button-call">
                    <Phone className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" data-testid="button-video">
                    <Video className="h-5 w-5" />
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" data-testid="button-more">
                        <MoreVertical className="h-5 w-5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>View Profile</DropdownMenuItem>
                      <DropdownMenuItem>Mute Notifications</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">Block User</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>

              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {mockMessages.map((msg) => {
                    const isMine = msg.senderId === "me";
                    return (
                      <div
                        key={msg.id}
                        className={`flex ${isMine ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${
                            isMine
                              ? "gradient-neon text-white rounded-br-sm"
                              : "bg-muted rounded-bl-sm"
                          }`}
                        >
                          <p>{msg.content}</p>
                          <div
                            className={`flex items-center gap-1 mt-1 text-xs ${
                              isMine ? "text-white/70 justify-end" : "text-muted-foreground"
                            }`}
                          >
                            <span>{formatTime(msg.timestamp)}</span>
                            {isMine && (
                              msg.isRead ? (
                                <CheckCheck className="h-3 w-3" />
                              ) : (
                                <Check className="h-3 w-3" />
                              )
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              <div className="p-4 border-t border-border">
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" data-testid="button-attach">
                    <Paperclip className="h-5 w-5" />
                  </Button>
                  <Input
                    placeholder="Type a message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    className="flex-1 bg-muted/50"
                    data-testid="input-message"
                  />
                  <Button variant="ghost" size="icon" data-testid="button-emoji">
                    <Smile className="h-5 w-5" />
                  </Button>
                  <Button
                    size="icon"
                    className="gradient-neon text-white"
                    onClick={handleSend}
                    disabled={!message.trim()}
                    data-testid="button-send"
                  >
                    <Send className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-4">
                  <Send className="h-10 w-10 text-muted-foreground/30" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-2">Your Messages</h3>
                <p className="text-muted-foreground">
                  Select a conversation to start chatting
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
