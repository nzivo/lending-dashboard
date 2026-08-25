"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Search,
  Upload,
  FileText,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Banknote,
  Eye,
  FileSpreadsheet,
  Download,
} from "lucide-react"

// Mock data for companies with outstanding balances
const companiesWithOutstanding = [
  { id: "COM001", name: "Acme Corp", outstandingAmount: 156000, employeesWithLoans: 12, lastReconciliation: "2026-03-28", status: "pending" },
  { id: "COM002", name: "TechStart Ltd", outstandingAmount: 89500, employeesWithLoans: 8, lastReconciliation: "2026-03-28", status: "pending" },
  { id: "COM003", name: "Global Finance", outstandingAmount: 234000, employeesWithLoans: 18, lastReconciliation: "2026-03-28", status: "partial" },
]

// Mock data for employees with active loans (for partial reconciliation)
const employeesWithActiveLoans = [
  { id: "EMP001", name: "Wanjiru Kamau", payrollNo: "PY001", loanAmount: 8000, totalDue: 8400, company: "Acme Corp" },
  { id: "EMP002", name: "Kibe Mwangi", payrollNo: "PY002", loanAmount: 12000, totalDue: 12600, company: "Acme Corp" },
  { id: "EMP006", name: "Peter Otieno", payrollNo: "PY006", loanAmount: 6000, totalDue: 6300, company: "Acme Corp" },
  { id: "EMP003", name: "Aisha Mohamed", payrollNo: "PY003", loanAmount: 5000, totalDue: 5250, company: "TechStart Ltd" },
  { id: "EMP004", name: "James Ochieng", payrollNo: "PY004", loanAmount: 15000, totalDue: 15750, company: "TechStart Ltd" },
  { id: "EMP007", name: "Mary Wambui", payrollNo: "PY007", loanAmount: 9000, totalDue: 9450, company: "Global Finance" },
]

// Mock data for reconciliation history
const reconciliationHistory = [
  { id: "REC001", company: "Acme Corp", type: "Full", amount: 145000, employeesCleared: 10, date: "2026-03-28", admin: "John Doe", proofDocument: "proof_acme_mar.pdf" },
  { id: "REC002", company: "TechStart Ltd", type: "Full", amount: 78000, employeesCleared: 6, date: "2026-03-28", admin: "John Doe", proofDocument: "proof_techstart_mar.pdf" },
  { id: "REC003", company: "Global Finance", type: "Partial", amount: 156000, employeesCleared: 12, date: "2026-03-28", admin: "Jane Smith", proofDocument: "proof_global_mar.pdf" },
  { id: "REC004", company: "Acme Corp", type: "Full", amount: 132000, employeesCleared: 9, date: "2026-02-28", admin: "John Doe", proofDocument: "proof_acme_feb.pdf" },
]

// Mock pending follow-ups
const pendingFollowUps = [
  { id: "FU001", company: "Global Finance", employee: "Lucy Muthoni", payrollNo: "PY008", amountDue: 10500, reason: "Not included in partial reconciliation", date: "2026-03-28" },
  { id: "FU002", company: "Global Finance", employee: "Brian Kariuki", payrollNo: "PY009", amountDue: 7350, reason: "Partial deduction only", date: "2026-03-28" },
]

export default function ReconciliationPage() {
  const [selectedCompany, setSelectedCompany] = useState<typeof companiesWithOutstanding[0] | null>(null)
  const [reconciliationType, setReconciliationType] = useState<"full" | "partial">("full")
  const [reconcileDialogOpen, setReconcileDialogOpen] = useState(false)
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false)
  const [proofFile, setProofFile] = useState<File | null>(null)
  const [csvFile, setCsvFile] = useState<File | null>(null)
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([])
  const [isProcessing, setIsProcessing] = useState(false)

  const companyEmployees = employeesWithActiveLoans.filter(emp => emp.company === selectedCompany?.name)

  const handleStartReconciliation = (company: typeof companiesWithOutstanding[0]) => {
    setSelectedCompany(company)
    setReconciliationType("full")
    setProofFile(null)
    setCsvFile(null)
    setSelectedEmployees([])
    setReconcileDialogOpen(true)
  }

  const handleProceedToConfirm = () => {
    if (!proofFile) return
    if (reconciliationType === "partial" && !csvFile) return
    setReconcileDialogOpen(false)
    setConfirmDialogOpen(true)
  }

  const handleConfirmReconciliation = () => {
    setIsProcessing(true)
    setTimeout(() => {
      setIsProcessing(false)
      setConfirmDialogOpen(false)
      setSelectedCompany(null)
    }, 2000)
  }

  const toggleEmployeeSelection = (id: string) => {
    setSelectedEmployees(prev => 
      prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]
    )
  }

  const totalSelectedAmount = companyEmployees
    .filter(emp => selectedEmployees.includes(emp.id))
    .reduce((sum, emp) => sum + emp.totalDue, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Reconciliation</h1>
        <p className="text-muted-foreground">Manage salary advance repayment reconciliation with employers</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Outstanding</p>
                <p className="text-2xl font-bold text-foreground">KES 479,500</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Banknote className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending Reconciliation</p>
                <p className="text-2xl font-bold text-foreground">3</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-yellow-100 flex items-center justify-center">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">This Month Reconciled</p>
                <p className="text-2xl font-bold text-foreground">KES 379,000</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle2 className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Follow-ups Pending</p>
                <p className="text-2xl font-bold text-foreground">2</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="pending" className="space-y-4">
        <TabsList>
          <TabsTrigger value="pending">Pending Reconciliation</TabsTrigger>
          <TabsTrigger value="history">Reconciliation History</TabsTrigger>
          <TabsTrigger value="followups">Pending Follow-ups</TabsTrigger>
        </TabsList>

        {/* Pending Reconciliation Tab */}
        <TabsContent value="pending" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Companies with Outstanding Balances</CardTitle>
              <CardDescription>
                Select a company to begin the reconciliation process after receiving proof of payment
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Company</TableHead>
                    <TableHead>Outstanding Amount (KES)</TableHead>
                    <TableHead>Employees with Loans</TableHead>
                    <TableHead>Last Reconciliation</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-32">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {companiesWithOutstanding.map((company) => (
                    <TableRow key={company.id}>
                      <TableCell className="font-medium">{company.name}</TableCell>
                      <TableCell className="font-bold">{company.outstandingAmount.toLocaleString()}</TableCell>
                      <TableCell>{company.employeesWithLoans}</TableCell>
                      <TableCell>{company.lastReconciliation}</TableCell>
                      <TableCell>
                        {company.status === "pending" && (
                          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>
                        )}
                        {company.status === "partial" && (
                          <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">Partial Outstanding</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          onClick={() => handleStartReconciliation(company)}
                          className="bg-primary text-primary-foreground"
                        >
                          Reconcile
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Reconciliation History Tab */}
        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle>Reconciliation History</CardTitle>
                  <CardDescription>Past reconciliation events with audit trail</CardDescription>
                </div>
                <Button variant="outline" className="gap-2">
                  <Download className="h-4 w-4" />
                  Export Report
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Reconciliation ID</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Amount (KES)</TableHead>
                    <TableHead>Employees Cleared</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Processed By</TableHead>
                    <TableHead>Proof</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reconciliationHistory.map((rec) => (
                    <TableRow key={rec.id}>
                      <TableCell className="font-medium">{rec.id}</TableCell>
                      <TableCell>{rec.company}</TableCell>
                      <TableCell>
                        <Badge variant={rec.type === "Full" ? "default" : "secondary"}>
                          {rec.type}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-bold">{rec.amount.toLocaleString()}</TableCell>
                      <TableCell>{rec.employeesCleared}</TableCell>
                      <TableCell>{rec.date}</TableCell>
                      <TableCell>{rec.admin}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" className="gap-1 text-primary">
                          <FileText className="h-4 w-4" />
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Pending Follow-ups Tab */}
        <TabsContent value="followups" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Pending Follow-ups</CardTitle>
              <CardDescription>
                Employees not included in partial reconciliation or with incomplete deductions. Manage follow-up with employer HR directly.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Company</TableHead>
                    <TableHead>Employee</TableHead>
                    <TableHead>Payroll No</TableHead>
                    <TableHead>Amount Due (KES)</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Since</TableHead>
                    <TableHead className="w-24">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingFollowUps.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.company}</TableCell>
                      <TableCell>{item.employee}</TableCell>
                      <TableCell>{item.payrollNo}</TableCell>
                      <TableCell className="font-bold">{item.amountDue.toLocaleString()}</TableCell>
                      <TableCell>
                        <span className="text-sm text-muted-foreground">{item.reason}</span>
                      </TableCell>
                      <TableCell>{item.date}</TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm">
                          Mark Resolved
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Reconciliation Dialog */}
      <Dialog open={reconcileDialogOpen} onOpenChange={setReconcileDialogOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Reconcile Salary Advance - {selectedCompany?.name}</DialogTitle>
            <DialogDescription>
              Total outstanding: KES {selectedCompany?.outstandingAmount.toLocaleString()} | {selectedCompany?.employeesWithLoans} employees with active loans
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            {/* Reconciliation Type */}
            <div className="space-y-3">
              <Label>Reconciliation Type</Label>
              <RadioGroup value={reconciliationType} onValueChange={(v) => setReconciliationType(v as "full" | "partial")}>
                <div className="flex items-start space-x-3 p-3 border rounded-lg">
                  <RadioGroupItem value="full" id="full" />
                  <div className="flex-1">
                    <Label htmlFor="full" className="font-medium cursor-pointer">Full Payment</Label>
                    <p className="text-sm text-muted-foreground">
                      Employer has remitted the total outstanding amount for all employees
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-3 border rounded-lg">
                  <RadioGroupItem value="partial" id="partial" />
                  <div className="flex-1">
                    <Label htmlFor="partial" className="font-medium cursor-pointer">Partial Payment</Label>
                    <p className="text-sm text-muted-foreground">
                      Employer has remitted payment for specific employees only
                    </p>
                  </div>
                </div>
              </RadioGroup>
            </div>

            {/* Proof of Payment Upload */}
            <div className="space-y-2">
              <Label>Proof of Payment Document</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                <Upload className="h-10 w-10 mx-auto text-muted-foreground mb-2" />
                <input
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg"
                  className="hidden"
                  id="proof-file"
                  onChange={(e) => setProofFile(e.target.files?.[0] || null)}
                />
                <label htmlFor="proof-file" className="cursor-pointer">
                  {proofFile ? (
                    <span className="text-primary font-medium">{proofFile.name}</span>
                  ) : (
                    <>
                      <span className="text-primary font-medium">Click to upload</span>
                      <span className="text-muted-foreground"> proof of payment</span>
                    </>
                  )}
                </label>
                <p className="text-xs text-muted-foreground mt-1">PDF or image up to 10MB</p>
              </div>
            </div>

            {/* Partial Payment - CSV Upload */}
            {reconciliationType === "partial" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Employee Reconciliation File (CSV)</Label>
                  <p className="text-sm text-muted-foreground">
                    Upload a CSV with columns: Employee ID, Payroll Number, Amount Paid
                  </p>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                    <FileSpreadsheet className="h-10 w-10 mx-auto text-muted-foreground mb-2" />
                    <input
                      type="file"
                      accept=".csv"
                      className="hidden"
                      id="csv-file"
                      onChange={(e) => setCsvFile(e.target.files?.[0] || null)}
                    />
                    <label htmlFor="csv-file" className="cursor-pointer">
                      {csvFile ? (
                        <span className="text-primary font-medium">{csvFile.name}</span>
                      ) : (
                        <>
                          <span className="text-primary font-medium">Click to upload</span>
                          <span className="text-muted-foreground"> CSV file</span>
                        </>
                      )}
                    </label>
                  </div>
                </div>

                {/* Employee List for Manual Selection */}
                <div className="space-y-2">
                  <Label>Or manually select employees</Label>
                  <div className="border rounded-lg max-h-48 overflow-y-auto">
                    {companyEmployees.map((emp) => (
                      <div
                        key={emp.id}
                        className="flex items-center gap-3 p-3 border-b last:border-b-0 hover:bg-muted/50"
                      >
                        <Checkbox
                          id={emp.id}
                          checked={selectedEmployees.includes(emp.id)}
                          onCheckedChange={() => toggleEmployeeSelection(emp.id)}
                        />
                        <div className="flex-1">
                          <p className="font-medium text-sm">{emp.name}</p>
                          <p className="text-xs text-muted-foreground">Payroll: {emp.payrollNo}</p>
                        </div>
                        <span className="font-medium">KES {emp.totalDue.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                  {selectedEmployees.length > 0 && (
                    <p className="text-sm text-primary font-medium">
                      Selected: {selectedEmployees.length} employees | Total: KES {totalSelectedAmount.toLocaleString()}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setReconcileDialogOpen(false)}>Cancel</Button>
            <Button 
              onClick={handleProceedToConfirm}
              disabled={!proofFile || (reconciliationType === "partial" && !csvFile && selectedEmployees.length === 0)}
              className="bg-primary text-primary-foreground"
            >
              Preview Reconciliation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog open={confirmDialogOpen} onOpenChange={setConfirmDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Confirm Reconciliation</DialogTitle>
            <DialogDescription>
              Please review the reconciliation details before confirming
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="bg-muted rounded-lg p-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Company</span>
                <span className="font-medium">{selectedCompany?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Reconciliation Type</span>
                <Badge>{reconciliationType === "full" ? "Full Payment" : "Partial Payment"}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Amount Being Reconciled</span>
                <span className="font-bold text-primary">
                  KES {reconciliationType === "full" 
                    ? selectedCompany?.outstandingAmount.toLocaleString() 
                    : totalSelectedAmount.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Loans to be Cleared</span>
                <span className="font-medium">
                  {reconciliationType === "full" 
                    ? selectedCompany?.employeesWithLoans 
                    : selectedEmployees.length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Proof Document</span>
                <span className="font-medium text-primary">{proofFile?.name}</span>
              </div>
            </div>

            {reconciliationType === "partial" && (
              <div className="p-3 bg-orange-50 text-orange-800 rounded-lg text-sm">
                <AlertTriangle className="h-4 w-4 inline mr-2" />
                Employees not included will be flagged for pending follow-up with the employer.
              </div>
            )}

            <p className="text-sm text-muted-foreground">
              This action will mark the selected loans as &quot;Fully Repaid - Reconciled&quot; and log this event in the audit trail.
            </p>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmDialogOpen(false)}>Back</Button>
            <Button 
              onClick={handleConfirmReconciliation}
              disabled={isProcessing}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              {isProcessing ? "Processing..." : "Confirm Reconciliation"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
