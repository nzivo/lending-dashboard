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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Search,
  Building2,
  Users,
  AlertTriangle,
  Ban,
  CheckCircle2,
  XCircle,
  Power,
  PowerOff,
  UserMinus,
} from "lucide-react"

// Mock data for companies
const companies = [
  { id: "COM001", name: "Acme Corp", status: "active", loansEnabled: true, activeLoans: 12, totalOutstanding: 156000, employees: 145, onboardedDate: "2025-06-15" },
  { id: "COM002", name: "TechStart Ltd", status: "active", loansEnabled: true, activeLoans: 8, totalOutstanding: 89500, employees: 78, onboardedDate: "2025-08-20" },
  { id: "COM003", name: "Global Finance", status: "inactive", loansEnabled: false, activeLoans: 0, totalOutstanding: 0, employees: 210, onboardedDate: "2025-03-10" },
  { id: "COM004", name: "Metro Logistics", status: "active", loansEnabled: false, activeLoans: 5, totalOutstanding: 42000, employees: 92, onboardedDate: "2025-09-01" },
  { id: "COM005", name: "Sunrise Hotels", status: "offboarded", loansEnabled: false, activeLoans: 0, totalOutstanding: 0, employees: 0, onboardedDate: "2024-11-15", offboardedDate: "2026-02-28" },
]

// Mock data for employees (for offboarding)
const employeesForOffboarding = [
  { id: "EMP001", name: "Wanjiru Kamau", company: "Acme Corp", status: "active", hasActiveLoan: true, loanAmount: 8400, phone: "+254712345678" },
  { id: "EMP002", name: "Kibe Mwangi", company: "Acme Corp", status: "active", hasActiveLoan: true, loanAmount: 12600, phone: "+254723456789" },
  { id: "EMP003", name: "Aisha Mohamed", company: "TechStart Ltd", status: "active", hasActiveLoan: false, loanAmount: 0, phone: "+254734567890" },
  { id: "EMP004", name: "James Ochieng", company: "TechStart Ltd", status: "inactive", hasActiveLoan: false, loanAmount: 0, phone: "+254745678901" },
  { id: "EMP005", name: "Grace Njeri", company: "Global Finance", status: "offboarded", hasActiveLoan: false, loanAmount: 0, phone: "+254756789012", offboardedDate: "2026-03-15" },
  { id: "EMP006", name: "Peter Otieno", company: "Acme Corp", status: "active", hasActiveLoan: true, loanAmount: 6300, phone: "+254767890123" },
]

export default function OffboardingPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCompanyFilter, setSelectedCompanyFilter] = useState("All Companies")
  const [selectedCompany, setSelectedCompany] = useState<typeof companies[0] | null>(null)
  const [selectedEmployee, setSelectedEmployee] = useState<typeof employeesForOffboarding[0] | null>(null)
  const [companyActionDialog, setCompanyActionDialog] = useState<"disable_loans" | "offboard" | null>(null)
  const [employeeActionDialog, setEmployeeActionDialog] = useState<"deactivate" | "offboard" | null>(null)
  const [confirmDialog, setConfirmDialog] = useState(false)
  const [offboardReason, setOffboardReason] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  const companyNames = ["All Companies", ...companies.map(c => c.name)]

  const filteredEmployees = employeesForOffboarding.filter(emp => {
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.phone.includes(searchTerm)
    const matchesCompany = selectedCompanyFilter === "All Companies" || emp.company === selectedCompanyFilter
    return matchesSearch && matchesCompany
  })

  const getCompanyStatusBadge = (company: typeof companies[0]) => {
    if (company.status === "offboarded") {
      return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">Offboarded</Badge>
    }
    if (company.status === "inactive" || !company.loansEnabled) {
      return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">Loans Disabled</Badge>
    }
    return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Active</Badge>
  }

  const getEmployeeStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Active</Badge>
      case "inactive":
        return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">Inactive</Badge>
      case "offboarded":
        return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">Offboarded</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const handleCompanyAction = (company: typeof companies[0], action: "disable_loans" | "offboard") => {
    setSelectedCompany(company)
    setCompanyActionDialog(action)
    setOffboardReason("")
  }

  const handleEmployeeAction = (employee: typeof employeesForOffboarding[0], action: "deactivate" | "offboard") => {
    setSelectedEmployee(employee)
    setEmployeeActionDialog(action)
    setOffboardReason("")
  }

  const handleConfirmAction = () => {
    setIsProcessing(true)
    setTimeout(() => {
      setIsProcessing(false)
      setCompanyActionDialog(null)
      setEmployeeActionDialog(null)
      setConfirmDialog(false)
      setSelectedCompany(null)
      setSelectedEmployee(null)
      setOffboardReason("")
    }, 1500)
  }

  const canOffboardCompany = (company: typeof companies[0]) => {
    return company.activeLoans === 0 && company.totalOutstanding === 0
  }

  const canOffboardEmployee = (employee: typeof employeesForOffboarding[0]) => {
    return !employee.hasActiveLoan
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Offboarding Management</h1>
        <p className="text-muted-foreground">Manage company and employee deactivation and offboarding</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Companies</p>
                <p className="text-2xl font-bold text-foreground">{companies.filter(c => c.status === "active").length}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
                <Building2 className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Loans Disabled</p>
                <p className="text-2xl font-bold text-foreground">{companies.filter(c => !c.loansEnabled && c.status !== "offboarded").length}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center">
                <Ban className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Offboarded Companies</p>
                <p className="text-2xl font-bold text-foreground">{companies.filter(c => c.status === "offboarded").length}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center">
                <PowerOff className="h-6 w-6 text-gray-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Offboarded Employees</p>
                <p className="text-2xl font-bold text-foreground">{employeesForOffboarding.filter(e => e.status === "offboarded").length}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center">
                <UserMinus className="h-6 w-6 text-gray-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="companies" className="space-y-4">
        <TabsList>
          <TabsTrigger value="companies">Company Offboarding</TabsTrigger>
          <TabsTrigger value="employees">Employee Offboarding</TabsTrigger>
        </TabsList>

        {/* Company Offboarding Tab */}
        <TabsContent value="companies" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Company Management</CardTitle>
              <CardDescription>
                Manage company status. Disable loans to prevent new advances, or fully offboard when all loans are cleared.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Company</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Active Loans</TableHead>
                    <TableHead>Outstanding (KES)</TableHead>
                    <TableHead>Employees</TableHead>
                    <TableHead>Onboarded</TableHead>
                    <TableHead className="w-48">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {companies.map((company) => (
                    <TableRow key={company.id} className={company.status === "offboarded" ? "opacity-60" : ""}>
                      <TableCell className="font-medium">{company.name}</TableCell>
                      <TableCell>{getCompanyStatusBadge(company)}</TableCell>
                      <TableCell>
                        {company.activeLoans > 0 ? (
                          <span className="text-orange-600 font-medium">{company.activeLoans}</span>
                        ) : (
                          <span className="text-green-600">0</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {company.totalOutstanding > 0 ? (
                          <span className="font-medium">{company.totalOutstanding.toLocaleString()}</span>
                        ) : (
                          <span className="text-muted-foreground">0</span>
                        )}
                      </TableCell>
                      <TableCell>{company.employees}</TableCell>
                      <TableCell>{company.onboardedDate}</TableCell>
                      <TableCell>
                        {company.status === "offboarded" ? (
                          <span className="text-sm text-muted-foreground">Offboarded {company.offboardedDate}</span>
                        ) : (
                          <div className="flex gap-2">
                            {company.loansEnabled ? (
                              <Button
                                variant="outline"
                                size="sm"
                                className="gap-1 text-orange-600 border-orange-300 hover:bg-orange-50"
                                onClick={() => handleCompanyAction(company, "disable_loans")}
                              >
                                <Ban className="h-3 w-3" />
                                Disable Loans
                              </Button>
                            ) : (
                              <Button
                                variant="outline"
                                size="sm"
                                className="gap-1 text-green-600 border-green-300 hover:bg-green-50"
                                onClick={() => {
                                  // Enable loans logic
                                }}
                              >
                                <Power className="h-3 w-3" />
                                Enable Loans
                              </Button>
                            )}
                            <Button
                              variant="outline"
                              size="sm"
                              className="gap-1 text-red-600 border-red-300 hover:bg-red-50"
                              onClick={() => handleCompanyAction(company, "offboard")}
                              disabled={!canOffboardCompany(company)}
                            >
                              <PowerOff className="h-3 w-3" />
                              Offboard
                            </Button>
                          </div>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Info Card */}
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="pt-6">
              <div className="flex gap-4">
                <AlertTriangle className="h-6 w-6 text-primary flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground">Offboarding Rules</h4>
                  <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                    <li><strong>Disable Loans:</strong> Prevents new salary advances. Existing loans remain active until repaid.</li>
                    <li><strong>Full Offboard:</strong> Can only be done when ALL active loans are cleared (outstanding = 0).</li>
                    <li>Offboarded companies and their employees cannot access Senti services.</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Employee Offboarding Tab */}
        <TabsContent value="employees" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle>Employee Offboarding</CardTitle>
                  <CardDescription>
                    Deactivate or offboard individual employees. Employees with active loans must clear them first.
                  </CardDescription>
                </div>
                <div className="flex gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by name, ID, phone..."
                      className="pl-9 w-64"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <Select value={selectedCompanyFilter} onValueChange={setSelectedCompanyFilter}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {companyNames.map(company => (
                        <SelectItem key={company} value={company}>{company}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Active Loan</TableHead>
                    <TableHead className="w-48">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredEmployees.map((employee) => (
                    <TableRow key={employee.id} className={employee.status === "offboarded" ? "opacity-60" : ""}>
                      <TableCell className="font-medium">{employee.id}</TableCell>
                      <TableCell>{employee.name}</TableCell>
                      <TableCell>{employee.company}</TableCell>
                      <TableCell>{employee.phone}</TableCell>
                      <TableCell>{getEmployeeStatusBadge(employee.status)}</TableCell>
                      <TableCell>
                        {employee.hasActiveLoan ? (
                          <span className="text-orange-600 font-medium">KES {employee.loanAmount.toLocaleString()}</span>
                        ) : (
                          <span className="text-green-600">None</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {employee.status === "offboarded" ? (
                          <span className="text-sm text-muted-foreground">Offboarded {employee.offboardedDate}</span>
                        ) : (
                          <div className="flex gap-2">
                            {employee.status === "active" ? (
                              <Button
                                variant="outline"
                                size="sm"
                                className="gap-1 text-orange-600 border-orange-300 hover:bg-orange-50"
                                onClick={() => handleEmployeeAction(employee, "deactivate")}
                              >
                                <Ban className="h-3 w-3" />
                                Deactivate
                              </Button>
                            ) : (
                              <Button
                                variant="outline"
                                size="sm"
                                className="gap-1 text-green-600 border-green-300 hover:bg-green-50"
                              >
                                <CheckCircle2 className="h-3 w-3" />
                                Reactivate
                              </Button>
                            )}
                            <Button
                              variant="outline"
                              size="sm"
                              className="gap-1 text-red-600 border-red-300 hover:bg-red-50"
                              onClick={() => handleEmployeeAction(employee, "offboard")}
                              disabled={!canOffboardEmployee(employee)}
                            >
                              <UserMinus className="h-3 w-3" />
                              Offboard
                            </Button>
                          </div>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Company Action Dialog */}
      <Dialog open={companyActionDialog !== null} onOpenChange={() => setCompanyActionDialog(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {companyActionDialog === "disable_loans" ? "Disable Loans" : "Offboard Company"}
            </DialogTitle>
            <DialogDescription>
              {companyActionDialog === "disable_loans" 
                ? "This will prevent any new salary advances for this company. Existing loans will remain active."
                : "This will permanently remove the company from Senti. This action cannot be undone."}
            </DialogDescription>
          </DialogHeader>
          
          {selectedCompany && (
            <div className="space-y-4 py-4">
              <div className="bg-muted rounded-lg p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Company</span>
                  <span className="font-medium">{selectedCompany.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Active Loans</span>
                  <span className="font-medium">{selectedCompany.activeLoans}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Outstanding Amount</span>
                  <span className="font-medium">KES {selectedCompany.totalOutstanding.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Employees</span>
                  <span className="font-medium">{selectedCompany.employees}</span>
                </div>
              </div>

              {companyActionDialog === "offboard" && !canOffboardCompany(selectedCompany) && (
                <div className="p-3 bg-red-50 text-red-800 rounded-lg text-sm flex items-start gap-2">
                  <XCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>Cannot offboard: There are {selectedCompany.activeLoans} active loans totaling KES {selectedCompany.totalOutstanding.toLocaleString()}. All loans must be cleared first.</span>
                </div>
              )}

              {(companyActionDialog === "disable_loans" || canOffboardCompany(selectedCompany)) && (
                <div className="space-y-2">
                  <Label>Reason for {companyActionDialog === "disable_loans" ? "disabling loans" : "offboarding"}</Label>
                  <Textarea
                    placeholder="Enter reason..."
                    value={offboardReason}
                    onChange={(e) => setOffboardReason(e.target.value)}
                  />
                </div>
              )}
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setCompanyActionDialog(null)}>Cancel</Button>
            {(companyActionDialog === "disable_loans" || (selectedCompany && canOffboardCompany(selectedCompany))) && (
              <Button 
                onClick={handleConfirmAction}
                disabled={isProcessing || !offboardReason.trim()}
                variant={companyActionDialog === "offboard" ? "destructive" : "default"}
              >
                {isProcessing ? "Processing..." : "Confirm"}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Employee Action Dialog */}
      <Dialog open={employeeActionDialog !== null} onOpenChange={() => setEmployeeActionDialog(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {employeeActionDialog === "deactivate" ? "Deactivate Employee" : "Offboard Employee"}
            </DialogTitle>
            <DialogDescription>
              {employeeActionDialog === "deactivate" 
                ? "This will prevent the employee from accessing salary advances. Their account can be reactivated later."
                : "This will permanently remove the employee from Senti. This action cannot be undone."}
            </DialogDescription>
          </DialogHeader>
          
          {selectedEmployee && (
            <div className="space-y-4 py-4">
              <div className="bg-muted rounded-lg p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Employee</span>
                  <span className="font-medium">{selectedEmployee.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Company</span>
                  <span className="font-medium">{selectedEmployee.company}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Phone</span>
                  <span className="font-medium">{selectedEmployee.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Active Loan</span>
                  <span className="font-medium">
                    {selectedEmployee.hasActiveLoan 
                      ? `KES ${selectedEmployee.loanAmount.toLocaleString()}` 
                      : "None"}
                  </span>
                </div>
              </div>

              {employeeActionDialog === "offboard" && !canOffboardEmployee(selectedEmployee) && (
                <div className="p-3 bg-red-50 text-red-800 rounded-lg text-sm flex items-start gap-2">
                  <XCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>Cannot offboard: Employee has an active loan of KES {selectedEmployee.loanAmount.toLocaleString()}. The loan must be cleared first.</span>
                </div>
              )}

              {(employeeActionDialog === "deactivate" || canOffboardEmployee(selectedEmployee)) && (
                <div className="space-y-2">
                  <Label>Reason for {employeeActionDialog === "deactivate" ? "deactivation" : "offboarding"}</Label>
                  <Textarea
                    placeholder="Enter reason..."
                    value={offboardReason}
                    onChange={(e) => setOffboardReason(e.target.value)}
                  />
                </div>
              )}
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setEmployeeActionDialog(null)}>Cancel</Button>
            {(employeeActionDialog === "deactivate" || (selectedEmployee && canOffboardEmployee(selectedEmployee))) && (
              <Button 
                onClick={handleConfirmAction}
                disabled={isProcessing || !offboardReason.trim()}
                variant={employeeActionDialog === "offboard" ? "destructive" : "default"}
              >
                {isProcessing ? "Processing..." : "Confirm"}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
