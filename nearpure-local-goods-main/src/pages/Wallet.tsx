import { useState, useEffect } from 'react';
import { Wallet as WalletIcon, Plus, Gift, TrendingUp, Clock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface Transaction {
  id: string;
  type: 'earn' | 'redeem' | 'expire';
  amount: number;
  description: string;
  date: Date;
}

const Wallet = () => {
  const [balance, setBalance] = useState(0);
  const [points, setPoints] = useState(0);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    // Load from localStorage
    const savedBalance = localStorage.getItem('wallet_balance');
    const savedPoints = localStorage.getItem('wallet_points');
    const savedTransactions = localStorage.getItem('wallet_transactions');

    if (savedBalance) setBalance(parseFloat(savedBalance));
    if (savedPoints) setPoints(parseFloat(savedPoints));
    if (savedTransactions) setTransactions(JSON.parse(savedTransactions));
  }, []);

  const saveToStorage = (newBalance: number, newPoints: number, newTransactions: Transaction[]) => {
    localStorage.setItem('wallet_balance', newBalance.toString());
    localStorage.setItem('wallet_points', newPoints.toString());
    localStorage.setItem('wallet_transactions', JSON.stringify(newTransactions));
  };

  const addPoints = (amount: number) => {
    const newPoints = points + amount;
    const transaction: Transaction = {
      id: Date.now().toString(),
      type: 'earn',
      amount,
      description: `Earned ${amount} points`,
      date: new Date()
    };
    const newTransactions = [transaction, ...transactions].slice(0, 10);
    
    setPoints(newPoints);
    setTransactions(newTransactions);
    saveToStorage(balance, newPoints, newTransactions);
    
    toast({
      title: "Points added!",
      description: `You earned ${amount} reward points`,
    });
  };

  const redeemPoints = (amount: number) => {
    if (points < amount) {
      toast({
        title: "Insufficient points",
        description: `You need ${amount} points to redeem`,
        variant: "destructive"
      });
      return;
    }

    const newPoints = points - amount;
    const cashValue = amount * 0.5; // 1 point = ₹0.50
    const newBalance = balance + cashValue;
    
    const transaction: Transaction = {
      id: Date.now().toString(),
      type: 'redeem',
      amount,
      description: `Redeemed ${amount} points for ₹${cashValue}`,
      date: new Date()
    };
    const newTransactions = [transaction, ...transactions].slice(0, 10);
    
    setPoints(newPoints);
    setBalance(newBalance);
    setTransactions(newTransactions);
    saveToStorage(newBalance, newPoints, newTransactions);
    
    toast({
      title: "Points redeemed!",
      description: `₹${cashValue} added to your wallet`,
    });
  };

  const quickActions = [
    { label: 'Add 50 Points', points: 50, action: () => addPoints(50) },
    { label: 'Add 100 Points', points: 100, action: () => addPoints(100) },
    { label: 'Redeem 20 Points', points: 20, action: () => redeemPoints(20), isRedeem: true },
    { label: 'Redeem 50 Points', points: 50, action: () => redeemPoints(50), isRedeem: true },
  ];

  return (
    <div className="min-h-screen pb-20 md:pb-8">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Wallet & Rewards</h1>
          <p className="text-muted-foreground">Manage your balance and loyalty points</p>
        </div>

        {/* Balance Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center">
                  <WalletIcon className="text-primary" size={28} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Wallet Balance</p>
                  <p className="text-3xl font-bold text-foreground">₹{balance.toFixed(2)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-500/20 to-yellow-500/5 border-yellow-500/20">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-yellow-500/20 flex items-center justify-center">
                  <Gift className="text-yellow-600" size={28} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Reward Points</p>
                  <p className="text-3xl font-bold text-foreground">{points}</p>
                  <p className="text-xs text-muted-foreground">1 point = ₹0.50</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Info Card */}
        <Card className="mb-8 border-yellow-500/20 bg-gradient-to-br from-yellow-500/5 to-transparent">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <Clock className="text-yellow-600 mt-1" size={24} />
              <div>
                <h3 className="font-semibold text-foreground mb-1">Point Expiry Policy</h3>
                <p className="text-sm text-muted-foreground">
                  All reward points expire after 90 days from the date of earning. 
                  Redeem your points before they expire to maximize your savings!
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Add or redeem points instantly</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {quickActions.map((action, index) => (
                <Button
                  key={index}
                  variant={action.isRedeem ? "outline" : "default"}
                  onClick={action.action}
                  className="h-auto py-4"
                >
                  <div className="flex flex-col items-center gap-1">
                    {action.isRedeem ? <TrendingUp size={20} /> : <Plus size={20} />}
                    <span className="text-sm">{action.label}</span>
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Transaction History */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>Your last 10 transactions</CardDescription>
          </CardHeader>
          <CardContent>
            {transactions.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <p>No transactions yet</p>
                <p className="text-sm">Start earning or redeeming points to see your history</p>
              </div>
            ) : (
              <div className="space-y-4">
                {transactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-border"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          transaction.type === 'earn'
                            ? 'bg-green-500/10 text-green-600'
                            : transaction.type === 'redeem'
                            ? 'bg-blue-500/10 text-blue-600'
                            : 'bg-red-500/10 text-red-600'
                        }`}
                      >
                        {transaction.type === 'earn' ? (
                          <Plus size={18} />
                        ) : (
                          <TrendingUp size={18} />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">
                          {transaction.description}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(transaction.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p
                        className={`font-bold ${
                          transaction.type === 'earn' ? 'text-green-600' : 'text-blue-600'
                        }`}
                      >
                        {transaction.type === 'earn' ? '+' : '-'}
                        {transaction.amount}
                      </p>
                      <p className="text-xs text-muted-foreground">points</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Wallet;
