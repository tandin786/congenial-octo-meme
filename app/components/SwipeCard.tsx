"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";

type User = {
  id: string;
  name: string;
  age?: number;
  bio?: string;
  gender?: string;
};

export default function SwipeCard({
  user,
  onSwipe,
}: {
  user: User;
  onSwipe: (direction: "LEFT" | "RIGHT") => void;
}) {
  const x = useMotionValue(0);

  // rotation effect while dragging
  const rotate = useTransform(x, [-200, 200], [-20, 20]);

  // opacity overlays
  const likeOpacity = useTransform(x, [0, 150], [0, 1]);
  const nopeOpacity = useTransform(x, [-150, 0], [1, 0]);

  return (
    <motion.div
      style={{ x, rotate }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={(event, info) => {
        if (info.offset.x > 120) {
          onSwipe("RIGHT");
        } else if (info.offset.x < -120) {
          onSwipe("LEFT");
        }
      }}
      className="absolute w-80 h-[500px] bg-white rounded-3xl shadow-2xl p-6 cursor-grab active:cursor-grabbing overflow-hidden"
    >
      {/* LIKE overlay */}
      <motion.div
        style={{ opacity: likeOpacity }}
        className="absolute top-10 left-6 text-green-500 text-3xl font-bold border-4 border-green-500 px-4 py-1 rotate-[-20deg]"
      >
        LIKE
      </motion.div>

      {/* NOPE overlay */}
      <motion.div
        style={{ opacity: nopeOpacity }}
        className="absolute top-10 right-6 text-red-500 text-3xl font-bold border-4 border-red-500 px-4 py-1 rotate-[20deg]"
      >
        NOPE
      </motion.div>

      {/* Profile content */}
      <div className="flex flex-col items-center justify-center h-full text-center">
        <h2 className="text-3xl font-bold">{user.name}</h2>

        <p className="text-gray-500 mt-1">{user.age ?? "N/A"}</p>

        <p className="mt-4 text-gray-700">{user.bio ?? "No bio yet"}</p>

        <p className="text-sm text-gray-400 mt-2">{user.gender}</p>
      </div>
    </motion.div>
  );
}