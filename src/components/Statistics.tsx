import { useMemo } from 'react';
import { Expense } from '@/lib/expenseParser';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { TrendingUp, TrendingDown, Calendar, PieChart, Download, FileText, FileSpreadsheet, FileJson } from 'lucide-react';
import { format, startOfWeek, startOfMonth, startOfYear, endOfWeek, endOfMonth, endOfYear } from 'date-fns';
import { hu } from 'date-fns/locale';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import { useToast } from '@/hooks/use-toast';
import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';
import React from 'react';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

interface StatisticsProps {
  expenses: Expense[];
}

export function Statistics({ expenses }: StatisticsProps) {
  const { toast } = useToast();
  const pieChartRef = React.useRef<any>(null);

  const stats = useMemo(() => {
    const now = new Date();
    
    // Time periods
    const weekStart = startOfWeek(now, { weekStartsOn: 1 });
    const weekEnd = endOfWeek(now, { weekStartsOn: 1 });
    const monthStart = startOfMonth(now);
    const monthEnd = endOfMonth(now);
    const yearStart = startOfYear(now);
    const yearEnd = endOfYear(now);

    const filterByPeriod = (expenses: Expense[], start: Date, end: Date) => {
      return expenses.filter(expense => {
        const expenseDate = new Date(expense.date);
        return expenseDate >= start && expenseDate <= end;
      });
    };

    const weekExpenses = filterByPeriod(expenses, weekStart, weekEnd);
    const monthExpenses = filterByPeriod(expenses, monthStart, monthEnd);
    const yearExpenses = filterByPeriod(expenses, yearStart, yearEnd);

    const calculateTotal = (expenses: Expense[]) => 
      expenses.reduce((sum, expense) => sum + expense.amount, 0);

    const calculateCategoryStats = (expenses: Expense[]) => {
      const categoryTotals: Record<string, number> = {};
      const categoryCounts: Record<string, number> = {};

      expenses.forEach(expense => {
        categoryTotals[expense.category] = (categoryTotals[expense.category] || 0) + expense.amount;
        categoryCounts[expense.category] = (categoryCounts[expense.category] || 0) + 1;
      });

      return Object.entries(categoryTotals)
        .map(([category, total]) => ({
          category,
          total,
          count: categoryCounts[category],
          percentage: expenses.length > 0 ? (categoryCounts[category] / expenses.length) * 100 : 0
        }))
        .sort((a, b) => b.total - a.total);
    };

    return {
      week: {
        expenses: weekExpenses,
        total: calculateTotal(weekExpenses),
        categories: calculateCategoryStats(weekExpenses),
      },
      month: {
        expenses: monthExpenses,
        total: calculateTotal(monthExpenses),
        categories: calculateCategoryStats(monthExpenses),
      },
      year: {
        expenses: yearExpenses,
        total: calculateTotal(yearExpenses),
        categories: calculateCategoryStats(yearExpenses),
      },
      all: {
        expenses,
        total: calculateTotal(expenses),
        categories: calculateCategoryStats(expenses),
      }
    };
  }, [expenses]);

  const generateColors = (count: number) => {
    const colors = [
      'hsl(142, 76%, 36%)',
      'hsl(200, 70%, 50%)',
      'hsl(280, 70%, 50%)',
      'hsl(45, 70%, 50%)',
      'hsl(15, 70%, 50%)',
      'hsl(330, 70%, 50%)',
      'hsl(120, 70%, 50%)',
      'hsl(250, 70%, 50%)',
    ];
    return colors.slice(0, count);
  };

  const exportData = async (exportFormat: 'csv' | 'json' | 'excel' | 'pdf', period: 'week' | 'month' | 'year' | 'all' = 'all') => {
    const periodData = stats[period];
    
    if (periodData.expenses.length === 0) {
      toast({
        title: "Nincs adat",
        description: "Nincsenek kiadások az exportáláshoz ebben az időszakban",
        variant: "destructive",
      });
      return;
    }

    const periodNames = {
      week: 'heti',
      month: 'havi',
      year: 'eves',
      all: 'osszes'
    };

    const now = new Date();
    const timestamp = format(now, 'yyyy-MM-dd_HH-mm');
    const periodName = periodNames[period];

    switch (exportFormat) {
      case 'csv':
        const csvContent = 'Dátum,Kategória,Leírás,Összeg\n' + 
          periodData.expenses.map(e => `${e.date},${e.category},"${e.description || ''}",${e.amount}`).join('\n') +
          '\n\nÖSSZESÍTÉS KATEGÓRIÁK SZERINT:\n' +
          'Kategória,Összeg,Tételek száma\n' +
          periodData.categories.map(c => `${c.category},${c.total},${c.count}`).join('\n') +
          `\n\nTOTÁL,${periodData.total},${periodData.expenses.length}`;
        
        downloadFile(csvContent, `kiadasok_${periodName}_${timestamp}.csv`, 'text/csv');
        break;

      case 'json':
        const jsonData = {
          period: period,
          generated: now.toISOString(),
          summary: {
            total: periodData.total,
            count: periodData.expenses.length,
            categories: periodData.categories
          },
          expenses: periodData.expenses
        };
        downloadFile(JSON.stringify(jsonData, null, 2), `kiadasok_${periodName}_${timestamp}.json`, 'application/json');
        break;

      case 'excel':
        const wb = XLSX.utils.book_new();
        
        // Kiadások munkalap
        const ws1 = XLSX.utils.json_to_sheet(
          periodData.expenses.map(e => ({
            Dátum: e.date,
            Kategória: e.category,
            Leírás: e.description || '',
            Összeg: e.amount
          }))
        );
        XLSX.utils.book_append_sheet(wb, ws1, 'Kiadások');

        // Kategóriák összesítése munkalap
        const ws2 = XLSX.utils.json_to_sheet(
          periodData.categories.map(c => ({
            Kategória: c.category,
            Összeg: c.total,
            'Tételek száma': c.count,
            'Százalék': c.percentage.toFixed(1) + '%'
          }))
        );
        XLSX.utils.book_append_sheet(wb, ws2, 'Kategóriák');

        // Összesítő munkalap
        const ws3 = XLSX.utils.json_to_sheet([
          { Megnevezés: 'Összes kiadás', Érték: periodData.total + ' Ft' },
          { Megnevezés: 'Tételek száma', Érték: periodData.expenses.length },
          { Megnevezés: 'Átlag tétel', Érték: Math.round(periodData.total / periodData.expenses.length) + ' Ft' },
          { Megnevezés: 'Legdrágább tétel', Érték: Math.max(...periodData.expenses.map(e => e.amount)) + ' Ft' },
          { Megnevezés: 'Legolcsóbb tétel', Érték: Math.min(...periodData.expenses.map(e => e.amount)) + ' Ft' }
        ]);
        XLSX.utils.book_append_sheet(wb, ws3, 'Összesítő');

        XLSX.writeFile(wb, `kiadasok_${periodName}_${timestamp}.xlsx`);
        break;

      case 'pdf': {
        const doc = new jsPDF();
        
        // Címsor
        doc.setFontSize(20);
        doc.text('xBudget - Kiadások', 20, 20);
        
        doc.setFontSize(12);
        doc.text(`Időszak: ${period === 'week' ? 'Heti' : period === 'month' ? 'Havi' : period === 'year' ? 'Éves' : 'Összes'}`, 20, 35);
        doc.text(`Exportálás dátuma: ${format(now, 'yyyy-MM-dd HH:mm')}`, 20, 45);
        
        // Összesítő
        doc.setFontSize(14);
        doc.text('Összesítő:', 20, 60);
        doc.setFontSize(10);
        doc.text(`Összes kiadás: ${periodData.total.toLocaleString()} Ft`, 20, 70);
        doc.text(`Tételek száma: ${periodData.expenses.length}`, 20, 78);
        doc.text(`Átlag tétel: ${Math.round(periodData.total / periodData.expenses.length)} Ft`, 20, 86);
        
        // Kategóriák
        doc.setFontSize(14);
        doc.text('Kategóriák szerint:', 20, 100);
        doc.setFontSize(10);
        
        let y = 110;
        periodData.categories.forEach(cat => {
          doc.text(`${cat.category}: ${cat.total.toLocaleString()} Ft (${cat.count} tétel, ${cat.percentage.toFixed(1)}%)`, 20, y);
          y += 8;
        });
        
        // Pie chart beillesztése
        try {
          if (pieChartRef.current && typeof pieChartRef.current.toBase64Image === 'function') {
            const imgData = pieChartRef.current.toBase64Image();
            doc.addImage(imgData, 'PNG', 120, 60, 70, 70);
          }
        } catch (e) {
          // Ha nem sikerül, nem illeszt képet
        }
        
        // Részletes lista (első 20 tétel)
        if (periodData.expenses.length > 0) {
          y += 10;
          doc.setFontSize(14);
          doc.text('Részletes tételek (első 20):', 20, y);
          y += 8;
          doc.setFontSize(8);
          
          const expensesToShow = periodData.expenses.slice(0, 20);
          expensesToShow.forEach(expense => {
            doc.text(`${expense.date} | ${expense.category} | ${expense.description || ''} | ${expense.amount.toLocaleString()} Ft`, 20, y);
            y += 6;
            if (y > 280) return; // Ne menjen túl az oldalon
          });
        }
        
        doc.save(`kiadasok_${periodName}_${timestamp}.pdf`);
        break;
      }
    }

    toast({
      title: "✅ Exportálva",
      description: `${period === 'week' ? 'Heti' : period === 'month' ? 'Havi' : period === 'year' ? 'Éves' : 'Összes'} adatok exportálva (${exportFormat.toUpperCase()})`,
    });
  };

  const downloadFile = (content: string, filename: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const StatCard = ({ title, total, count, icon: Icon, period }: {
    title: string;
    total: number;
    count: number;
    icon: any;
    period: 'week' | 'month' | 'year' | 'all';
  }) => (
    <Card className="hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-primary">
          {total.toLocaleString()} Ft
        </div>
        <p className="text-xs text-muted-foreground">
          {count} tétel
        </p>
      </CardContent>
    </Card>
  );

  const ChartCard = React.forwardRef(({ title, data, type }: { title: string; data: any; type: 'pie' | 'bar' }, ref: any) => (
    <Card className="hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          {type === 'pie' ? (
            <Pie
              data={data}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'bottom',
                  },
                },
              }}
              ref={ref}
            />
          ) : (
            <Bar
              data={data}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    display: false,
                  },
                },
                scales: {
                  y: {
                    beginAtZero: true,
                    ticks: {
                      callback: function(value) {
                        return value.toLocaleString() + ' Ft';
                      }
                    }
                  }
                }
              }}
            />
          )}
        </div>
      </CardContent>
    </Card>
  ));

  const CategoryList = ({ categories }: { categories: any[] }) => (
    <div className="space-y-3">
      {categories.length === 0 ? (
        <p className="text-center text-muted-foreground py-8">
          Nincsenek kiadások ebben az időszakban.
        </p>
      ) : (
        categories.map(({ category, total, count }) => (
          <Card key={category} className="p-4 hover:shadow-[var(--shadow-elegant)] transition-all duration-300">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Badge className="category-badge">{category}</Badge>
                <span className="text-sm text-muted-foreground">
                  {count} tétel
                </span>
              </div>
              <span className="font-bold text-primary">
                {total.toLocaleString()} Ft
              </span>
            </div>
          </Card>
        ))
      )}
    </div>
  );

  const pieData = useMemo(() => {
    const now = new Date();
    const weekStart = startOfWeek(now, { weekStartsOn: 1 });
    const weekEnd = endOfWeek(now, { weekStartsOn: 1 });
    const monthStart = startOfMonth(now);
    const monthEnd = endOfMonth(now);
    const yearStart = startOfYear(now);
    const yearEnd = endOfYear(now);

    const filterByPeriod = (expenses: Expense[], start: Date, end: Date) => {
      return expenses.filter(expense => {
        const expenseDate = new Date(expense.date);
        return expenseDate >= start && expenseDate <= end;
      });
    };

    const weekExpenses = filterByPeriod(expenses, weekStart, weekEnd);
    const monthExpenses = filterByPeriod(expenses, monthStart, monthEnd);
    const yearExpenses = filterByPeriod(expenses, yearStart, yearEnd);

    const calculateCategoryStats = (expenses: Expense[]) => {
      const categoryTotals: Record<string, number> = {};
      const categoryCounts: Record<string, number> = {};

      expenses.forEach(expense => {
        categoryTotals[expense.category] = (categoryTotals[expense.category] || 0) + expense.amount;
        categoryCounts[expense.category] = (categoryCounts[expense.category] || 0) + 1;
      });

      return Object.entries(categoryTotals)
        .map(([category, total]) => ({
          category,
          total,
          count: categoryCounts[category],
          percentage: expenses.length > 0 ? (categoryCounts[category] / expenses.length) * 100 : 0
        }))
        .sort((a, b) => b.total - a.total);
    };

    return {
      labels: calculateCategoryStats(expenses).map(c => c.category),
      datasets: [{
        data: calculateCategoryStats(expenses).map(c => c.total),
        backgroundColor: generateColors(calculateCategoryStats(expenses).length),
        borderWidth: 1,
        borderColor: 'hsl(var(--border))',
      }]
    };
  }, [expenses]);

  // Pie chart csak akkor, ha van adat
  const hasPieData = pieData && pieData.labels && pieData.labels.length > 0 && pieData.datasets && pieData.datasets[0].data.length > 0;

  return (
    <div className="space-y-6">
      {/* Export buttons */}
      <Tabs defaultValue="month" className="w-full">
        <Card className="p-4">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Exportálás</h3>
              <p className="text-sm text-muted-foreground">Válaszd ki az időszakot és a formátumot</p>
            </div>
          </div>
          
          <TabsList className="grid w-full grid-cols-4 mt-4">
            <TabsTrigger value="week">Heti</TabsTrigger>
            <TabsTrigger value="month">Havi</TabsTrigger>
            <TabsTrigger value="year">Éves</TabsTrigger>
            <TabsTrigger value="all">Összes</TabsTrigger>
          </TabsList>

          {(['week', 'month', 'year', 'all'] as const).map(period => (
            <TabsContent key={period} value={period} className="mt-4">
              <div className="flex flex-wrap gap-2">
                <Button
                  onClick={() => exportData('csv', period)}
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <FileSpreadsheet className="h-4 w-4" />
                  CSV
                </Button>
                <Button
                  onClick={() => exportData('excel', period)}
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <FileSpreadsheet className="h-4 w-4" />
                  Excel
                </Button>
                <Button
                  onClick={() => exportData('pdf', period)}
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <FileText className="h-4 w-4" />
                  PDF
                </Button>
                <Button
                  onClick={() => exportData('json', period)}
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <FileJson className="h-4 w-4" />
                  JSON
                </Button>
              </div>
              <div className="mt-2 text-sm text-muted-foreground">
                {period === 'week' && `${stats.week.expenses.length} tétel • ${stats.week.total.toLocaleString()} Ft`}
                {period === 'month' && `${stats.month.expenses.length} tétel • ${stats.month.total.toLocaleString()} Ft`}
                {period === 'year' && `${stats.year.expenses.length} tétel • ${stats.year.total.toLocaleString()} Ft`}
                {period === 'all' && `${stats.all.expenses.length} tétel • ${stats.all.total.toLocaleString()} Ft`}
              </div>
            </TabsContent>
          ))}
        </Card>
      </Tabs>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Ezen a héten"
          total={stats.week.total}
          count={stats.week.expenses.length}
          icon={Calendar}
          period="week"
        />
        <StatCard
          title="Ebben a hónapban"
          total={stats.month.total}
          count={stats.month.expenses.length}
          icon={TrendingUp}
          period="month"
        />
        <StatCard
          title="Idén"
          total={stats.year.total}
          count={stats.year.expenses.length}
          icon={TrendingDown}
          period="year"
        />
        <StatCard
          title="Összesen"
          total={stats.all.total}
          count={stats.all.expenses.length}
          icon={PieChart}
          period="all"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          ref={hasPieData ? pieChartRef : undefined}
          title="Kiadások kategóriánként (diagram)"
          data={pieData}
          type="pie"
        />
        <ChartCard
          title="Havi kategóriák (oszlop)"
          type="bar"
          data={{
            labels: stats.month.categories.map(c => c.category),
            datasets: [{
              data: stats.month.categories.map(c => c.total),
              backgroundColor: generateColors(stats.month.categories.length),
              borderWidth: 1,
              borderColor: 'hsl(var(--border))',
            }]
          }}
        />
      </div>

      {/* Detailed Statistics */}
      <Tabs defaultValue="month" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="week">Heti</TabsTrigger>
          <TabsTrigger value="month">Havi</TabsTrigger>
          <TabsTrigger value="year">Éves</TabsTrigger>
          <TabsTrigger value="all">Összes</TabsTrigger>
        </TabsList>

        <TabsContent value="week" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Heti kategóriák</CardTitle>
              <p className="text-sm text-muted-foreground">
                {format(startOfWeek(new Date(), { weekStartsOn: 1 }), 'MMM d.', { locale: hu })} - {format(endOfWeek(new Date(), { weekStartsOn: 1 }), 'MMM d.', { locale: hu })}
              </p>
            </CardHeader>
            <CardContent>
              <CategoryList categories={stats.week.categories} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="month" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Havi kategóriák</CardTitle>
              <p className="text-sm text-muted-foreground">
                {format(new Date(), 'MMMM yyyy', { locale: hu })}
              </p>
            </CardHeader>
            <CardContent>
              <CategoryList categories={stats.month.categories} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="year" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Éves kategóriák</CardTitle>
              <p className="text-sm text-muted-foreground">
                {format(new Date(), 'yyyy', { locale: hu })}
              </p>
            </CardHeader>
            <CardContent>
              <CategoryList categories={stats.year.categories} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="all" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Összes kategória</CardTitle>
              <p className="text-sm text-muted-foreground">
                Teljes időszak
              </p>
            </CardHeader>
            <CardContent>
              <CategoryList categories={stats.all.categories} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      {!hasPieData && (
        <div className="text-center text-muted-foreground py-8">
          Nincs elérhető adat a statisztikához ebben az időszakban.
        </div>
      )}
    </div>
  );
}