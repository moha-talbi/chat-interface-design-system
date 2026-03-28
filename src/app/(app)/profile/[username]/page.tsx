"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { users as mockUsers } from "@/lib/mock-data";
import UserCard from "@/components/ui/UserCard";
import UserInfoLine from "@/components/microComponents/UserInfoLine";

interface PublicProfile {
  id: string;
  username: string;
  displayName: string | null;
  bio: string | null;
  avatar: string | null;
  onlineStatus: string;
  location: string | null;
  dateOfBirth: string | null;
  gender: string | null;
  createdAt: string;
}

export default function FriendProfilePage() {
  const params = useParams();
  const username = params?.username as string;

  const [profile, setProfile] = useState<PublicProfile | null>(null);
  const [error, setError]     = useState("");

  useEffect(() => {
    if (!username) return;
    
    const user = mockUsers.find((u) => u.username === username);
    
    if (user) {
      setProfile({
        id: user.id,
        username: user.username,
        displayName: user.displayName,
        bio: user.bio || null,
        avatar: user.avatar,
        onlineStatus: user.onlineStatus || 'offline',
        location: user.location || null,
        dateOfBirth: user.dateOfBirth || null,
        gender: user.gender || null,
        createdAt: new Date().toISOString(), // Mock created date
      });
    } else {
      setError("User not found.");
    }
  }, [username]);

  if (error)   return <div className="text-white/40 text-center mt-20">{error}</div>;
  if (!profile) return null;

  const statusDisplay =
    profile.onlineStatus === "online" ? "🟢 Online" : "⚫ Offline";

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')}/${d.getFullYear()}`;
  };

  return (
    <div className="w-full max-w-2xl">
      <UserCard
        AvatarUrl={profile.avatar ?? ''}
        isUserProfile={true}
        title={profile.username}
        subtitle={profile.displayName || profile.username}
      >
        <div className="flex flex-col gap-4 px-4 mb-10">
          {profile.displayName  && <UserInfoLine title="Full Name"     value={profile.displayName} />}
          {profile.location     && <UserInfoLine title="City"          value={profile.location} />}
          {profile.dateOfBirth  && <UserInfoLine title="Date of Birth" value={formatDate(profile.dateOfBirth)} />}
          {profile.gender       && <UserInfoLine title="Gender"        value={profile.gender} />}
          {profile.bio          && <UserInfoLine title="Bio"           value={profile.bio} />}
          <UserInfoLine title="Status" value={statusDisplay} />
          <UserInfoLine
            title="Member Since"
            value={new Date(profile.createdAt).toLocaleDateString("en-GB", {
              year: "numeric", month: "long", day: "numeric",
            })}
          />
        </div>
      </UserCard>
    </div>
  );
}
