
import Button from  "./components/Button";
import Card from "./components/Card";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-start pt-32 h-screen bg-gradient-to-b from-pink-400 to-orange-300 text-white">
      
      <h1 className="text-5xl font-bold mb-4">
        HeartSync <span className="animate-heartbeat inline-block drop-shadow-[0_0_10px_rgba(255,0,100,0.7)]">❤️</span>
      </h1>

      <p className="text-lg mb-8 opacity-90">
        Find your perfect match
      </p>

      <div className="flex gap-4">
        <Button href="/signup" variant="primary">
          Sign Up
        </Button>

        <Button href="/login" variant="outline">
          Login
        </Button>
      </div>

      <div className="mt-12">
        <Card title="Why choose us?">
          <p>Smart matching. Real connections.</p>
        </Card>
      </div>

    </main>
  );
}