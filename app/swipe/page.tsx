"use client";

import { useEffect, useState } from "react";
import SwipeCard from "@/app/components/SwipeCard";

type User = {
  id: string;
  name: string;
  age?: number;
  bio?: string;
  gender?: string;
};

export default function SwipePage() {
  const [users, setUsers] = useState<User[]>([]);
  const [index, setIndex] = useState(0);

  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("token")
      : null;

  const fetchUsers = async () => {
    const res = await fetch("/api/feed", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();
    setUsers(data?.users || []);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const swipe = async (direction: "LEFT" | "RIGHT") => {
    const user = users[index];
    if (!user) return;

    await fetch("/api/swipe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        toUserId: user.id,
        action: direction === "RIGHT" ? "LIKE" : "DISLIKE",
      }),
    });

    setIndex((prev) => prev + 1);
  };

  if (!users.length || index >= users.length) {
    return (
      <div className="flex items-center justify-center h-screen text-xl">
        No more users 💔
      </div>
    );
  }

  return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
    <div className="relative w-80 h-[500px]">
      {users
        .slice(index, index + 3)
        .reverse()
        .map((user, i) => (
          <div
            key={user.id}
            style={{
              transform: `scale(${1 - i * 0.05}) translateY(${i * 10}px)`,
              zIndex: 10 - i,
            }}
            className="absolute w-full"
          >
            <SwipeCard user={user} onSwipe={swipe} />
          </div>
        ))}
    </div>
  </div>
  );
}