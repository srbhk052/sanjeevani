import { useState, useEffect } from 'react';
import { Plus, AlertTriangle, Package, TrendingUp, TrendingDown, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { toast } from '@/hooks/use-toast';

interface StockItem {
  id: string;
  type: string;
  bloodGroup?: string;
  units: number;
  expiryDate: string;
  status: 'good' | 'low' | 'critical';
}

const Hospital = () => {
  const [stockItems, setStockItems] = useState<StockItem[]>([
    { id: '1', type: 'Blood', bloodGroup: 'O-', units: 2, expiryDate: '2024-09-15', status: 'critical' },
    { id: '2', type: 'Blood', bloodGroup: 'A+', units: 15, expiryDate: '2024-09-20', status: 'good' },
    { id: '3', type: 'Plasma', bloodGroup: 'AB+', units: 8, expiryDate: '2024-09-18', status: 'good' },
    { id: '4', type: 'Platelets', bloodGroup: 'B+', units: 5, expiryDate: '2024-08-30', status: 'low' },
  ]);
  
  const [newItem, setNewItem] = useState({
    type: '',
    bloodGroup: '',
    units: '',
    expiryDate: ''
  });

  const [showEmergencyAlert, setShowEmergencyAlert] = useState(false);

  const resourceTypes = ['Blood', 'Plasma', 'Platelets', 'Kidney', 'Liver', 'Heart'];
  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  // Check for critical stock levels
  useEffect(() => {
    const criticalItems = stockItems.filter(item => item.status === 'critical');
    setShowEmergencyAlert(criticalItems.length > 0);
  }, [stockItems]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'text-emergency bg-emergency-bg';
      case 'low': return 'text-warning bg-warning-bg';
      default: return 'text-success bg-success-bg';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'critical': return <TrendingDown className="h-4 w-4" />;
      case 'low': return <TrendingDown className="h-4 w-4" />;
      default: return <TrendingUp className="h-4 w-4" />;
    }
  };

  const handleAddStock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.type || !newItem.units || !newItem.expiryDate) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    const units = parseInt(newItem.units);
    let status: 'good' | 'low' | 'critical' = 'good';
    
    if (units <= 2) status = 'critical';
    else if (units <= 5) status = 'low';

    const stockItem: StockItem = {
      id: Date.now().toString(),
      type: newItem.type,
      bloodGroup: ['Blood', 'Plasma', 'Platelets'].includes(newItem.type) ? newItem.bloodGroup : undefined,
      units,
      expiryDate: newItem.expiryDate,
      status
    };

    setStockItems(prev => [...prev, stockItem]);
    setNewItem({ type: '', bloodGroup: '', units: '', expiryDate: '' });

    toast({
      title: "Stock Updated",
      description: `Added ${units} units of ${newItem.type} to inventory.`,
    });
  };

  const updateStock = (id: string, newUnits: number) => {
    setStockItems(prev => prev.map(item => {
      if (item.id === id) {
        let status: 'good' | 'low' | 'critical' = 'good';
        if (newUnits <= 2) status = 'critical';
        else if (newUnits <= 5) status = 'low';
        
        return { ...item, units: newUnits, status };
      }
      return item;
    }));

    toast({
      title: "Stock Updated",
      description: "Inventory levels have been updated.",
    });
  };

  const criticalCount = stockItems.filter(item => item.status === 'critical').length;
  const lowCount = stockItems.filter(item => item.status === 'low').length;
  const totalItems = stockItems.length;

  return (
    <div className="min-h-screen bg-secondary-light py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Hospital Dashboard</h1>
          <p className="text-secondary">Manage inventory and emergency resources</p>
        </div>

        {/* Emergency Alert Banner */}
        {showEmergencyAlert && (
          <Card className="emergency-banner border-0 shadow-lg mb-6 animate-emergency-pulse">
            <CardContent className="p-4">
              <div className="flex items-center justify-between text-emergency-foreground">
                <div className="flex items-center">
                  <AlertTriangle className="h-6 w-6 mr-3 animate-pulse" />
                  <div>
                    <h3 className="font-bold text-lg">⚠ URGENT: Critical Stock Levels Detected</h3>
                    <p className="text-sm opacity-90">
                      O- Blood and other critical resources needed immediately!
                    </p>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  className="bg-white/20 border-white/30 hover:bg-white/30 text-emergency-foreground"
                >
                  Contact Blood Bank
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-secondary text-sm">Total Items</p>
                  <p className="text-2xl font-bold text-foreground">{totalItems}</p>
                </div>
                <Package className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-secondary text-sm">Critical Stock</p>
                  <p className="text-2xl font-bold text-emergency">{criticalCount}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-emergency" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-secondary text-sm">Low Stock</p>
                  <p className="text-2xl font-bold text-warning">{lowCount}</p>
                </div>
                <TrendingDown className="h-8 w-8 text-warning" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-secondary text-sm">Good Stock</p>
                  <p className="text-2xl font-bold text-success">{totalItems - criticalCount - lowCount}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Add Stock Form */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Plus className="mr-2 h-5 w-5" />
                Add/Update Stock
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddStock} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Resource Type</label>
                  <Select value={newItem.type} onValueChange={(value) => setNewItem(prev => ({ ...prev, type: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select resource" />
                    </SelectTrigger>
                    <SelectContent>
                      {resourceTypes.map((type) => (
                        <SelectItem key={type} value={type}>{type}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {['Blood', 'Plasma', 'Platelets'].includes(newItem.type) && (
                  <div>
                    <label className="block text-sm font-medium mb-2">Blood Group</label>
                    <Select value={newItem.bloodGroup} onValueChange={(value) => setNewItem(prev => ({ ...prev, bloodGroup: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select blood group" />
                      </SelectTrigger>
                      <SelectContent>
                        {bloodGroups.map((group) => (
                          <SelectItem key={group} value={group}>{group}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium mb-2">Units Available</label>
                  <Input
                    type="number"
                    value={newItem.units}
                    onChange={(e) => setNewItem(prev => ({ ...prev, units: e.target.value }))}
                    placeholder="Enter number of units"
                    min="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Expiry Date</label>
                  <Input
                    type="date"
                    value={newItem.expiryDate}
                    onChange={(e) => setNewItem(prev => ({ ...prev, expiryDate: e.target.value }))}
                  />
                </div>

                <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                  Add to Inventory
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Current Stock Table */}
          <Card className="lg:col-span-2 border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Building2 className="mr-2 h-5 w-5" />
                Current Inventory
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Type</TableHead>
                      <TableHead>Blood Group</TableHead>
                      <TableHead>Units</TableHead>
                      <TableHead>Expiry</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {stockItems.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="font-medium">{item.type}</TableCell>
                        <TableCell>
                          {item.bloodGroup ? (
                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                              item.bloodGroup === 'O-' ? 'bg-emergency text-emergency-foreground' :
                              'bg-primary text-primary-foreground'
                            }`}>
                              {item.bloodGroup}
                            </span>
                          ) : '-'}
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            value={item.units}
                            onChange={(e) => updateStock(item.id, parseInt(e.target.value) || 0)}
                            className="w-20"
                            min="0"
                          />
                        </TableCell>
                        <TableCell className="text-sm">{item.expiryDate}</TableCell>
                        <TableCell>
                          <span className={`px-2 py-1 rounded text-xs font-medium flex items-center gap-1 w-fit ${getStatusColor(item.status)}`}>
                            {getStatusIcon(item.status)}
                            {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                          </span>
                        </TableCell>
                        <TableCell>
                          {item.status === 'critical' && (
                            <Button size="sm" variant="outline" className="text-emergency border-emergency hover:bg-emergency-bg">
                              Request
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Hospital;