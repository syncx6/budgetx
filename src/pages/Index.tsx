import { useState, useEffect, useRef } from 'react';
import { MagicInput } from '@/components/MagicInput';
import { ExpenseList } from '@/components/ExpenseList';
import { Statistics } from '@/components/Statistics';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Wallet, TrendingUp, Calendar, Settings, LogOut } from 'lucide-react';
import { Expense, parseExpenseInput } from '@/lib/expenseParser';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';

const Index = () => {
  const { user, loading: authLoading, signOut } = useAuth();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const inputRef = useRef<HTMLInputElement>(null);

  // Load expenses from Supabase on component mount and set up real-time updates
  useEffect(() => {
    if (user) {
      loadExpenses();
      
  // Set up real-time subscription with better error handling
      const subscription = supabase
        .channel('expenses-changes')
        .on('postgres_changes', 
          { event: 'INSERT', schema: 'public', table: 'expenses' },
          (payload) => {
            console.log('Real-time INSERT:', payload);
            const newExpense = payload.new as Expense;
            setExpenses(prev => {
              // Avoid duplicates
              const exists = prev.find(e => e.id === newExpense.id);
              if (exists) return prev;
              return [newExpense, ...prev];
            });
          }
        )
        .on('postgres_changes', 
          { event: 'UPDATE', schema: 'public', table: 'expenses' },
          (payload) => {
            console.log('Real-time UPDATE:', payload);
            setExpenses(prev => prev.map(expense => 
              expense.id === payload.new.id 
                ? payload.new as Expense 
                : expense
            ));
          }
        )
        .on('postgres_changes', 
          { event: 'DELETE', schema: 'public', table: 'expenses' },
          (payload) => {
            console.log('Real-time DELETE:', payload);
            setExpenses(prev => prev.filter(expense => expense.id !== payload.old.id));
          }
        )
        .subscribe((status) => {
          console.log('Subscription status:', status);
        });

      return () => {
        console.log('Unsubscribing from real-time updates');
        supabase.removeChannel(subscription);
      };
    }
  }, [user]);

  // Auto-focus the input when the page loads
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const loadExpenses = async () => {
    try {
      const { data, error } = await supabase
        .from('expenses')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error loading expenses:', error);
        return;
      }

      setExpenses(data || []);
    } catch (error) {
      console.error('Error loading expenses:', error);
    }
  };

  const handleAddExpense = async (input: string) => {
    if (!input.trim() || !user) return;

    setIsLoading(true);
    
    try {
      const parsedExpense = parseExpenseInput(input);
      
      const { data, error } = await supabase
        .from('expenses')
        .insert([{
          user_id: user.id,
          ...parsedExpense,
        }])
        .select()
        .single();

      if (error) {
        throw error;
      }

      // Add to local state immediately for instant feedback
      setExpenses(prev => [data, ...prev]);
      setInputValue('');
      
      // Success feedback
      toast({
        title: "✅ Mentve!",
        description: `${data.category}, ${data.amount.toLocaleString()} Ft`,
        duration: 2000,
      });

      // Re-focus the input for next entry
      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }, 100);

    } catch (error) {
      toast({
        title: "❌ Hiba",
        description: "Nem sikerült feldolgozni a bevitelt. Próbáld így: 'kaja 2500'",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteExpense = async (id: string) => {
    try {
      const { error } = await supabase
        .from('expenses')
        .delete()
        .eq('id', id);

      if (error) {
        throw error;
      }

      setExpenses(prev => prev.filter(expense => expense.id !== id));
      toast({
        title: "🗑️ Törölve",
        description: "A tétel sikeresen törölve",
      });
    } catch (error) {
      toast({
        title: "❌ Hiba",
        description: "Nem sikerült törölni a tételt",
        variant: "destructive",
      });
    }
  };

  const handleEditExpense = async (id: string, updatedExpense: Partial<Expense>) => {
    try {
      const { error } = await supabase
        .from('expenses')
        .update(updatedExpense)
        .eq('id', id);

      if (error) {
        throw error;
      }

      setExpenses(prev => prev.map(expense => 
        expense.id === id 
          ? { ...expense, ...updatedExpense }
          : expense
      ));
      toast({
        title: "✏️ Módosítva",
        description: "A tétel sikeresen frissítve",
      });
    } catch (error) {
      toast({
        title: "❌ Hiba",
        description: "Nem sikerült módosítani a tételt",
        variant: "destructive",
      });
    }
  };

  // Check if user is authenticated
  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-card rounded-lg p-6 shadow-sm border">
            <div className="text-center mb-6">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Wallet className="h-8 w-8 text-primary" />
                <h1 className="text-2xl font-bold">PénzTracker</h1>
              </div>
              <p className="text-muted-foreground">
                Jelentkezz be a közös költségvetés kezeléséhez
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  Regisztrálj vagy jelentkezz be az alkalmazás használatához
                </p>
              </div>
              
              <div className="space-y-2">
                <button
                  onClick={() => window.location.href = '/auth'}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md transition-colors"
                >
                  Bejelentkezés / Regisztráció
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const todayExpenses = expenses.filter(expense => {
    const today = new Date().toDateString();
    const expenseDate = new Date(expense.date).toDateString();
    return today === expenseDate;
  });

  const totalToday = todayExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Header - Compact, all in one row */}
      <div className="gradient-bg text-primary-foreground text-center">
        <div className="flex items-center justify-between w-full px-0 md:px-4 gap-2 md:gap-4">
          {/* Bal oldal: Logo + név */}
          <div className="flex items-center gap-2 min-w-0">
            <Wallet className="h-6 w-6 md:h-8 md:w-8 shrink-0" />
            <h1 className="text-xl md:text-2xl font-bold truncate">xBudget</h1>
          </div>
          {/* Közép: Leírás */}
          <div className="flex-1 text-xs md:text-base font-medium text-primary-foreground/80 text-center truncate px-1">
            Közös költségvetés-kezelő
          </div>
          {/* Jobb oldal: Email + gomb */}
          <div className="flex items-center gap-2 md:gap-4 min-w-0">
            <div className="text-xs md:text-sm text-primary-foreground/80 hidden sm:block truncate max-w-[100px] md:max-w-xs text-right">
              <span>{user.email}</span>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={signOut}
              className="text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/10 text-xs md:text-sm px-2 md:px-3"
            >
              <LogOut className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
              <span className="hidden sm:inline">Kijelentkezés</span>
              <span className="sm:hidden">Ki</span>
            </Button>
          </div>
        </div>
      </div>
      {/* Magic Input Section */}
      <div className="container mx-auto px-2 sm:px-4 py-6 sm:py-8">
        <div className="max-w-2xl mx-auto">
          <MagicInput
            ref={inputRef}
            value={inputValue}
            onChange={setInputValue}
            onSubmit={handleAddExpense}
            isLoading={isLoading}
            placeholder="Írj be mindent egybe: kaja 2500, benzin 18000 MOL..."
          />
          {/* Quick Stats - Mobile Optimized */}
          <div className="mt-4 sm:mt-6 grid grid-cols-2 gap-2 sm:gap-3 md:gap-4">
            <Card className="p-2 sm:p-3 md:p-4 text-center">
              <div className="text-base md:text-2xl font-bold text-primary">
                {totalToday.toLocaleString()} Ft
              </div>
              <div className="text-xs md:text-sm text-muted-foreground">Ma összesen</div>
            </Card>
            <Card className="p-2 sm:p-3 md:p-4 text-center">
              <div className="text-base md:text-2xl font-bold text-primary">
                {todayExpenses.length}
              </div>
              <div className="text-xs md:text-sm text-muted-foreground">Mai tételek</div>
            </Card>
          </div>
        </div>
        {/* Main Content - Mobile Optimized */}
        <div className="max-w-6xl mx-auto mt-6 sm:mt-8">
          <Tabs defaultValue="today" className="w-full">
            <TabsList className="grid w-full grid-cols-4 h-auto">
              <TabsTrigger value="today" className="flex items-center gap-1 md:gap-2 p-1 sm:p-2 md:p-3">
                <Calendar className="h-3 w-3 md:h-4 md:w-4" />
                <span className="text-xs md:text-sm">Ma</span>
              </TabsTrigger>
              <TabsTrigger value="expenses" className="flex items-center gap-1 md:gap-2 p-1 sm:p-2 md:p-3">
                <Wallet className="h-3 w-3 md:h-4 md:w-4" />
                <span className="text-xs md:text-sm">Tételek</span>
              </TabsTrigger>
              <TabsTrigger value="stats" className="flex items-center gap-1 md:gap-2 p-1 sm:p-2 md:p-3">
                <TrendingUp className="h-3 w-3 md:h-4 md:w-4" />
                <span className="text-xs md:text-sm">Stat</span>
              </TabsTrigger>
              <TabsTrigger value="settings" className="flex items-center gap-1 md:gap-2 p-1 sm:p-2 md:p-3">
                <Settings className="h-3 w-3 md:h-4 md:w-4" />
                <span className="text-xs md:text-sm">Beáll</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="today" className="mt-6">
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">Mai kiadások</h2>
                <ExpenseList 
                  expenses={todayExpenses}
                  onDelete={handleDeleteExpense}
                  onEdit={handleEditExpense}
                />
              </Card>
            </TabsContent>

            <TabsContent value="expenses" className="mt-6">
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">Összes kiadás</h2>
                <ExpenseList 
                  expenses={expenses}
                  onDelete={handleDeleteExpense}
                  onEdit={handleEditExpense}
                />
              </Card>
            </TabsContent>

            <TabsContent value="stats" className="mt-6">
              <Statistics expenses={expenses} />
            </TabsContent>

            <TabsContent value="settings" className="mt-6">
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">Beállítások</h2>
                
                <div className="space-y-6">
                  {/* Theme Settings */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-medium">Megjelenés</h3>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <label className="text-base">Téma</label>
                        <div className="text-sm text-muted-foreground">
                          Válaszd ki a világos vagy sötét témát
                        </div>
                      </div>
                      <select
                        className="w-32 px-3 py-2 border border-border rounded-md bg-background text-foreground"
                        onChange={(e) => {
                          const theme = e.target.value as 'light' | 'dark' | 'system';
                          localStorage.setItem('theme-preference', theme);
                          
                          const root = document.documentElement;
                          root.classList.remove('light', 'dark');
                          
                          if (theme === 'system') {
                            const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                            root.classList.add(systemTheme);
                          } else {
                            root.classList.add(theme);
                          }
                        }}
                        defaultValue={localStorage.getItem('theme-preference') || 'system'}
                      >
                        <option value="system">Rendszer</option>
                        <option value="light">Világos</option>
                        <option value="dark">Sötét</option>
                      </select>
                    </div>
                  </div>

                  {/* User Info */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-medium">Fiók információk</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Email cím:</span>
                        <span className="text-sm font-medium">{user.email}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Bejelentkezés dátuma:</span>
                        <span className="text-sm font-medium">
                          {new Date().toLocaleDateString('hu-HU')}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Future Features */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-medium">Hamarosan elérhető funkciók</h3>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Kategóriák testreszabása</li>
                      <li>• Értesítések beállítása</li>
                      <li>• Költségvetés korlátok</li>
                      <li>• Havi/heti jelentések</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Index;
