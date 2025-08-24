import { useState } from 'react';
import { CheckCircle, Clock, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';

type MatchStatus = 'pending' | 'matched' | 'completed';

const Patient = () => {
  const [need, setNeed] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [urgency, setUrgency] = useState('');
  const [status, setStatus] = useState<MatchStatus>('pending');
  const [showMatch, setShowMatch] = useState(false);

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const urgencyLevels = ['Low', 'Medium', 'High', 'Critical'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!need || !bloodGroup || !urgency) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    // Simulate finding a match
    setShowMatch(true);
    setStatus('matched');
    toast({
      title: "✅ Match Found!",
      description: "We found a suitable match at City General Hospital.",
      variant: "default"
    });
  };

  const steps = [
    { id: 'pending', label: 'Request Submitted', completed: true },
    { id: 'matched', label: 'Match Found', completed: status === 'matched' || status === 'completed' },
    { id: 'completed', label: 'Process Complete', completed: status === 'completed' },
  ];

  return (
    <div className="min-h-screen bg-secondary-light py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Patient Portal</h1>
          <p className="text-secondary">Find the healthcare resources you need quickly</p>
        </div>

        {/* Progress Tracker */}
        <Card className="mb-8 border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-center">Request Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center relative">
              {/* Progress Line */}
              <div className="absolute top-4 left-0 w-full h-0.5 bg-card-border"></div>
              <div 
                className={`absolute top-4 left-0 h-0.5 bg-primary transition-all duration-1000 ${
                  status === 'matched' ? 'w-1/2' : status === 'completed' ? 'w-full' : 'w-0'
                }`}
              ></div>
              
              {steps.map((step, index) => (
                <div key={step.id} className="flex flex-col items-center relative z-10">
                  <div className={`progress-step w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step.completed ? 'active' : 'bg-card-border text-secondary'
                  }`}>
                    {step.completed ? <CheckCircle className="h-4 w-4" /> : index + 1}
                  </div>
                  <span className="text-xs mt-2 text-center max-w-20">{step.label}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Request Form */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Submit Your Request</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">What do you need?</label>
                  <Select value={need} onValueChange={setNeed}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select resource type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="blood">Blood</SelectItem>
                      <SelectItem value="plasma">Plasma</SelectItem>
                      <SelectItem value="platelets">Platelets</SelectItem>
                      <SelectItem value="kidney">Kidney</SelectItem>
                      <SelectItem value="liver">Liver</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Blood Group</label>
                  <Select value={bloodGroup} onValueChange={setBloodGroup}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select blood group" />
                    </SelectTrigger>
                    <SelectContent>
                      {bloodGroups.map((group) => (
                        <SelectItem key={group} value={group}>{group}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Urgency Level</label>
                  <Select value={urgency} onValueChange={setUrgency}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select urgency" />
                    </SelectTrigger>
                    <SelectContent>
                      {urgencyLevels.map((level) => (
                        <SelectItem 
                          key={level} 
                          value={level}
                          className={level === 'Critical' ? 'text-emergency' : ''}
                        >
                          {level}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 font-semibold">
                  Find Match
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Match Results */}
          {showMatch && (
            <Card className="border-0 shadow-lg border-l-4 border-l-success animate-fade-in-up">
              <CardHeader>
                <CardTitle className="flex items-center text-success">
                  <CheckCircle className="mr-2 h-5 w-5" />
                  Match Found!
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-success-bg p-4 rounded-lg">
                  <h3 className="font-semibold text-lg mb-2">City General Hospital</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2 text-success" />
                      <span>2.1 km away • 15 mins</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2 text-success" />
                      <span>Available now</span>
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-4 w-4 mr-2 text-success" />
                      <span>Emergency: +91-8888-999999</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-sm"><strong>Resource:</strong> {need} ({bloodGroup})</p>
                  <p className="text-sm"><strong>Units Available:</strong> 8 units</p>
                  <p className="text-sm"><strong>Contact Person:</strong> Dr. Sarah Johnson</p>
                </div>

                <Button 
                  className="w-full bg-success hover:bg-success/90"
                  onClick={() => {
                    setStatus('completed');
                    toast({
                      title: "Request Completed",
                      description: "Thank you! Your request has been processed successfully.",
                    });
                  }}
                >
                  Confirm & Proceed
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Patient;