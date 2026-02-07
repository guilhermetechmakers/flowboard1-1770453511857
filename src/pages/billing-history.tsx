import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

const mockTransactions = [
  { id: "1", date: "2025-02-01", amount: "$19.00", status: "Paid", invoice: "#INV-001" },
  { id: "2", date: "2025-01-01", amount: "$19.00", status: "Paid", invoice: "#INV-002" },
];

export function BillingHistoryPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Transaction / Billing history</h1>
          <p className="text-muted-foreground mt-1">
            Billing transparency and AI credit tracking
          </p>
        </div>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Download CSV
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Transactions</CardTitle>
          <CardDescription>Date, amount, status, invoice link</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 font-medium">Date</th>
                  <th className="text-left py-3 font-medium">Amount</th>
                  <th className="text-left py-3 font-medium">Status</th>
                  <th className="text-left py-3 font-medium">Invoice</th>
                </tr>
              </thead>
              <tbody>
                {mockTransactions.map((t) => (
                  <tr key={t.id} className="border-b last:border-0">
                    <td className="py-3">{t.date}</td>
                    <td className="py-3">{t.amount}</td>
                    <td className="py-3">{t.status}</td>
                    <td className="py-3">
                      <Button variant="link" className="p-0 h-auto">
                        {t.invoice}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>AI credits usage</CardTitle>
          <CardDescription>Usage breakdown</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            340 of 500 credits used this month
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
