import { useNavigate } from 'react-router-dom';
import { Heart, Users, Building2, ArrowRight, Activity, Shield, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const Home = () => {
  const navigate = useNavigate();

  const portals = [
    {
      title: 'I am a Patient',
      description: 'Find blood, plasma, or organs quickly',
      icon: Heart,
      path: '/patient',
      color: 'emergency',
      bgGradient: 'from-emergency/10 to-emergency/5',
    },
    {
      title: 'I am a Donor',
      description: 'Check eligibility and save lives',
      icon: Users,
      path: '/donor',
      color: 'success',
      bgGradient: 'from-success/10 to-success/5',
    },
    {
      title: 'I am a Hospital',
      description: 'Manage inventory and emergencies',
      icon: Building2,
      path: '/hospital',
      color: 'primary',
      bgGradient: 'from-primary/10 to-primary/5',
    },
  ];

  const features = [
    {
      icon: Activity,
      title: 'Real-Time Matching',
      description: 'Instant matching between patients and available resources',
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'HIPAA compliant with verified medical institutions',
    },
    {
      icon: Clock,
      title: '24/7 Emergency',
      description: 'Round-the-clock emergency response system',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="hero-gradient text-primary-foreground py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Connecting Patients,<br />
              <span className="text-primary-light">Donors & Hospitals</span><br />
              in Real-Time
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
              Emergency healthcare resource management system that saves lives through 
              instant matching and real-time availability tracking.
            </p>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 border-white/20 hover:bg-white/20 text-white font-semibold px-8 py-3 text-lg"
              onClick={() => navigate('/patient')}
            >
              Get Started <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Portal Cards */}
      <section className="py-16 px-4 bg-secondary-light">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
            Choose Your Portal
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {portals.map((portal, index) => {
              const Icon = portal.icon;
              return (
                <Card
                  key={portal.title}
                  className={`floating-card cursor-pointer border-0 bg-gradient-to-br ${portal.bgGradient} animate-fade-in-up`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => navigate(portal.path)}
                >
                  <CardContent className="p-8 text-center">
                    <div className={`w-16 h-16 mx-auto mb-6 rounded-full bg-${portal.color} flex items-center justify-center shadow-lg`}>
                      <Icon className={`h-8 w-8 text-${portal.color}-foreground`} />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 text-foreground">
                      {portal.title}
                    </h3>
                    <p className="text-secondary mb-6">
                      {portal.description}
                    </p>
                    <Button 
                      className={`w-full bg-${portal.color} hover:bg-${portal.color}/90 text-${portal.color}-foreground font-semibold`}
                    >
                      Access Portal <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
            Why Choose Sanjeevani?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="text-center animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-secondary">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;