import Button from "../components/Button";
import Input from "../components/Input";
export default function Signup() {
  return (
    <main className="flex items-center justify-center h-screen bg-gradient-to-b from-pink-400 to-orange-300 relative">
      
      <Button href="/" variant="outline" className="absolute top-5 right-5">
        ← Back
      </Button>

      <div className="bg-white p-8 rounded-3xl shadow-xl w-80 text-center hover:scale-105 transition-all duration-300 text-black">
        
        <h1 className="text-3xl font-bold mb-4">Join the fun 💖</h1>
        <p className="text-gray-500 mb-6">Create your account</p>

        <Input placeholder="Your Name" />
        <Input type="email" placeholder="Email" />
        <Input type="password" placeholder="Password" />

        <Button href="#" variant="pink">
          Sign Up 🎉
        </Button>

      </div>
    </main>
  );
}