import { useState } from 'react';
import { Calendar, CheckCircle, XCircle, Heart, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';

const Donor = () => {
  const [name, setName] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [location, setLocation] = useState('');
  const [lastDonation, setLastDonation] = useState('');
  const [eligibilityChecked, setEligibilityChecked] = useState(false);
  const [isEligible, setIsEligible] = useState(false);
  const [nextDonationDate, setNextDonationDate] = useState('');

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  const calculateEligibility = () => {
    if (!lastDonation) {
      setIsEligible(true);
      setNextDonationDate('Available now');
      return;
    }

    const lastDate = new Date(lastDonation);
    const today = new Date();
    const daysDiff = Math.floor((today.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
    const eligible = daysDiff >= 90;

    setIsEligible(eligible);
    
    if (eligible) {
      setNextDonationDate('Available now');
    } else {
      const nextDate = new Date(lastDate);
      nextDate.setDate(nextDate.getDate() + 90);
      setNextDonationDate(nextDate.toLocaleDateString());
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !bloodGroup || !location) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    calculateEligibility();
    setEligibilityChecked(true);

    toast({
      title: "Eligibility Checked",
      description: "Your donation eligibility has been calculated.",
    });
  };

  const registerAsDonor = () => {
    toast({
      title: "Registration Successful! 🎉",
      description: "You've been added to our donor database. Lives will be saved because of you!",
    });
  };

  return (
    <div className="min-h-screen bg-secondary-light py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Donor Portal</h1>
          <p className="text-secondary">Check your eligibility and help save lives</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Donor Registration Form */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Heart className="mr-2 h-5 w-5 text-emergency" />
                Donor Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <Input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Blood Group</label>
                  <Select value={bloodGroup} onValueChange={setBloodGroup}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select your blood group" />
                    </SelectTrigger>
                    <SelectContent>
                      {bloodGroups.map((group) => (
                        <SelectItem key={group} value={group}>{group}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Location</label>
                  <Input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="City, State"
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Last Donation Date (Optional)
                  </label>
                  <Input
                    type="date"
                    value={lastDonation}
                    onChange={(e) => setLastDonation(e.target.value)}
                    className="w-full"
                  />
                  <p className="text-xs text-secondary mt-1">
                    Leave blank if you've never donated before
                  </p>
                </div>

                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 font-semibold">
                  <Calendar className="mr-2 h-4 w-4" />
                  Check Eligibility
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Eligibility Results */}
          {eligibilityChecked && (
            <Card className={`border-0 shadow-lg border-l-4 animate-fade-in-up ${
              isEligible ? 'border-l-success' : 'border-l-warning'
            }`}>
              <CardHeader>
                <CardTitle className={`flex items-center ${
                  isEligible ? 'text-success' : 'text-warning'
                }`}>
                  {isEligible ? (
                    <>
                      <CheckCircle className="mr-2 h-5 w-5" />
                      You are Eligible!
                    </>
                  ) : (
                    <>
                      <XCircle className="mr-2 h-5 w-5" />
                      Not Eligible Yet
                    </>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className={`p-4 rounded-lg ${
                  isEligible ? 'bg-success-bg' : 'bg-warning-bg'
                }`}>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <MapPin className={`h-4 w-4 mr-2 ${
                        isEligible ? 'text-success' : 'text-warning'
                      }`} />
                      <span className="font-medium">{name}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="font-medium mr-2">Blood Group:</span>
                      <span className={`px-2 py-1 rounded text-sm ${
                        bloodGroup === 'O-' ? 'bg-emergency text-emergency-foreground' :
                        bloodGroup === 'AB+' ? 'bg-primary text-primary-foreground' :
                        'bg-secondary text-secondary-foreground'
                      }`}>
                        {bloodGroup}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Clock className={`h-4 w-4 mr-2 ${
                        isEligible ? 'text-success' : 'text-warning'
                      }`} />
                      <span>
                        {isEligible ? 'Available for donation' : `Next donation: ${nextDonationDate}`}
                      </span>
                    </div>
                  </div>
                </div>

                {isEligible ? (
                  <div className="space-y-4">
                    <div className="text-sm space-y-2">
                      <p><strong>Donation Guidelines:</strong></p>
                      <ul className="list-disc list-inside space-y-1 text-secondary">
                        <li>Ensure 8+ hours of sleep before donation</li>
                        <li>Eat iron-rich foods 24 hours before</li>
                        <li>Stay hydrated (avoid alcohol)</li>
                        <li>Bring a valid photo ID</li>
                      </ul>
                    </div>
                    <Button 
                      className="w-full bg-success hover:bg-success/90"
                      onClick={registerAsDonor}
                    >
                      Register as Active Donor
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="text-sm">
                      <p className="font-medium mb-2">Why the 90-day wait?</p>
                      <ul className="list-disc list-inside space-y-1 text-secondary">
                        <li>Allows your body to fully replenish blood cells</li>
                        <li>Ensures optimal iron levels for your health</li>
                        <li>Maintains high-quality blood for recipients</li>
                      </ul>
                    </div>
                    <Button variant="outline" className="w-full">
                      Set Reminder for {nextDonationDate}
                    </Button>
                  </div>
                )}

                {/* Universal Donor Info */}
                {bloodGroup === 'O-' && (
                  <div className="bg-emergency-bg p-3 rounded-lg border border-emergency/20">
                    <p className="text-sm text-emergency font-medium">
                      🩸 You are a Universal Donor (O-)! Your blood can help anyone in emergency situations.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Impact Stats */}
        <Card className="mt-8 border-0 shadow-lg bg-gradient-to-r from-primary/5 to-success/5">
          <CardHeader>
            <CardTitle className="text-center">Your Impact Matters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-primary">3</div>
                <p className="text-sm text-secondary">Lives saved per donation</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-success">6</div>
                <p className="text-sm text-secondary">Donations per year possible</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-emergency">18</div>
                <p className="text-sm text-secondary">Lives you can save annually</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Donor;