import { Plane, MapPin, Compass, Globe, Car, FileText, Briefcase, Luggage, BookOpen, CreditCard, Map, Anchor } from 'lucide-react';

export default function AnimatedTravelBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px) rotate(0deg); }
          25% { transform: translateY(-20px) translateX(15px) rotate(5deg); }
          50% { transform: translateY(-40px) translateX(0px) rotate(0deg); }
          75% { transform: translateY(-20px) translateX(-15px) rotate(-5deg); }
        }

        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(10deg); }
        }

        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-25px) translateX(20px); }
        }

        @keyframes float-faster {
          0%, 100% { transform: translateY(0px) translateX(0px) rotate(0deg); }
          33% { transform: translateY(-15px) translateX(10px) rotate(-3deg); }
          66% { transform: translateY(-30px) translateX(-10px) rotate(3deg); }
        }

        @keyframes orbit {
          0% { transform: rotate(0deg) translateX(100px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(100px) rotate(-360deg); }
        }

        @keyframes drift {
          0%, 100% { transform: translateX(0px) translateY(0px); }
          50% { transform: translateX(25px) translateY(-20px); }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 7s ease-in-out infinite;
          animation-delay: 1s;
        }

        .animate-float-faster {
          animation: float-faster 5s ease-in-out infinite;
        }

        .animate-orbit {
          animation: orbit 20s linear infinite;
          transform-origin: center;
        }

        .animate-drift {
          animation: drift 9s ease-in-out infinite;
        }
      `}</style>

      <div className="absolute top-20 left-10 opacity-20">
        <div className="animate-float">
          <Plane className="w-12 h-12 text-gold-400 transform -rotate-45" />
        </div>
      </div>

      <div className="absolute top-40 right-20 opacity-15">
        <div className="animate-float-slow">
          <Globe className="w-10 h-10 text-gold-300" />
        </div>
      </div>

      <div className="absolute bottom-40 left-1/4 opacity-20">
        <div className="animate-float-delayed">
          <MapPin className="w-12 h-12 text-gold-400" />
        </div>
      </div>

      <div className="absolute top-1/3 right-1/4 opacity-15">
        <div className="animate-float" style={{ animationDelay: '2s' }}>
          <Compass className="w-10 h-10 text-gold-300 transform rotate-45" />
        </div>
      </div>

      <div className="absolute bottom-20 right-1/3 opacity-20">
        <div className="animate-float-slow" style={{ animationDelay: '3s' }}>
          <Plane className="w-11 h-11 text-gold-400 transform rotate-90" />
        </div>
      </div>

      <div className="absolute top-1/2 left-20 opacity-10">
        <div className="w-32 h-32 relative animate-orbit">
          <MapPin className="absolute w-8 h-8 text-gold-300" />
        </div>
      </div>

      <div className="absolute top-60 left-1/3 opacity-18">
        <div className="animate-float-faster" style={{ animationDelay: '0.5s' }}>
          <Car className="w-11 h-11 text-gold-400" />
        </div>
      </div>

      <div className="absolute bottom-1/3 right-1/4 opacity-15">
        <div className="animate-drift">
          <FileText className="w-10 h-10 text-gold-300" />
        </div>
      </div>

      <div className="absolute top-1/4 right-1/3 opacity-20">
        <div className="animate-float-slow" style={{ animationDelay: '1.5s' }}>
          <BookOpen className="w-12 h-12 text-gold-400" />
        </div>
      </div>

      <div className="absolute bottom-1/4 left-1/2 opacity-15">
        <div className="animate-float" style={{ animationDelay: '3s' }}>
          <Briefcase className="w-10 h-10 text-gold-300" />
        </div>
      </div>

      <div className="absolute top-2/3 right-10 opacity-18">
        <div className="animate-float-delayed" style={{ animationDelay: '2s' }}>
          <Luggage className="w-11 h-11 text-gold-400" />
        </div>
      </div>

      <div className="absolute bottom-1/2 right-1/3 opacity-15">
        <div className="animate-float-faster" style={{ animationDelay: '1s' }}>
          <CreditCard className="w-10 h-10 text-gold-300" />
        </div>
      </div>

      <div className="absolute top-1/3 left-1/2 opacity-20">
        <div className="animate-drift" style={{ animationDelay: '2s' }}>
          <Map className="w-12 h-12 text-gold-400" />
        </div>
      </div>

      <div className="absolute bottom-60 left-1/4 opacity-15">
        <div className="animate-float" style={{ animationDelay: '4s' }}>
          <Anchor className="w-10 h-10 text-gold-300" />
        </div>
      </div>
    </div>
  );
}
