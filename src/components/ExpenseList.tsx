import { useState } from 'react';
import { Expense } from '@/lib/expenseParser';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Trash2, Edit3, Calendar } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { hu } from 'date-fns/locale';

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
  onEdit: (id: string, expense: Partial<Expense>) => void;
}

const categories = ['Étel', 'Közlekedés', 'Szórakozás', 'Ruházkodás', 'Egészség', 'Lakás', 'Bevásárlás', 'Egyéb'];

// Havi csoportosítás helper
function groupByMonth(expenses: Expense[]) {
  return expenses.reduce((acc, expense) => {
    const date = new Date(expense.date);
    const monthKey = format(date, 'yyyy-MM', { locale: hu });
    if (!acc[monthKey]) acc[monthKey] = [];
    acc[monthKey].push(expense);
    return acc;
  }, {} as Record<string, Expense[]>);
}

export function ExpenseList({ expenses, onDelete, onEdit }: ExpenseListProps) {
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const handleEdit = (expense: Expense) => {
    setEditingExpense({ ...expense });
    setIsEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    if (editingExpense) {
      onEdit(editingExpense.id, {
        amount: editingExpense.amount,
        category: editingExpense.category,
        description: editingExpense.description,
        date: editingExpense.date,
      });
      setIsEditDialogOpen(false);
      setEditingExpense(null);
    }
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      const today = new Date();
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);

      if (date.toDateString() === today.toDateString()) {
        return 'Ma';
      } else if (date.toDateString() === yesterday.toDateString()) {
        return 'Tegnap';
      } else {
        return format(date, 'MMM d.', { locale: hu });
      }
    } catch {
      return dateString;
    }
  };

  if (expenses.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
        <p>Még nincsenek kiadások rögzítve.</p>
        <p className="text-sm mt-2">Használd a fenti beviteli mezőt a kiadások hozzáadásához!</p>
      </div>
    );
  }

  // Havi csoportosítás, legújabb hónap elöl
  const grouped = groupByMonth([...expenses].sort((a, b) => b.date.localeCompare(a.date)));
  const monthKeys = Object.keys(grouped).sort((a, b) => b.localeCompare(a));

  return (
    <div className="max-h-[32rem] overflow-y-auto space-y-3 pr-2">
      {monthKeys.map(monthKey => (
        <div key={monthKey}>
          <div className="sticky top-0 z-10 bg-background/90 backdrop-blur border-b border-border px-2 py-1 font-bold text-lg text-primary shadow-sm">
            {format(parseISO(monthKey + '-01'), 'yyyy. MMMM', { locale: hu })}
          </div>
          <div className="space-y-3">
            {grouped[monthKey].map((expense) => (
              <Card key={expense.id} className="expense-card">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Badge className="category-badge">{expense.category}</Badge>
                      <span className="text-sm text-muted-foreground">
                        {formatDate(expense.date)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{expense.description}</span>
                      <span className="text-lg font-bold text-primary">
                        {expense.amount.toLocaleString()} Ft
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleEdit(expense)}
                      className="h-8 w-8 p-0"
                    >
                      <Edit3 className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onDelete(expense.id)}
                      className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      ))}

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Kiadás szerkesztése</DialogTitle>
          </DialogHeader>
          {editingExpense && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="amount">Összeg (Ft)</Label>
                <Input
                  id="amount"
                  type="number"
                  value={editingExpense.amount}
                  onChange={(e) => setEditingExpense({
                    ...editingExpense,
                    amount: parseInt(e.target.value) || 0
                  })}
                />
              </div>
              
              <div>
                <Label htmlFor="category">Kategória</Label>
                <Select
                  value={editingExpense.category}
                  onValueChange={(value) => setEditingExpense({
                    ...editingExpense,
                    category: value
                  })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="description">Leírás</Label>
                <Input
                  id="description"
                  value={editingExpense.description}
                  onChange={(e) => setEditingExpense({
                    ...editingExpense,
                    description: e.target.value
                  })}
                />
              </div>

              <div>
                <Label htmlFor="date">Dátum</Label>
                <Input
                  id="date"
                  type="date"
                  value={editingExpense.date}
                  onChange={(e) => setEditingExpense({
                    ...editingExpense,
                    date: e.target.value
                  })}
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setIsEditDialogOpen(false)}
                >
                  Mégse
                </Button>
                <Button onClick={handleSaveEdit}>
                  Mentés
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}